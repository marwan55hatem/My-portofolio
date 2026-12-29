// Hero scene: a ribbon of 631 lecture pages. A lamp travels along it, stops at one page and pulls it out.
import {
  ACESFilmicToneMapping, BoxGeometry, CanvasTexture, CatmullRomCurve3, Color, DirectionalLight, Fog, HemisphereLight,
  InstancedMesh, MathUtils, Matrix4, Mesh, MeshStandardMaterial, Object3D, PerspectiveCamera, Quaternion, Scene,
  SpotLight, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';

const COUNT = 631;
const NIGHT = 0x0e222b;
const UP = new Vector3(0, 1, 0);
const ease = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);

function drawPage(ctx: CanvasRenderingContext2D, n: number) {
  const { width: w, height: h } = ctx.canvas;
  ctx.fillStyle = '#f1ede2'; ctx.fillRect(0, 0, w, h);
  let seed = n * 9301;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  ctx.fillStyle = '#17323d'; ctx.fillRect(56, 70, 210 + rnd() * 130, 26);
  const hit = 3 + Math.floor(rnd() * 5);
  for (let i = 0; i < 10; i++) {
    const y = 156 + i * 44, len = (0.55 + rnd() * 0.42) * (w - 140);
    if (i === hit) { ctx.fillStyle = '#ffb649'; ctx.fillRect(46, y - 13, w - 92, 38); }
    ctx.fillStyle = i === hit ? '#17323d' : '#a9b3b1';
    ctx.fillRect(56, y, 12, 12); ctx.fillRect(84, y, len, 12);
  }
  ctx.fillStyle = '#4d646b'; ctx.font = '600 26px "Mona Sans", system-ui, sans-serif';
  ctx.fillText(`Page ${n}`, 56, h - 48);
}

