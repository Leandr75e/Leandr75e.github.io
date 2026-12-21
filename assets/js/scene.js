/* Fond animé : trajectoires Monte-Carlo (mouvement brownien) dessinées au fil du scroll.
   Le « front » de la simulation avance de gauche à droite quand on descend dans la page. */
(function () {
  const container = document.getElementById('canvas-container');
  if (!container || !window.THREE) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch (e) { return; }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.innerWidth < 768;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 3.45;

  function particleTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 16;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    g.addColorStop(0, 'rgba(140, 120, 83, 0.35)');
    g.addColorStop(1, 'rgba(140, 120, 83, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 16, 16);
    const tex = new THREE.Texture(c);
    tex.needsUpdate = true;
    return tex;
  }

  /* --- Trajectoires --- */
  const pathsCount = small ? 38 : 70;
  const pointsPerPath = small ? 110 : 150;
  const total = pathsCount * pointsPerPath;
  const positions = new Float32Array(total * 3);
  const steps = new Float32Array(total);
  for (let i = 0; i < total; i++) steps[i] = (Math.random() - 0.5) * 2.5;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.1, map: particleTexture(), transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.7
  });
  function applyTheme() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    mat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    mat.opacity = dark ? 0.7 : 0.9;
    mat.needsUpdate = true;
  }
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  applyTheme();
  const mesh = new THREE.Points(geo, mat);
  mesh.frustumCulled = false;
  scene.add(mesh);

  /* --- Grille de marché --- */
  const grid = new THREE.Group();
  const lineMat = new THREE.LineBasicMaterial({ color: 0x8C7853, transparent: true, opacity: 0.2 });
  for (let i = 0; i <= 6; i++) {
    const y = (i / 6) * 4 - 2;
    grid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-4, y, 0), new THREE.Vector3(4, y, 0)]), lineMat));
  }
  for (let i = 0; i <= 4; i++) {
    const x = (i / 4) * 8 - 4;
    grid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, -2, 0), new THREE.Vector3(x, 2, 0)]), lineMat));
  }
  scene.add(grid);

  const vol = 0.02;
  const clock = new THREE.Clock();
  let mx = 0, my = 0, lastP = -1;
  window.addEventListener('pointermove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5);
    my = (e.clientY / window.innerHeight - 0.5);
  }, { passive: true });

  function frame() {
    const doc = document.documentElement;
    const max = Math.max(document.body.scrollHeight, doc.scrollHeight) - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    if (reduced && Math.abs(p - lastP) < 0.0005) { requestAnimationFrame(frame); return; }
    lastP = p;

    const t = reduced ? 0 : clock.getElapsedTime();
    const front = p * 8 - 4;
    const arr = geo.attributes.position.array;

    for (let k = 0; k < pathsCount; k++) {
      let y = 0;
      for (let i = 0; i < pointsPerPath; i++) {
        const idx = k * pointsPerPath + i, i3 = idx * 3;
        const tp = i / pointsPerPath;
        y += steps[idx] * vol * (1 + tp * 7);
        const tx = tp * 8 - 4;
        if (tx <= front) {
          arr[i3] = tx; arr[i3 + 1] = y; arr[i3 + 2] = Math.sin(k + t * 0.5) * 0.3;
        } else {
          arr[i3] = front;
          arr[i3 + 1] = y * Math.max(0, 1 - (tx - front) * 2);
          arr[i3 + 2] = 0;
        }
      }
    }
    geo.attributes.position.needsUpdate = true;

    mesh.rotation.y = Math.sin(t * 0.15) * 0.1 + mx * 0.12;
    mesh.rotation.x = Math.cos(t * 0.15) * 0.05 + my * 0.08;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  frame();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
