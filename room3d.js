// Interactive 3D living room: drag to look around, walls are "rolled" with the chosen colour.
// Loaded on demand by app.js and studio.js; if it throws, the page keeps its flat preview.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const W = 6.4, H = 2.7, BACK = -2.6, FRONT = 6; // metres; the camera stays inside the room
const STRIP = 0.42; // width of one paint-roller pass
const STRIPS = Math.ceil((2 * (FRONT - BACK) + W) / STRIP);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

function roundedBox(w, h, d, r, material) {
  const x = w / 2 - r, y = h / 2 - r, s = new THREE.Shape();
  s.absarc(x, y, r, 0, Math.PI / 2).absarc(-x, y, r, Math.PI / 2, Math.PI)
    .absarc(-x, -y, r, Math.PI, Math.PI * 1.5).absarc(x, -y, r, Math.PI * 1.5, Math.PI * 2);
  const b = Math.min(r, d / 2) * 0.7;
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 4, curveSegments: 6 });
  g.translate(0, 0, b - d / 2);
  return new THREE.Mesh(g, material);
}

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function woodTexture() {
  const t = canvasTexture(1024, 1024, (c, w, h) => {
    const rows = 8, ph = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let k = -1; k < 2; k++) {
        const x = k * w / 1.5 + (r * 389) % (w / 1.5);
        c.fillStyle = `hsl(${31 + (r * 7 + k * 5) % 5} 36% ${61 + ((r * 5 + k * 3 + 9) % 7) * 1.4}%)`;
        c.fillRect(x, r * ph, w / 1.5, ph);
        c.strokeStyle = 'rgba(92,60,30,.10)';
        for (let g = 0; g < 9; g++) {
          const y = r * ph + (g + 0.5) * ph / 9;
          c.beginPath(); c.moveTo(x, y);
          c.bezierCurveTo(x + 200, y + Math.sin(g + r) * 7, x + 430, y - Math.cos(g * r) * 7, x + w / 1.5, y);
          c.stroke();
        }
        c.fillStyle = 'rgba(70,44,20,.4)';
        c.fillRect(x, r * ph, 2, ph);
      }
      c.fillStyle = 'rgba(70,44,20,.4)';
      c.fillRect(0, r * ph, w, 2);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function mountRoom(host, hex) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.className = 'room-canvas';
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Phòng khách 3D với tường theo màu đã chọn. Kéo hoặc dùng phím mũi tên trái, phải để xoay góc nhìn.');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1.5, 0.1, 30);
  const std = (color, roughness = 0.85, extra) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  const add = (mesh, x, y, z, cast = true) => {
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };

  /* Walls: one shared material that mixes old and new paint along roller strips. */
  const paint = { uOld: { value: new THREE.Color(hex) }, uNew: { value: new THREE.Color(hex) }, uStep: { value: STRIPS + 1 } };
  const wallMat = std('#ffffff', 0.92, { side: THREE.DoubleSide, shadowSide: THREE.DoubleSide });
  wallMat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, paint);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aWall; varying vec2 vWall;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWall = aWall;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vWall; uniform vec3 uOld, uNew; uniform float uStep;')
      .replace('#include <color_fragment>', `
        float strip = floor(vWall.x / ${STRIP});
        float rise = mod(strip, 2.0) < 0.5 ? vWall.y : 1.0 - vWall.y;
        float ragged = sin(vWall.x * 71.0) * 0.012 + sin(vWall.x * 163.0) * 0.007;
        float wet = clamp(uStep - strip, 0.0, 1.0) * 1.08 - 0.04 - rise - ragged;
        diffuseColor.rgb = mix(uOld, uNew, smoothstep(0.0, 0.012, wet));
        float corner = min(abs(vWall.x - ${(FRONT - BACK).toFixed(2)}), abs(vWall.x - ${(FRONT - BACK + W).toFixed(2)}));
        diffuseColor.rgb *= 1.0 - 0.16 * exp(-corner * 3.5) - 0.10 * exp(-(1.0 - vWall.y) * 9.0) - 0.08 * exp(-vWall.y * 12.0);`);
  };
  // aWall = (metres along the left > back > right perimeter, height 0..1)
  function wall(shape, place, along) {
    const g = new THREE.ShapeGeometry(shape), p = g.attributes.position, a = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { a[i * 2] = along(p.getX(i)); a[i * 2 + 1] = p.getY(i) / H; }
    g.setAttribute('aWall', new THREE.BufferAttribute(a, 2));
    const m = new THREE.Mesh(g, wallMat);
    place(m);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  }
  const rect = (w, h) => new THREE.Shape([[0, 0], [w, 0], [w, h], [0, h]].map(p => new THREE.Vector2(...p)));
  const DEPTH = FRONT - BACK;
  const win = { z0: 6.2, z1: 7.95, y0: 0.7, y1: 2.25 }; // on the left wall, measured from the front
  const left = rect(DEPTH, H);
  left.holes.push(new THREE.Path([[win.z0, win.y0], [win.z0, win.y1], [win.z1, win.y1], [win.z1, win.y0]].map(p => new THREE.Vector2(...p))));
  wall(left, m => { m.position.set(-W / 2, 0, FRONT); m.rotation.y = Math.PI / 2; }, x => x);
  wall(rect(W, H), m => m.position.set(-W / 2, 0, BACK), x => DEPTH + x);
  wall(rect(DEPTH, H), m => { m.position.set(W / 2, 0, BACK); m.rotation.y = -Math.PI / 2; }, x => DEPTH + W + x);

  /* Shell */
  const wood = woodTexture();
  wood.repeat.set(2.2, 2.9);
  const floor = add(new THREE.Mesh(new THREE.PlaneGeometry(W, DEPTH), std('#ffffff', 0.55, { map: wood })), 0, 0, (FRONT + BACK) / 2, false);
  floor.rotation.x = -Math.PI / 2;
  add(new THREE.Mesh(new THREE.BoxGeometry(W, 0.1, DEPTH), std('#f1f2f2', 1)), 0, H + 0.05, (FRONT + BACK) / 2);
  const white = std('#f4f3ee', 0.6);
  add(new THREE.Mesh(new THREE.BoxGeometry(W, 0.11, 0.03), white), 0, 0.055, BACK + 0.015);
  for (const s of [-1, 1]) add(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.11, DEPTH), white), s * (W / 2 - 0.015), 0.055, (FRONT + BACK) / 2);

  /* Window: frame, mullions, glowing outdoors */
  const wz = FRONT - (win.z0 + win.z1) / 2, wy = (win.y0 + win.y1) / 2, ww = win.z1 - win.z0, wh = win.y1 - win.y0, wx = -W / 2;
  for (const [y, z, h, d] of [[win.y0, wz, 0.07, ww + 0.14], [win.y1, wz, 0.07, ww + 0.14], [wy, wz - ww / 2, wh, 0.07], [wy, wz + ww / 2, wh, 0.07], [wy, wz, wh, 0.045], [wy + 0.25, wz, 0.045, ww]]) {
    add(new THREE.Mesh(new THREE.BoxGeometry(0.12, h, d), white), wx, y, z);
  }
  const sky = new THREE.MeshBasicMaterial({ map: canvasTexture(64, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#bfe0f2'); g.addColorStop(0.62, '#f4faf5'); g.addColorStop(0.64, '#a9c79a'); g.addColorStop(1, '#7fa873');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }) });
  const outside = new THREE.Mesh(new THREE.PlaneGeometry(5, 4), sky);
  outside.position.set(wx - 0.8, 1.6, wz);
  outside.rotation.y = Math.PI / 2;
  scene.add(outside);

  /* Soft contact shadows */
  const blobMap = canvasTexture(128, 128, c => {
    const g = c.createRadialGradient(64, 64, 8, 64, 64, 64);
    g.addColorStop(0, 'rgba(38,26,14,.62)'); g.addColorStop(1, 'rgba(38,26,14,0)');
    c.fillStyle = g; c.fillRect(0, 0, 128, 128);
  });
  const blob = (x, z, w, d, y = 0.004) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: blobMap, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    scene.add(m);
  };

  /* Sofa */
  const linen = std('#efeae0', 0.95), linenDark = std('#e3dccd', 0.95), oak = std('#a9794c', 0.6), black = std('#26302a', 0.5);
  const sofaZ = -1.95;
  blob(0.1, sofaZ + 0.1, 3.3, 1.7);
  add(roundedBox(2.5, 0.3, 0.95, 0.09, linenDark), 0.1, 0.29, sofaZ);
  for (const s of [-1, 1]) {
    add(roundedBox(1.08, 0.2, 0.82, 0.08, linen), 0.1 + s * 0.55, 0.51, sofaZ + 0.07);
    const back = add(roundedBox(1.08, 0.5, 0.22, 0.1, linen), 0.1 + s * 0.55, 0.78, sofaZ - 0.31);
    back.rotation.x = -0.13;
    add(roundedBox(0.2, 0.52, 0.95, 0.08, linenDark), 0.1 + s * 1.22, 0.4, sofaZ);
    for (const f of [-1, 1]) add(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.14, 12), oak), 0.1 + s * 1.12, 0.07, sofaZ + f * 0.38);
  }
  const cushion = (color, x, tilt) => {
    const c = add(roundedBox(0.42, 0.4, 0.15, 0.09, std(color, 0.95)), x, 0.78, sofaZ - 0.06);
    c.rotation.set(-0.3, 0, tilt);
  };
  cushion('#b7d957', -0.68, 0.12);
  cushion('#7da34a', 0.9, -0.1);

  /* Rug and coffee table */
  const rug = add(new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.016, 72), std('#e9e2d2', 1)), 0.1, 0.008, -0.55, false);
  rug.scale.z = 0.72;
  blob(0.1, -0.5, 1.3, 0.95, 0.02);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.045, 48), oak), 0.1, 0.37, -0.55);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.35, 32), oak), 0.1, 0.175, -0.55);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.19, 24), white), 0.24, 0.488, -0.62);
  add(new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.03, 0.19), std('#2d6a3e')), -0.05, 0.408, -0.5).rotation.y = 0.3;
  add(new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.026, 0.17), std('#e8dcc0')), -0.05, 0.436, -0.5).rotation.y = 0.05;

  /* Plant */
  blob(-2.45, -1.9, 1, 1);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.145, 0.38, 32), std('#a9623c', 0.8)), -2.45, 0.19, -1.9);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.022, 0.95, 8), std('#5b4630')), -2.45, 0.8, -1.9);
  const leafGeo = new THREE.SphereGeometry(1, 16, 10);
  const greens = ['#2f6b3d', '#3d8550', '#4d9d5f'].map(c => std(c, 0.6));
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4, t = i / 17, r = 0.27 - t * 0.12;
    const leaf = add(new THREE.Mesh(leafGeo, greens[i % 3]), -2.45 + Math.cos(a) * r, 0.68 + t * 0.78, -1.9 + Math.sin(a) * r);
    leaf.scale.set(0.2 - t * 0.05, 0.012, 0.095);
    leaf.rotation.set(0, -a, 0.5 + t * 0.35, 'YXZ');
  }

  /* Art */
  const art = (x, y, w, h, draw) => {
    add(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.035), black), x, y, BACK + 0.02);
    const m = add(new THREE.Mesh(new THREE.PlaneGeometry(w - 0.05, h - 0.05), std('#ffffff', 0.9, { map: canvasTexture(256, Math.round(256 * h / w), draw) })), x, y, BACK + 0.039, false);
    return m;
  };
  art(-0.45, 1.8, 0.66, 0.84, (c, w, h) => {
    c.fillStyle = '#f6f3ea'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#86b83f'; c.beginPath(); c.arc(w / 2, h * 0.42, 52, 0, 7); c.fill();
    c.fillStyle = '#1b5b36'; c.beginPath(); c.ellipse(w / 2, h * 0.8, 84, 66, 0, Math.PI, 0); c.fill();
  });
  art(0.45, 1.74, 0.54, 0.68, (c, w, h) => {
    c.fillStyle = '#f6f3ea'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#c7784f'; c.lineWidth = 13;
    for (let r = 26; r < 100; r += 27) { c.beginPath(); c.arc(w / 2, h * 0.7, r, Math.PI, 0); c.stroke(); }
  });

  /* Floor lamp */
  const lampX = 2.1, lampZ = -1.95;
  blob(lampX, lampZ, 0.7, 0.7);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.025, 32), black), lampX, 0.013, lampZ);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.5, 10), black), lampX, 0.76, lampZ);
  const shadeMat = std('#f6ecd6', 0.9, { side: THREE.DoubleSide, emissive: '#ffc37a', emissiveIntensity: 0 });
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.3, 40, 1, true), shadeMat), lampX, 1.55, lampZ, false);

  /* Lights. No tone mapping, so daytime walls stay close to the swatch on screen. */
  const hemi = new THREE.HemisphereLight('#ffffff', '#f1eadf', 3.4);
  const sun = new THREE.DirectionalLight('#fff1d6', 1.5);
  sun.position.set(-6.4, 4.7, 0.9);
  sun.target.position.set(0.2, 0, -1.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.5, far: 20 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 3;
  const lamp = new THREE.PointLight('#ffb765', 0, 9, 1.6);
  lamp.position.set(lampX, 1.55, lampZ + 0.05);
  const pendant = new THREE.PointLight('#ffd9ab', 0, 12, 1.3);
  pendant.position.set(0, 1.8, 1.4);
  scene.add(hemi, sun, sun.target, lamp, pendant);
  const dayHemi = new THREE.Color('#ffffff'), nightHemi = new THREE.Color('#ffdcb4');
  const daySky = new THREE.Color('#ffffff'), nightSky = new THREE.Color('#16233f');

  /* State and on-demand loop: nothing renders while nothing moves. */
  let night = 0, nightTo = 0, yaw = 0.2, yawTo = 0.2, pitch = 0.04, pitchTo = 0.04, rolling = false, frame = 0, last = 0;
  function applyLight() {
    hemi.intensity = 3.4 - night * 2.35;
    hemi.color.lerpColors(dayHemi, nightHemi, night);
    sun.intensity = 1.5 * (1 - night);
    lamp.intensity = night * 1.9;
    pendant.intensity = night * 4.2;
    shadeMat.emissiveIntensity = night * 0.95;
    sky.color.lerpColors(daySky, nightSky, night);
  }
  function draw(now) {
    frame = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const ease = calm.matches ? 1 : 1 - Math.exp(-dt * 7);
    yaw += (yawTo - yaw) * ease;
    pitch += (pitchTo - pitch) * ease;
    night += (nightTo - night) * (calm.matches ? 1 : 1 - Math.exp(-dt * 4));
    if (Math.abs(nightTo - night) < 0.004) night = nightTo;
    if (rolling) {
      paint.uStep.value += calm.matches ? STRIPS : dt * STRIPS / 1.5;
      if (paint.uStep.value >= STRIPS + 1) { rolling = false; paint.uOld.value.copy(paint.uNew.value); }
    }
    applyLight();
    const r = 4.7;
    camera.position.set(Math.sin(yaw) * r, 1.25 + Math.sin(pitch) * r, -1.2 + Math.cos(yaw) * r);
    camera.lookAt(0, 1.02, -1.2);
    renderer.render(scene, camera);
    if (rolling || night !== nightTo || Math.abs(yawTo - yaw) + Math.abs(pitchTo - pitch) > 0.0008) wake();
  }
  function wake() {
    if (frame) return;
    if (performance.now() - last > 100) last = performance.now() - 16;
    frame = requestAnimationFrame(draw);
  }

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Hold a ~62° horizontal view so narrow phones still see both side walls.
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(0.54) / camera.aspect)), 36, 62);
    camera.updateProjectionMatrix();
    wake();
  };
  new ResizeObserver(resize).observe(host);

  /* Controls */
  const turn = (dx, dy = 0) => {
    yawTo = THREE.MathUtils.clamp(yawTo + dx, -0.56, 0.56);
    pitchTo = THREE.MathUtils.clamp(pitchTo + dy, -0.06, 0.2);
    hint.classList.add('is-done');
    wake();
  };
  let grab = null;
  canvas.addEventListener('pointerdown', e => { grab = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!grab) return;
    turn(-(e.clientX - grab[0]) / host.clientWidth * 1.5, (e.clientY - grab[1]) / host.clientHeight * 0.4);
    grab = [e.clientX, e.clientY];
  });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => { grab = null; });
  canvas.addEventListener('keydown', e => {
    const step = { ArrowLeft: -0.14, ArrowRight: 0.14 }[e.key];
    if (step) { e.preventDefault(); turn(step); }
  });

  const hint = document.createElement('span');
  hint.className = 'room-hint';
  hint.setAttribute('aria-hidden', 'true');
  hint.textContent = '↔ Kéo để xoay phòng';
  const light = document.createElement('div');
  light.className = 'room-light';
  light.setAttribute('role', 'group');
  light.setAttribute('aria-label', 'Ánh sáng trong phòng');
  for (const [label, value] of [['Ban ngày', 0], ['Buổi tối', 1]]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.setAttribute('aria-pressed', String(!value));
    b.addEventListener('click', () => {
      nightTo = value;
      for (const x of light.children) x.setAttribute('aria-pressed', String(x === b));
      wake();
    });
    light.append(b);
  }

  // If the GPU drops the context, uncover the flat preview underneath.
  canvas.addEventListener('webglcontextlost', () => { host.classList.remove('has-3d'); canvas.remove(); hint.remove(); light.remove(); });

  resize();
  renderer.render(scene, camera); // compile now, so a shader failure surfaces before the canvas covers the fallback
  host.prepend(canvas); // below the page's own labels
  host.append(hint, light);
  host.classList.add('has-3d');
  setTimeout(() => hint.classList.add('is-done'), 9000);
  if (!calm.matches) { yaw = -0.5; } // one opening pan that shows the room has depth
  wake();

  return {
    // Live colour while a slider is dragged: no roller sweep.
    tint(next) {
      paint.uNew.value.set(next);
      paint.uOld.value.copy(paint.uNew.value);
      paint.uStep.value = STRIPS + 1;
      rolling = false;
      wake();
    },
    paint(next) {
      const c = new THREE.Color(next);
      if (c.equals(paint.uNew.value)) return;
      paint.uOld.value.copy(paint.uNew.value);
      paint.uNew.value.copy(c);
      paint.uStep.value = 9; // skip the strips behind the camera
      rolling = true;
      wake();
    }
  };
}