export function startScene(host: HTMLElement, onFound: (page: number) => void) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 760px)').matches;
  const renderer = new WebGLRenderer({ antialias: !small, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  host.append(renderer.domElement);

  const scene = new Scene();
  scene.background = new Color(NIGHT);
  scene.fog = new Fog(NIGHT, 11, 34);
  const camera = new PerspectiveCamera(34, 1, 0.1, 60);
  const rig = new Vector3();

  scene.add(new HemisphereLight(0x8fc3d6, 0x0a1a20, 0.75));
  const moon = new DirectionalLight(0x7fb7d0, 0.9); moon.position.set(-6, 9, 4); scene.add(moon);
  const lamp = new SpotLight(0xffa23f, 0, 16, 0.62, 0.9, 1.4);
  lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.bias = -0.002;
  scene.add(lamp, lamp.target);

  const curve = new CatmullRomCurve3([
    new Vector3(-15, 6.4, -17), new Vector3(-5, 3.6, -11), new Vector3(4, 3.9, -8), new Vector3(8.6, 1.4, -4.5),
    new Vector3(4.4, -0.9, -2.4), new Vector3(-1.5, -0.2, -3.4), new Vector3(-8, 1.6, -3), new Vector3(-13, 0.6, 2),
  ]);
  const pts = curve.getSpacedPoints(COUNT - 1);
  const quats: Quaternion[] = [];
  const basis = new Matrix4(), side = new Vector3(), up = new Vector3(), nrm = new Vector3();
  for (let i = 0; i < COUNT; i++) {
    const t = i / (COUNT - 1);
    nrm.copy(curve.getTangentAt(t)).applyAxisAngle(UP, 0.62);
    if (nrm.z < 0) nrm.negate();
    side.crossVectors(UP, nrm).normalize(); up.crossVectors(nrm, side).normalize();
    quats.push(new Quaternion().setFromRotationMatrix(basis.makeBasis(side, up, nrm))
      .multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), Math.sin(t * 17) * 0.22)));
  }

  const geo = new BoxGeometry(1.1, 1.5, 0.014);
  const sheets = new InstancedMesh(geo, new MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.85 }), COUNT);
  sheets.castShadow = sheets.receiveShadow = true; sheets.frustumCulled = false;
  scene.add(sheets);

  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 698;
  const ctx = cv.getContext('2d')!;
  const tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace; tex.anisotropy = 4;
  const edge = new MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.85 });
  const face = new MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0 });
  const hero = new Mesh(geo, [edge, edge, edge, edge, face, edge]);
  hero.castShadow = true; hero.visible = false; scene.add(hero);

  const shown = new Vector3(), shownQ = new Quaternion(), look = new Vector3();
  const o = new Object3D(), p = new Vector3();
  let target = 418, from = 0, clock = 0, last = 0, raf = 0, onScreen = true, found = false;
  let mx = 0, my = 0, sx = 0, sy = 0;
  const SEEK = 3.1, PULL = 1.5;

  function layout() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h); camera.aspect = w / h;
    const tall = w / h < 0.9;
    camera.fov = tall ? 50 : 34;
    rig.set(0, 1.1, tall ? 12.5 : 12); look.set(0, tall ? -1.5 : -0.35, -3);
    if (tall) shown.set(0.75, 1.15, 4.2); else shown.set(Math.min(2.25, 1.32 * camera.aspect), 0.85, 5.4);
    shownQ.setFromAxisAngle(UP, -0.26);
    camera.updateProjectionMatrix();
  }

  function draw() {
    const seek = ease(MathUtils.clamp(clock / SEEK, 0, 1));
    const pull = ease(MathUtils.clamp((clock - SEEK) / PULL, 0, 1));
    const head = MathUtils.lerp(from, target, seek);
    for (let i = 0; i < COUNT; i++) {
      const d = (i - head) / 13;
      const lift = Math.exp(-d * d) * (1 - pull * 0.6);
      o.position.copy(pts[i]); o.position.y += lift * 0.55;
      o.quaternion.copy(quats[i]);
      o.scale.setScalar(i === target && pull > 0 ? 0.0001 : 1);
      o.updateMatrix(); sheets.setMatrixAt(i, o.matrix);
    }
    sheets.instanceMatrix.needsUpdate = true;

    hero.visible = pull > 0;
    p.copy(pts[target]); p.y += 0.55;
    hero.position.lerpVectors(p, shown, pull); hero.position.y += Math.sin(pull * Math.PI) * 0.7;
    hero.quaternion.slerpQuaternions(quats[target], shownQ, pull);
    face.emissiveIntensity = pull * 0.62;

    curve.getPointAt(head / (COUNT - 1), p);
    lamp.target.position.copy(p);
    lamp.position.set(p.x - 0.8, p.y + 3.2, p.z + 4.4);
    lamp.intensity = 150 * Math.min(1, clock / 0.8);

    camera.position.set(rig.x + sx * 0.7, rig.y - sy * 0.35, rig.z); camera.lookAt(look);
    renderer.render(scene, camera);
    if (pull >= 1 && !found) { found = true; onFound(target + 1); }
  }

  // Frames are drawn only while something moves: the search, or the camera following the pointer.
  function tick(now: number) {
    raf = 0;
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    clock += dt;
    const k = 1 - Math.exp(-dt * 4); sx += (mx - sx) * k; sy += (my - sy) * k;
    draw();
    if (clock < SEEK + PULL || Math.abs(mx - sx) + Math.abs(my - sy) > 0.002) wake();
  }
  function wake() {
    if (raf || !onScreen || document.hidden) return;
    if (performance.now() - last > 100) last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function show(n: number) {
    from = target; target = n; clock = still ? SEEK + PULL : 0; found = false;
    drawPage(ctx, n + 1); tex.needsUpdate = true;
    if (still) draw(); else wake();
  }

  new ResizeObserver(() => { layout(); draw(); }).observe(host);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen && !still) wake(); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!still) wake(); });
  if (!still && matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; wake(); }, { passive: true });
  }

  layout(); target = 40; show(417);
  return {
    another() {
      // Stay on the right-hand stretch, so the lamp never sits behind the name.
      let n = target;
      while (Math.abs(n - target) < 50) n = 250 + Math.floor(Math.random() * 190);
      show(n);
    },
  };
}
