import * as THREE from "three";

// Real-looking 3D makhana, drawn on one canvas that covers the whole window.
// Each puff is a lumpy off-white ball with the brown flecks of seed coat that
// real phool makhana carries, lit softly so it reads as matte and airy.

const rand = (a, b) => a + Math.random() * (b - a);

// Surface colour: creamy white, faintly mottled, with clusters of brown flecks.
function skinTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#fbf7ec";
  g.fillRect(0, 0, c.width, c.height);

  // Soft creamy patches so the white is not flat.
  for (let i = 0; i < 260; i++) {
    const x = rand(0, c.width);
    const y = rand(0, c.height);
    const r = rand(18, 80);
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, Math.random() < 0.5 ? "rgba(255,255,255,0.5)" : "rgba(232,220,192,0.3)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Flecks of the dark seed coat, in loose clusters. Kept away from the poles
  // (top and bottom of the image), where the texture pinches.
  const browns = ["#4a2410", "#6b3a1c", "#8a5228", "#33180a"];
  for (let k = 0; k < 13; k++) {
    const cx = rand(0, c.width);
    const cy = rand(c.height * 0.2, c.height * 0.8);
    const n = Math.floor(rand(5, 22));
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2);
      const d = rand(0, 70) * Math.random();
      g.fillStyle = browns[Math.floor(Math.random() * browns.length)];
      g.globalAlpha = rand(0.55, 0.95);
      g.beginPath();
      g.ellipse(cx + Math.cos(a) * d * 1.6, cy + Math.sin(a) * d, rand(1.5, 9), rand(1.2, 6), rand(0, Math.PI), 0, Math.PI * 2);
      g.fill();
    }
  }
  // A scattering of single tiny flecks everywhere.
  for (let i = 0; i < 90; i++) {
    g.fillStyle = browns[Math.floor(Math.random() * browns.length)];
    g.globalAlpha = rand(0.3, 0.8);
    g.beginPath();
    g.arc(rand(0, c.width), rand(c.height * 0.12, c.height * 0.88), rand(0.8, 2.6), 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

// Fine surface roughness: the slightly foamy, pitted skin of a puff.
function bumpTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#808080";
  g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 1400; i++) {
    const x = rand(0, c.width);
    const y = rand(c.height * 0.16, c.height * 0.84); // not at the poles, where the image pinches
    const r = rand(2, 12);
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    const v = Math.random() < 0.5 ? 40 : 215;
    grad.addColorStop(0, `rgba(${v},${v},${v},0.5)`);
    grad.addColorStop(1, `rgba(${v},${v},${v},0)`);
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

// A ball pushed in and out so no two puffs are the same shape.
function puffGeometry(seed) {
  const geo = new THREE.SphereGeometry(1, 72, 48);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const { x, y, z } = v;
    const lumps =
      0.06 * Math.sin(2.6 * x + seed) * Math.cos(2.2 * y + seed * 1.7) +
      0.05 * Math.sin(3.4 * z + seed * 0.6 + 1.5 * x) +
      0.025 * Math.sin(6.1 * y + 4.3 * x + seed * 2.1) +
      0.015 * Math.sin(9.0 * z + 7.0 * y + seed);
    // One shallow dent, like the crease where the shell split.
    const dent = -0.1 * Math.exp(-((x - 0.55) ** 2 + (y - 0.5) ** 2 + (z - 0.6) ** 2) * 5);
    v.multiplyScalar(1 + lumps + dent);
    pos.setXYZ(i, v.x, v.y * 0.9, v.z * 0.96);
  }
  geo.computeVertexNormals();
  return geo;
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => v * v * (3 - 2 * v);
// Pops in with a little overshoot, like a seed bursting.
const popIn = (v) => {
  if (v <= 0) return 0;
  if (v >= 1) return 1;
  const c = 2.2;
  return 1 + (c + 1) * (v - 1) ** 3 + c * (v - 1) ** 2;
};

const INTRO_SECONDS = 2.2; // floating around the brand name
const SETTLE_SECONDS = 1.6; // gliding out to the edges of the page

// One scene for the whole site:
//  1. Opening: a cloud of makhana pops in around the brand name.
//  2. Then they glide to the left and right edges of the screen and stay there
//     on every page, drifting past as you scroll (near ones faster than far
//     ones), spinning with the scroll, and moving out of the way of the mouse.
// Returns { stop, kick }. kick() gives them a little hop, used on page changes.
export function startMakhanaScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0, 10);

  // Soft daylight from above, green bounce from the "pond" below, warm rim light.
  scene.add(new THREE.HemisphereLight(0xfff8ea, 0x1d5a45, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(4, 7, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xf2b53c, 1.1);
  rim.position.set(-6, -2, -4);
  scene.add(rim);

  const map = skinTexture();
  const bump = bumpTexture();
  const material = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 0.6, roughness: 0.92, metalness: 0 });
  const shapes = [1.3, 4.1, 7.7, 11.2].map(puffGeometry);

  const group = new THREE.Group();
  scene.add(group);

  const phone = window.innerWidth < 640;
  const count = phone ? 12 : 20; // makhana in the opening cloud
  const burstCount = phone ? 2 : 4; // big makhana in a burst, always in pairs
  const view = { w: 1, h: 1 }; // half-size of the visible area at depth 0, in scene units

  const puffs = [];
  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(shapes[i % shapes.length], material);
    const angle = (i / count) * Math.PI * 2 + rand(-0.25, 0.25);
    const ring = rand(0.45, 1);
    mesh.rotation.set(rand(0, 6.28), rand(0, 6.28), rand(0, 6.28));
    mesh.scale.setScalar(0.0001);
    group.add(mesh);
    puffs.push({
      mesh,
      // Opening: spread in a ring so the brand name in the middle stays readable.
      intro: new THREE.Vector3(Math.cos(angle) * ring * (phone ? 2.4 : 6.2), Math.sin(angle) * ring * (phone ? 4.2 : 3.2), rand(-5, 2.5)),
      introSize: rand(0.42, 0.95),
      spin: new THREE.Vector3(rand(-0.5, 0.5), rand(-0.5, 0.5), rand(-0.3, 0.3)),
      side: Math.random() < 0.5 ? -1 : 1, // which way it spins
      phase: rand(0, 6.28),
      speed: rand(0.5, 1.1),
      amp: rand(0.18, 0.5),
      delay: 0.05 + i * 0.035,
      // Burst state (only the first few makhana take part).
      state: "idle", // idle -> fly -> hit -> idle
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      size: 1,
      born: 0,
      hitAt: 0,
    });
  }

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    view.h = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    view.w = view.h * camera.aspect;
  };
  resize();
  window.addEventListener("resize", resize);

  const pointer = { x: 0, y: 0 };
  const onMove = (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  // After the opening nothing stays on screen. While you scroll, and when you
  // change page, a few big makhana fly in from both sides, bump into each other
  // and pop. Then the page is clear again.
  const nowS = () => performance.now() / 1000;
  let wantedFrom = 0; // a burst may start between these two times
  let wantedUntil = 0;
  let lastEnd = 0;
  let cleared = false;

  let scrollY = window.scrollY;
  let scrollSpeed = 0;
  // Scrolling never brings makhana in (only a page change does); it just adds spin.
  const onScroll = () => {
    scrollSpeed += window.scrollY - scrollY;
    scrollY = window.scrollY;
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  const startBurst = (t) => {
    for (let k = 0; k < burstCount / 2; k++) {
      const a = puffs[k * 2];
      const b = puffs[k * 2 + 1];
      // Each pair gets its own band of the screen, and meets at a random spot in it.
      const band = burstCount > 2 ? (k === 0 ? rand(0.15, 0.6) : rand(-0.6, -0.15)) : rand(-0.4, 0.4);
      const meetX = rand(-0.45, 0.45) * view.w;
      const meetY = band * view.h;
      const flight = rand(0.5, 0.75); // seconds until they meet
      [a, b].forEach((p, j) => {
        p.size = (phone ? 0.5 : 0.85) * rand(0.85, 1.25);
        p.pos.set((j === 0 ? -1 : 1) * (view.w + p.size * 1.6), meetY + rand(-1, 1), rand(0.4, 1));
        p.vel.set((meetX - p.pos.x) / flight, (meetY - p.pos.y) / flight, 0);
        p.born = t + k * 0.22;
        p.state = "fly";
      });
    }
  };

  const clock = new THREE.Clock();
  const between = new THREE.Vector3();
  let frame = 0;
  let running = true;

  const tick = () => {
    if (!running) return;
    // The timeline follows real time, so a slow device cannot stretch the opening.
    // Only the per-frame movement is capped, so a long pause does not make them jump.
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const leaving = smooth(clamp01((t - INTRO_SECONDS) / SETTLE_SECONDS)); // 0 = opening cloud, 1 = gone
    const opening = leaving < 1;
    scrollSpeed *= 0.9;
    const scrollSpin = THREE.MathUtils.clamp(scrollSpeed * 0.02, -6, 6);

    const burstLive = puffs.some((p) => p.state !== "idle");
    if (!opening && !burstLive && nowS() > wantedFrom && nowS() < wantedUntil && t - lastEnd > 0.3) startBurst(t);

    // Makhana in a burst bounce off each other; the bump is what makes them pop.
    for (let i = 0; i < burstCount; i++) {
      const a = puffs[i];
      if (a.state !== "fly" || t < a.born) continue;
      for (let j = i + 1; j < burstCount; j++) {
        const b = puffs[j];
        if (b.state === "idle" || t < b.born) continue;
        between.subVectors(b.pos, a.pos);
        between.z = 0;
        const gap = between.length();
        if (gap > 0.001 && gap < (a.size + b.size) * 0.92) {
          between.divideScalar(gap);
          const closing = a.vel.dot(between) - b.vel.dot(between);
          if (closing > 0) {
            a.vel.addScaledVector(between, -closing * 0.8);
            b.vel.addScaledVector(between, closing * 0.8);
            a.vel.y += rand(0.5, 2);
            b.vel.y -= rand(0.5, 2);
          }
          for (const p of [a, b]) {
            if (p.state === "fly") {
              p.state = "hit";
              p.hitAt = t;
            }
          }
        }
      }
    }

    let anyVisible = opening;
    puffs.forEach((p, i) => {
      p.mesh.rotation.x += (p.spin.x + scrollSpin * 0.6) * dt;
      p.mesh.rotation.y += p.spin.y * dt;
      p.mesh.rotation.z += (p.spin.z + scrollSpin * 0.25 * p.side) * dt;

      if (opening) {
        // The cloud around the name; as the doors open it spreads out and shrinks away.
        const bobX = Math.sin(t * p.speed * 0.7 + p.phase) * p.amp * 0.6;
        const bobY = Math.sin(t * p.speed + p.phase) * p.amp;
        const spread = 1 + leaving * 0.7;
        p.mesh.position.set(p.intro.x * spread + bobX, p.intro.y * spread + bobY + t * 0.08, p.intro.z);
        p.mesh.scale.setScalar(Math.max(0.0001, popIn((t - p.delay) / 0.55) * p.introSize * (1 - leaving)));
        p.mesh.visible = true;
        return;
      }

      if (p.state === "idle" || t < p.born) {
        p.mesh.visible = false;
        return;
      }

      p.pos.addScaledVector(p.vel, dt);
      let scale = p.size * popIn((t - p.born) / 0.22);
      let squash = 0;
      if (p.state === "fly" && t - p.born > 1.6) {
        // Missed everything: pop anyway.
        p.state = "hit";
        p.hitAt = t;
      }
      if (p.state === "hit") {
        const since = t - p.hitAt;
        p.vel.multiplyScalar(Math.exp(-dt * 2.2)); // slows down after the bump
        p.mesh.rotation.z += 9 * dt * p.side * Math.exp(-since * 3); // sent spinning
        squash = Math.exp(-since * 16); // flattened for an instant
        const u = (since - 0.32) / 0.3; // then swells and pops
        if (u >= 1) {
          p.state = "idle";
          p.mesh.visible = false;
          if (i < burstCount && !puffs.some((q) => q.state !== "idle")) lastEnd = t;
          return;
        }
        if (u > 0) scale *= u < 0.35 ? 1 + (u / 0.35) * 0.3 : 1.3 * (1 - (u - 0.35) / 0.65);
      }
      anyVisible = true;
      p.mesh.visible = true;
      p.mesh.position.copy(p.pos);
      p.mesh.scale.set(Math.max(0.0001, scale * (1 - squash * 0.3)), Math.max(0.0001, scale * (1 + squash * 0.22)), Math.max(0.0001, scale));
    });

    // During the opening the whole cloud leans gently toward the mouse.
    const lean = 1 - leaving;
    group.rotation.y += (pointer.x * 0.25 * lean - group.rotation.y) * 0.05;
    group.rotation.x += (-pointer.y * 0.15 * lean - group.rotation.x) * 0.05;

    // Nothing on screen: wipe the canvas once, then rest until the next burst.
    if (anyVisible) {
      renderer.render(scene, camera);
      cleared = false;
    } else if (!cleared) {
      renderer.clear();
      cleared = true;
    }
    frame = requestAnimationFrame(tick);
  };
  clock.start();
  tick();

  return {
    // One burst, for a page change.
    kick() {
      // Wait for the gate to swing open first, so the makhana are not hidden behind it.
      wantedFrom = nowS() + 0.9;
      wantedUntil = wantedFrom + 0.6;
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      shapes.forEach((s) => s.dispose());
      material.dispose();
      map.dispose();
      bump.dispose();
      renderer.dispose();
    },
  };
}

export const OPENING_MS = INTRO_SECONDS * 1000;
