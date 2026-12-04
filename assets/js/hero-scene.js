/* Hero 3D visual — renders the ThreeStack Digital Core scene (Three.js). */
const container = document.getElementById('heroScene');
if (container) init();

async function init() {
  const THREE = await import('three');
  const data = await (await fetch('assets/models/ThreeStack-Digital-Core.json')).json();
  const loader = new THREE.ObjectLoader();
  const scene = await loader.parseAsync(data.scene);
  const camera = await loader.parseAsync(data.camera);

  scene.background = null; // transparent — page background shows through

  // Soften the studio lights and matte the plate bodies so no specular
  // hotspot reads as a lamp; the hemisphere fill (diffuse only) keeps them lit.
  const keyLight = scene.getObjectByName('Key_Cool');
  if (keyLight) keyLight.intensity = 0.5;
  const rimLight = scene.getObjectByName('Rim_Magenta');
  if (rimLight) rimLight.intensity = 15;
  const fillLight = scene.getObjectByName('Fill_Violet');
  if (fillLight) fillLight.intensity = 8;
  const ambientFill = scene.getObjectByName('Ambient_Fill');
  if (ambientFill) ambientFill.intensity = 2.4;
  scene.traverse(o => {
    const m = o.material;
    if (o.isMesh && m && /Anodized|Ceramic/.test(m.name)) {
      m.roughness = 0.6;
      m.metalness = 0.3;
    }
  });

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const pixelRatio = Math.min(devicePixelRatio, 2);
  renderer.setPixelRatio(pixelRatio);
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(0x000000, 0); // transparent — page background shows through
  container.appendChild(renderer.domElement);

  const renderFrame = () => renderer.render(scene, camera);

  // Parallax pivot around the whole model
  const core = scene.getObjectByName('ThreeStack_Digital_Core');
  const pivot = new THREE.Object3D();
  if (core) { scene.add(pivot); pivot.add(core); }

  const stack = scene.getObjectByName('Floating_Stack');
  const beacons = ['Cyan_OrbitBeacon', 'Violet_OrbitBeacon', 'Magenta_OrbitBeacon']
    .map(n => scene.getObjectByName(n)).filter(Boolean);

  // Tilted rings precess around Y via their own pivots
  const rings = ['Orbit_Cyan', 'Orbit_Violet', 'Orbit_Magenta']
    .map(n => scene.getObjectByName(n)).filter(Boolean);
  for (const ring of rings) {
    const p = new THREE.Object3D();
    ring.parent.add(p);
    p.add(ring);
    ring.userData.pivot = p;
  }

  const ringSpeeds = [0.12, -0.09, 0.07];
  const beaconSpeeds = [0.9, -0.7, 0.55];
  const zAxis = new THREE.Vector3(0, 0, 1); // torus lies in its local XY plane

  // Framing — fit the model's bounding sphere to the container
  const box = new THREE.Box3().setFromObject(core || scene);
  const sphere = box.getBoundingSphere(new THREE.Sphere());

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    const vfov = THREE.MathUtils.degToRad(camera.fov) / 2;
    const hfov = Math.atan(Math.tan(vfov) * camera.aspect);
    const dist = (sphere.radius / Math.tan(Math.min(vfov, hfov))) * 0.6;
    const dir = camera.position.clone().sub(sphere.center).normalize();
    camera.position.copy(sphere.center).addScaledVector(dir, dist);
    camera.lookAt(sphere.center);
    // Nudge the model slightly right on wide layouts
    if (camera.aspect > 1.05) camera.setViewOffset(w, h, -w * 0.07, 0, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();

  // Gentle pointer parallax
  let tx = 0, ty = 0;
  const hero = container.closest('.hero') || container;
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 0.3;
  });
  hero.addEventListener('pointerleave', () => { tx = ty = 0; });

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(container);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();

  if (reduced) {
    renderFrame();
    container.classList.add('ready');
    return;
  }

  // Intro ease — the core scales up and unwinds a spin over ~1.3s
  const INTRO_TIME = 1.3;
  let intro = 0;

  renderer.setAnimationLoop(() => {
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;

    intro = Math.min(intro + dt, INTRO_TIME);
    const k = 1 - Math.pow(1 - intro / INTRO_TIME, 3); // easeOutCubic
    pivot.scale.setScalar(0.72 + 0.28 * k);

    rings.forEach((r, i) => r.userData.pivot.rotation.y += ringSpeeds[i] * dt);
    beacons.forEach((b, i) => b.position.applyAxisAngle(zAxis, beaconSpeeds[i] * dt));
    if (stack) {
      stack.rotation.y += 0.18 * dt;
      stack.position.y = Math.sin(t * 0.8) * 0.06;
    }
    // Slow idle sway + bob so the core drifts gently even without pointer input
    const sway = Math.sin(t * 0.22) * 0.07;
    pivot.position.y = Math.sin(t * 0.9) * 0.05;
    pivot.rotation.y += (tx + sway + (1 - k) * -0.9 - pivot.rotation.y) * 0.06;
    pivot.rotation.x += (ty - pivot.rotation.x) * 0.06;

    renderFrame();
    container.classList.add('ready');
  });
}
