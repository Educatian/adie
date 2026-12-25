// The lab site: the AdDIE mark built at full size on open water, and behind it a ring of five arches,
// one for each research direction, around the gold disc of the mark. The disc becomes the partner globe.
import { THREE, runStage, canvasTexture, studioEnvironment, smooth, lerp } from "./stage.js";

const EYE = 3.2, D0 = 12, K = EYE / 62.4;             // metres per unit of the logo at the first frame
const CENTRE = -60, RING = 11, TURN = Math.PI * 2 / 5, DISC = 10.4 * K * 5;
const HOME = [33.2098, -87.5692];                     // Tuscaloosa
// Land on a sphere of evenly spread points, one bit each. From Natural Earth 1:110m (public domain).
const LAND_N = 9000, LAND = "AAAAAICQEJJCBkJICggIIUMg5gAMhIADMnIAJszMlphxEvN2JLy1lvbS0lpaWktraWstLeX3ytp9f3t/f+2tvL2Vt/v3Vt7Oyln5Oysz5+ak3J2VlTNzWmbOyMm5OSE75+70zJyQnzNzen5OzM25OTk35+b03JyWm3Nzem5Oze25OTUn5+b0nJyak3Nzek5Oze25OTUnp+Z23Jyak3Nzam5Ozci4OT0nJ2bUnJyYkzEyek5Pzag4GTGn5ubUnJyYU3FyYkZNyKk4OTGnZsTknJiQUzFiYkZNyYkYMTGnZuTEjJyQkTNiakZMyOgZOSWjZ8TUjJiQUTNiSkZPiKkZMSWjJsSUjJ6SUXNiSkZNyCk5NSWnpsSUnJqSU3NqSk5BiSk5JSWnpMSUnJISU3NKSk5BqSkpJSWjoJSUnJISU1BKSk5BKSkoJSWipJQUnJJSUVJKCkxJKSkoJYWippQUkJJSQ0FKCgxJKSkgNYWCpJQUmJJSQUBqCgwJKSkgJYWCgNQUEBJSQUBKCg8BqSkgJIWCgNQUEIJSUkBoCgkBqSkgFIWAgNAUFoJSQkAoCgkBKSggBIWEgBAUEgJSQEAoCgsBIaAgBIWEgpAQEgJSUlEoKgkBIaEgBKSEghBQEgpSUkEIKAkFIaAoBJSEghBQEApSUkEIKAlFIaAgBJSEggBQEAoKUEEAKEhFBaAgABSAggBQEIoKUEEAKEgFBaAgEBWgggBQEIoKQFEgKkAFAaAgFBWggkBUAAoKQEEgKkJFBaAAFBWggkJUAAqKQAEhKkJFRaCAFBShAkJQAIqKQAEhKABFxaCAFBSBAmJQQAqKQAEhKAAHxaiAFBSBAmJQQAqKQAEhKgBFhKCAFBSAAmJQAAoKQAEpKAAFhKAAFBSAAkJQAAoKQAEpKAAFhKAIFBSBIlJQAAoIQFEoKAAFhKAAFBSBIlBQAIoIQFEoKJL1t///PRmBolBQAIoIQBEoIgJFIaAIFBGBolBABIoIQBEoIgJFIagIFBGBIlBEBIoCUBEoIgJFoIgIFAWhIlBEBIoCUBEoAkJFoIgIFAWhIlAEBIrAEREoAkJFoAgIFAEhIlAEBIpAEREoAkJFoAgIFAEjIlAEBIpAERAoAkJEoAgIFAEjIFAEhIhAERAoAEZAoAAIEAAiIFAAhIBAARAgAARAgAAIAAACIEAACAAAARAgAARAgAAIAAACIEAACAAAARAAAAQCAAAQAAACAAAACAAAABAAAAQCAAAQAAACIAAACAAAAAAAAAQAAAAQAAAAACAACAAAACAAAAAAAAAQAAAAQAAACAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAAAAAAQAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
const MOOD = {
  dark: { top: "#070a12", mid: "#141a2c", low: "#2b2a40", glow: "#a8713f", fog: "#1b1c2c", water: "#070c16", hemi: 0.55, sky: "#8291bd", ground: "#3a2430", sun: 1.9, sunColor: "#ffd9ae", rim: 1.1, orb: "#f3b75f", halo: 0.6, env: 0.5, dust: "#ffcf8f", crimson: "#b52743", teal: "#249a97", dark: "#ece6da", gold: "#f3b75f", land: "#ffdf9e", ball: "#152236", stars: 0.7, reflect: 0.94 },
  light: { top: "#a9c3d0", mid: "#dbe5e8", low: "#f5efe4", glow: "#fff0cf", fog: "#e9e9e3", water: "#8fabb3", hemi: 2.1, sky: "#ffffff", ground: "#c2b49c", sun: 2.3, sunColor: "#fff3dc", rim: 0.6, orb: "#dfa035", halo: 0.35, env: 0.8, dust: "#ffffff", crimson: "#9e1b32", teal: "#22807b", dark: "#26252b", gold: "#d2932a", land: "#9e1b32", ball: "#f7f5ee", stars: 0, reflect: 0.86 },
};
const UP = new THREE.Vector3(0, 1, 0);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const globePoint = (lat, lon, r) => { const a = lat * Math.PI / 180, b = lon * Math.PI / 180; return V3(Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)).multiplyScalar(r); };

// One frame of the mark: an upside-down U with round corners and round feet, as a swept bar.
function uFrame(width, height, thick, depth) {
  const w = width / 2, r = thick * 0.5, i = w - thick, s = new THREE.Shape();
  s.moveTo(-w, r); s.lineTo(-w, height - thick); s.absarc(-w + thick, height - thick, thick, Math.PI, Math.PI / 2, true);
  s.lineTo(w - thick, height); s.absarc(w - thick, height - thick, thick, Math.PI / 2, 0, true);
  s.lineTo(w, r); s.absarc(w - r, r, r, 0, Math.PI, true); s.lineTo(i, height - thick * 1.12);
  s.absarc(i - thick * 0.12, height - thick * 1.12, thick * 0.12, 0, Math.PI / 2, false);
  s.lineTo(-i + thick * 0.12, height - thick); s.absarc(-i + thick * 0.12, height - thick * 1.12, thick * 0.12, Math.PI / 2, Math.PI, false);
  s.lineTo(-i, r); s.absarc(-w + r, r, r, 0, Math.PI, true);
  const b = thick * 0.07;
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 20 }).translate(0, 0, -depth / 2);
}

/* Small building blocks: many rods or many balls in one draw call. */
const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), S4 = new THREE.Vector3(), D4 = new THREE.Vector3(), C4 = new THREE.Vector3();
const rod = (mesh, i, a, b, r) => { D4.subVectors(b, a); const l = D4.length(); mesh.setMatrixAt(i, M4.compose(C4.addVectors(a, b).multiplyScalar(0.5), Q4.setFromUnitVectors(UP, D4.divideScalar(l || 1)), S4.set(r, l, r))); };
const ball = (mesh, i, p, r) => mesh.setMatrixAt(i, M4.compose(p, Q4.identity(), S4.setScalar(r)));
const cyl = new THREE.CylinderGeometry(1, 1, 1, 10), orbGeo = new THREE.SphereGeometry(1, 24, 16);
const rods = (list, r, m) => { const x = new THREE.InstancedMesh(cyl, m, list.length); list.forEach(([a, b, k], i) => rod(x, i, a, b, r * (k || 1))); x.frustumCulled = false; return x; };
const balls = (list, m) => { const x = new THREE.InstancedMesh(orbGeo, m, list.length); list.forEach(([p, r], i) => ball(x, i, p, r)); x.frustumCulled = false; return x; };

/* The emblems. Each returns { group, move(time) } and fits a space about 3.6 wide and 4 high. */
const EMBLEMS = [
  // Immersive environments: a person inside a world that surrounds them.
  (M) => {
    const g = new THREE.Group(), dome = new THREE.Group(), geo = new THREE.IcosahedronGeometry(1.75, 2), p = geo.attributes.position, seen = new Map();
    const id = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => v.toFixed(2)).join();
    for (let i = 0; i < p.count; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
      const x = V3().fromBufferAttribute(p, i + a), y = V3().fromBufferAttribute(p, i + b), key = [id(i + a), id(i + b)].sort().join("|");
      if (Math.min(x.y, y.y) > -0.75) seen.set(key, [x, y]);
    }
    const edges = [...seen.values()], knots = [...new Map(edges.flat().map((v) => [v.toArray().map((n) => n.toFixed(2)).join(), v])).values()];
    dome.add(rods(edges, 0.022, M.teal), balls(knots.map((v) => [v, 0.055]), M.teal));
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.62, 6, 18), M.crimson), head = new THREE.Mesh(orbGeo, M.crimson); body.position.y = -0.35; head.position.y = 0.44; head.scale.setScalar(0.23);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.15, 0.2), M.dark); visor.position.set(0, 0.46, 0.17);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.07, 48), M.dark); base.position.y = -0.95;
    const world = balls(Array.from({ length: 7 }, (_, i) => [V3(), 0]), M.gold);
    g.add(dome, body, head, visor, base, world);
    return { group: g, move(t) {
      dome.rotation.y = t * 0.1;
      for (let i = 0; i < 7; i++) { const a = i * 0.9 + t * 0.28; ball(world, i, C4.set(Math.cos(a) * 1.15, Math.sin(t * 0.7 + i * 1.7) * 0.4 + 0.1, Math.sin(a) * 1.15).clone(), 0.07 + (i % 3) * 0.035); }
      world.instanceMatrix.needsUpdate = true;
    } };
  },
  // Learning analytics: traces moving through a network.
  (M) => {
    const g = new THREE.Group(), N = 26, pts = Array.from({ length: N }, (_, i) => { const y = 1 - 2 * (i + 0.5) / N, a = i * 2.39996, r = Math.sqrt(1 - y * y), k = 1.15 + rnd(i) * 0.65; return V3(Math.cos(a) * r * k, y * 1.75, Math.sin(a) * r * k); });
    const near = new Map();
    pts.forEach((p, i) => pts.map((q, j) => [p.distanceTo(q), j]).filter(([, j]) => j !== i).sort((a, b) => a[0] - b[0]).slice(0, 3).forEach(([, j]) => near.set([i, j].sort((a, b) => a - b).join(), [pts[i], pts[j]])));
    const edges = [...near.values()], big = (i) => 0.08 + rnd(i, 3) ** 2 * 0.17;
    const some = (k) => pts.map((p, i) => [p, big(i), i]).filter(([, , i]) => (i % 5 < 2) === k);
    const sparks = balls(Array.from({ length: 16 }, () => [V3(), 0.05]), M.gold);
    g.add(rods(edges, 0.018, M.dark), balls(some(true), M.crimson), balls(some(false), M.teal), sparks);
    return { group: g, move(t) {
      g.rotation.y = t * 0.12;
      for (let i = 0; i < 16; i++) { const v = t * (0.28 + rnd(i) * 0.2) + i * 7.3, e = edges[Math.floor(rnd(i, Math.floor(v)) * edges.length)], f = v % 1; ball(sparks, i, C4.lerpVectors(e[0], e[1], smooth(0, 1, f)).clone(), 0.062 * Math.sin(f * Math.PI)); }
      sparks.instanceMatrix.needsUpdate = true;
    } };
  },
  // Inclusive and adaptive design: several routes to the same place.
  (M) => {
    const g = new THREE.Group(), mats = [M.teal, M.crimson, M.dark, M.crimson, M.teal];
    const ways = mats.map((m, i) => {
      const s = i - 2, a = s * 0.78, w = 1.05 + (i % 2) * 0.5;
      const c = new THREE.CatmullRomCurve3([V3(0, -1.75, 0), V3(s * 0.32, -1.05, 0.1), V3(Math.sin(a) * w, -0.25, Math.cos(a * 1.7) * 0.75), V3(Math.sin(a + 0.35) * w * 0.95, 0.65, Math.cos(a * 2.3) * 0.55), V3(s * 0.16, 1.35, 0.1), V3(0, 1.75, 0)]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 70, 0.05 + (i % 3) * 0.014, 10), m)); return c;
    });
    const ends = balls([[V3(0, -1.78, 0), 0.2], [V3(0, 1.82, 0), 0.3]], M.gold), walkers = balls(Array.from({ length: 10 }, () => [V3(), 0.1]), M.gold);
    g.add(ends, walkers);
    return { group: g, move(t) {
      g.rotation.y = Math.sin(t * 0.2) * 0.55;
      for (let i = 0; i < 10; i++) { const k = i % 5, f = (t * (0.055 + k * 0.012) + (i > 4 ? 0.5 : 0) + k * 0.17) % 1; ball(walkers, i, ways[k].getPoint(f), 0.115 * smooth(0, 0.08, f) * smooth(1, 0.92, f)); }
      walkers.instanceMatrix.needsUpdate = true;
    } };
  },
  // Generative AI agents: a form made of many small parts that answers the people around it.
  (M, high, dot) => {
    const g = new THREE.Group(), N = high ? 2600 : 1100, pos = new Float32Array(N * 3), seed = new Float32Array(N);
    for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + 0.5) / N, a = i * 2.39996, r = Math.sqrt(1 - y * y); pos.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3); seed[i] = rnd(i); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
    const mat = new THREE.PointsMaterial({ size: 0.062, map: dot, alphaTest: 0.35, sizeAttenuation: true }), uni = { time: { value: 0 } };
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uni);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float seed; uniform float time;")
        .replace("#include <begin_vertex>", `vec3 n = position; float a = time * 0.5;
          float w = sin(n.x * 3.1 + a) * sin(n.y * 2.7 - a * 0.8) * sin(n.z * 3.4 + a * 0.6);
          vec3 transformed = n * (1.32 + w * 0.5 + (seed > 0.86 ? 0.28 * sin(a + seed * 60.0) : 0.0));`);
    };
    M.points.push(mat);
    const spots = [V3(-1.55, -1.1, 0.7), V3(1.6, -0.75, 0.6), V3(0.35, 1.72, 0.5)], people = balls(spots.map((p) => [p, 0.2]), M.crimson), words = balls(Array.from({ length: 12 }, () => [V3(), 0.05]), M.gold);
    const core = new THREE.Mesh(orbGeo, M.teal); core.scale.setScalar(0.72);
    const cloud = new THREE.Points(geo, mat); cloud.frustumCulled = false; g.add(core, cloud, people, words);
    return { group: g, move(t) {
      uni.time.value = t; cloud.rotation.y = t * 0.08; core.scale.setScalar(0.72 + Math.sin(t * 0.9) * 0.03);
      for (let i = 0; i < 12; i++) { const p = spots[i % 3], f = (t * 0.16 + i / 12 + rnd(i) * 0.05) % 1, there = i % 2 ? f : 1 - f; C4.copy(p).multiplyScalar(lerp(0.45, 0.94, there)); C4.y += Math.sin(there * Math.PI) * 0.22; ball(words, i, C4.clone(), 0.055 * Math.sin(f * Math.PI)); }
      words.instanceMatrix.needsUpdate = true;
    } };
  },
  // Engineering and STEM: a load crossing a truss, which bends under it.
  (M) => {
    const g = new THREE.Group(), n = 6, L = 3.7, bars = [], at = (i) => -L / 2 + (L * i) / n;
    for (const z of [-0.45, 0.45]) for (let i = 0; i < n; i++) {
      bars.push([at(i), 0, z, at(i + 1), 0, z], [at(i), 0, z, at(i + 0.5), 0.95, z], [at(i + 0.5), 0.95, z, at(i + 1), 0, z]);
      if (i) bars.push([at(i - 0.5), 0.95, z, at(i + 0.5), 0.95, z]);
    }
    for (let i = 0; i <= n; i++) bars.push([at(i), 0, -0.45, at(i), 0, 0.45]);
    const a = V3(), b = V3(), beam = rods(bars.map(() => [V3(), V3(0, 1, 0)]), 0.05, M.teal), weight = new THREE.Mesh(orbGeo, M.gold); weight.scale.setScalar(0.42);
    g.add(beam, weight);
    const sag = (x, load) => -0.42 * Math.exp(-(((x - load) / 1.5) ** 2)) * (1 - (2 * x / L) ** 2);
    return { group: g, move(t) {
      const load = Math.sin(t * 0.35) * 1.35;
      bars.forEach((v, i) => { a.set(v[0], v[1] + sag(v[0], load), v[2]); b.set(v[3], v[4] + sag(v[3], load), v[5]); rod(beam, i, a, b, v[1] || v[4] ? 0.045 : 0.06); });
      beam.instanceMatrix.needsUpdate = true;
      weight.position.set(load, 0.48 + sag(load, load), 0); weight.rotation.z = -load / 0.42; g.rotation.y = 0.42 + Math.sin(t * 0.16) * 0.18;
    } };
  },
];

async function build({ scene, camera, renderer, tier, view, pointer, views }) {
  const high = tier === "high", names = views.map((v) => v.dataset.view), partners = window.__addie.partners;
  scene.fog = new THREE.Fog("#000", 18, 120);
  scene.environment = studioEnvironment(renderer, { base: "#2a2730", key: "#ffe3bd", fill: "#9fc3d8" });
  const dot = canvasTexture(64, 64, (c) => { c.fillStyle = "#fff"; c.beginPath(); c.arc(32, 32, 28, 0, 7); c.fill(); });

  /* Sky */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, sun: { value: V3(0, 0, -1) }, stars: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform vec3 top, mid, low, glow, sun; uniform float stars; varying vec3 d;
      float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5); }
      void main(){ vec3 n = normalize(d); float h = abs(n.y);
        vec3 c = mix(low, mid, smoothstep(0.0, 0.3, h)); c = mix(c, top, smoothstep(0.2, 0.8, h));
        float s = max(dot(n, normalize(sun)), 0.0); c += glow * (pow(s, 14.0) * 0.2 + pow(s, 120.0) * 0.22);
        vec3 q = floor(n * 210.0); c += step(0.9986, hash(q)) * smoothstep(0.12, 0.5, h) * stars * hash(q + 3.0);
        c += (hash(n * 900.0) - 0.5) * 0.008;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -10; scene.add(sky);

  const paint = (rough = 0.34, metal = 0.1) => new THREE.MeshStandardMaterial({ roughness: rough, metalness: metal });
  const M = { crimson: paint(), teal: paint(), dark: paint(0.3, 0.18), gold: paint(0.28, 0.35), points: [] };

  /* The mark. Width, height above ground and stroke come straight from the logo file. */
  const mark = [[156.8 + 17.6, 159.2, 17.6, 62.4, M.crimson], [99.2 + 14.4, 113.6, 14.4, 47.2, M.teal], [44.8 + 12.8, 70.4, 12.8, 32, M.dark]].map(([w, h, t, foot, m]) => {
    const d = D0 * 62.4 / foot, k = K * 62.4 / foot, f = new THREE.Mesh(uFrame(w * k, h * k, t * k, t * k * 1.1), m);
    f.position.z = -d; scene.add(f); return f;
  });

  /* The disc, which turns into the globe. */
  const orbMat = new THREE.MeshBasicMaterial({ fog: false }), orb = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), orbMat);
  const haloTex = canvasTexture(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, "rgba(255,206,130,.7)"); g.addColorStop(0.35, "rgba(255,186,110,.2)"); g.addColorStop(1, "rgba(255,170,90,0)"); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); scene.add(orb, halo);
  const R = 4.1, globe = new THREE.Group(), lean = new THREE.Group(), spin = new THREE.Group();
  const seaMat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.05 }), sea = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 48), seaMat);
  const bits = Uint8Array.from(atob(LAND), (c) => c.charCodeAt(0)), land = [];
  for (let i = 0; i < LAND_N; i++) if (bits[i >> 3] & (1 << (i & 7))) land.push(...globePoint(Math.asin(1 - 2 * (i + 0.5) / LAND_N) * 180 / Math.PI, (i * 180 * (3 - Math.sqrt(5))) % 360, R + 0.02).toArray());
  const landMat = new THREE.PointsMaterial({ size: 0.085, map: dot, alphaTest: 0.4 });
  const landDots = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(land), 3)), landMat);
  const from = globePoint(...HOME, R), arcMat = M.teal, arcs = partners.map((p) => {
    const to = globePoint(p.lat, p.lon, R), angle = from.angleTo(to);
    if (angle < 0.02) return null;
    const lift = 0.12 + angle * 0.34, pts = Array.from({ length: 33 }, (_, k) => { const f = k / 32, s = Math.sin(angle); return from.clone().multiplyScalar(Math.sin((1 - f) * angle) / s).addScaledVector(to, Math.sin(f * angle) / s).multiplyScalar(1 + (lift * Math.sin(f * Math.PI)) / R * 1.6); });
    const curve = new THREE.CatmullRomCurve3(pts), m = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.017, 6), arcMat); m.userData.curve = curve; spin.add(m); return m;
  });
  const pins = balls([[from.clone().multiplyScalar(1.012), 0.13], ...partners.map((p) => [globePoint(p.lat, p.lon, R * 1.008), 0.072])], M.crimson), courier = new THREE.Mesh(orbGeo, M.gold);
  spin.add(sea, landDots, pins, courier); lean.add(spin); globe.add(lean); scene.add(globe);

  /* The ring of arches */
  const archGeo = uFrame(6, 6.5, 0.6, 0.85), ring = new THREE.Group(); ring.position.z = CENTRE; scene.add(ring);
  const arches = EMBLEMS.map((make, i) => {
    const g = new THREE.Group(), a = i * TURN, e = make(M, high, dot);
    g.add(new THREE.Mesh(archGeo, [M.crimson, M.teal, M.dark, M.teal, M.crimson][i])); e.group.position.y = 3.05; g.add(e.group);
    g.rotation.y = a; ring.add(g); return { g, a, e };
  });

  /* Water with a true reflection: the scene is drawn a second time from below the surface. */
  const mirror = new THREE.PerspectiveCamera(), target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: high ? 4 : 0 }), share = high ? 0.6 : 0.4, look = V3();
  const water = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { map: { value: target.texture }, color: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, sun: { value: V3() }, time: { value: 0 }, reflectK: { value: 0.9 }, path: { value: 1 }, touch: { value: V3(0, 0, 0) } },
    vertexShader: "varying vec3 w; varying vec4 s; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; s = projectionMatrix * viewMatrix * p; gl_Position = s; }",
    fragmentShader: `uniform sampler2D map; uniform vec3 color, glow, sun, touch; uniform float time, reflectK, path; varying vec3 w; varying vec4 s;
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); vec4 h = fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+vec2(1,1),vec2(127.1,311.7))))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
      void main(){
        vec3 v = cameraPosition - w; float dist = length(v), graze = pow(1.0 - v.y / dist, 3.0), calm = exp(-dist * 0.03);
        vec2 q = w.xz; float r = n(q * vec2(0.7, 0.9) + time * 0.22) * 0.62 + n(q * 2.3 - time * 0.31) * 0.38, r2 = n(q.yx * vec2(0.9, 0.7) - time * 0.2);
        // Rings spread from the point on the water under the pointer.
        float d = length(w.xz - touch.xy), wake = sin(d * 5.0 - time * 5.0) * exp(-d * 0.55) * touch.z;
        vec2 uv = s.xy / s.w * 0.5 + 0.5; uv.y = 1.0 - uv.y;
        uv += (vec2(r2 - 0.5, (r - 0.5) * 2.2) * 0.022 + wake * 0.012) * (0.25 + calm);
        vec3 refl = texture2D(map, clamp(uv, 0.002, 0.998)).rgb;
        vec3 c = mix(color, refl, clamp(0.3 + graze * 0.75, 0.0, 1.0) * reflectK);
        float line = exp(-pow((w.x - mix(cameraPosition.x, sun.x, clamp((cameraPosition.z - w.z) / (cameraPosition.z - sun.z + 0.001), 0.0, 1.0))) / (0.9 + dist * 0.02), 2.0));
        c += glow * (line * smoothstep(0.58, 0.8, r) * 0.35 * path + max(wake, 0.0) * 0.1);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  scene.add(water);

  /* Lit dust */
  const N = high ? 380 : 140, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) pos.set([(rnd(i) - 0.5) * 56, 0.4 + rnd(i, 1) * 11, 10 - rnd(i, 2) * 100], i * 3);
  const dustMat = new THREE.PointsMaterial({ size: 0.075, map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const dust = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(pos, 3)), dustMat); scene.add(dust);

  const hemi = new THREE.HemisphereLight(), key = new THREE.DirectionalLight(), rim = new THREE.DirectionalLight();
  scene.add(hemi, key, key.target, rim, rim.target);

  /* One view after another: ring angle or place, target, lens, and the shift that leaves room for text. */
  const area = names.map((n, i) => names.slice(0, i).filter((x) => x === "area").length);
  const P = () => view.portrait;
  const shots = {
    mark: (u) => ({ p: [0, EYE, (P() ? 6 : 0) - (u - 0.5) * 9], q: [0, EYE, -60], fov: P() ? 60 : 50, x: P() ? 0 : 0.45, y: P() ? 0.34 : -0.12 }),
    area: (u, i) => { const a = area[i] * TURN + (u - 0.5) * 0.34, d = RING + (P() ? 17 : 12); return { p: [Math.sin(a) * d, 2.7, CENTRE + Math.cos(a) * d], q: [0, 2.9, CENTRE], fov: P() ? 46 : 42, x: P() ? 0 : 0.44, y: P() ? 0.4 : -0.06, a, d }; },
    globe: (u) => { const a = 5 * TURN + (u - 0.5) * 0.3, d = P() ? 25 : 16.5; return { p: [Math.sin(a) * d, 4.4, CENTRE + Math.cos(a) * d], q: [0, 4.9, CENTRE], fov: 42, x: P() ? 0 : 0.42, y: P() ? 0.42 : 0, a, d }; },
    aisle: (u, i) => { const s = i % 2 ? 1 : -1, k = (u - 0.5) * 2; return { p: [s * (3.4 - k * 3.4), 2.6 + k * 0.5, 4 - k * 9], q: [s * -1.2, 4.4, -26], fov: P() ? 64 : 48, x: 0, y: 0 }; },
    shore: (u) => ({ p: [-8.5 + u * 5, 4.3, 7.5], q: [0, 4.0, -17], fov: P() ? 62 : 44, x: 0, y: P() ? 0.3 : 0.36 }),
  };
  const mix = (a, b, e) => a.map((v, k) => lerp(v, b[k], e));
  const layer = document.querySelector("#labels"), tag = document.createElement("span"); tag.className = "pl"; layer.append(tag);
  const items = [...document.querySelectorAll("[data-partner]")]; let who = 0, turned = 0, held = -1, lon = -40, lat = 20, along = 0;
  items.forEach((el, i) => { el.addEventListener("pointerenter", () => { held = i; }); el.addEventListener("pointerleave", () => { held = -1; }); });
  const ray = new THREE.Raycaster(), aim = new THREE.Vector2(), flat = new THREE.Plane(UP, 0), hit = V3(), W = V3();
  let sized = "";

  return {
    setTheme(name) {
      const m = MOOD[name], u = sky.material.uniforms, w = water.material.uniforms;
      for (const k of ["top", "mid", "low", "glow"]) u[k].value.set(m[k]);
      u.stars.value = m.stars; scene.fog.color.set(m.fog); scene.background = new THREE.Color(m.fog);
      w.color.value.set(m.water); w.glow.value.set(m.glow); w.path.value = name === "dark" ? 1 : 0.6; w.reflectK.value = m.reflect;
      for (const k of ["crimson", "teal", "dark", "gold"]) M[k].color.set(m[k]);
      M.points.forEach((p) => p.color.set(name === "dark" ? "#8fe0d8" : "#17605c"));
      orbMat.color.set(m.orb); halo.material.opacity = m.halo; dustMat.color.set(m.dust); dustMat.opacity = name === "dark" ? 0.8 : 0.6;
      seaMat.color.set(m.ball); landMat.color.set(m.land); halo.userData.k = m.halo;
      hemi.color.set(m.sky); hemi.groundColor.set(m.ground); hemi.intensity = m.hemi * (high ? 1 : 1.1);
      key.color.set(m.sunColor); key.intensity = m.sun; rim.color.set(m.glow); rim.intensity = m.rim; scene.environmentIntensity = m.env;
    },
    update({ t, local, dt, time }) {
      const i0 = Math.min(Math.floor(t), names.length - 1), i1 = Math.min(i0 + 1, names.length - 1), f = t - i0, A = names[i0], B = names[i1], e = smooth(0.12, 0.88, f);
      const a = shots[A](local[i0], i0), b = shots[B](local[i1], i1);
      // Between two stops on the ring the camera walks around it, a little further out on the way.
      if (a.a != null && b.a != null) {
        const ang = lerp(a.a, b.a, e), d = lerp(a.d, b.d, e) + Math.sin(e * Math.PI) * 3.2;
        camera.position.set(Math.sin(ang) * d, lerp(a.p[1], b.p[1], e) + Math.sin(e * Math.PI) * 0.7, CENTRE + Math.cos(ang) * d);
      } else camera.position.fromArray(mix(a.p, b.p, e));
      look.fromArray(mix(a.q, b.q, e));
      const weight = (n) => (A === n ? 1 - e : 0) + (B === n ? e : 0), gk = weight("globe"), rk = weight("area"), onRing = Math.max(gk, rk);
      // The pointer moves the visitor sideways and up, so near and far parts slide against each other.
      W.subVectors(look, camera.position).setY(0).normalize(); const sx = pointer.sx * lerp(1.15, 1.7, onRing);
      camera.position.x += -W.z * sx; camera.position.z += W.x * sx; camera.position.y = Math.max(0.9, camera.position.y - pointer.sy * 0.75);
      camera.lookAt(look); camera.updateMatrixWorld();
      camera.fov = lerp(a.fov, b.fov, e) * (view.aspect > 0.85 && view.aspect < 1.45 ? 1.18 : 1); view.shiftX = lerp(a.x, b.x, e); view.shiftY = lerp(a.y, b.y, e);
      sky.position.set(camera.position.x, 0, camera.position.z); water.position.set(camera.position.x, 0, camera.position.z);

      /* Disc and globe */
      const r = lerp(lerp(DISC, 1.5, smooth(0, 1, rk)), R * 0.4, gk), y = lerp(EYE, 4.9, gk) + Math.sin(time * 0.5) * 0.05;
      orb.position.set(0, y, CENTRE); orb.scale.setScalar(r); halo.position.copy(orb.position); halo.scale.setScalar(r * lerp(10, 14, gk)); halo.material.opacity = halo.userData.k * (1 - gk * 0.45);
      globe.visible = gk > 0.02; orb.visible = gk < 0.6;
      if (globe.visible) {
        const g = smooth(0.15, 0.85, gk); globe.position.copy(orb.position); globe.scale.setScalar(lerp(0.36, 1, g));
        turned += dt; if (held >= 0) { who = held; turned = 0; } else if (turned > 3.4) { who = (who + 1) % partners.length; turned = 0; along = 0; }
        const p = partners[who], ease = 1 - Math.exp(-dt * 1.7), dl = ((lerp(HOME[1], p.lon, 0.52) + (Math.abs(p.lon - HOME[1]) > 180 ? 180 : 0) - lon + 540) % 360) - 180;
        lon += dl * ease; lat += (lerp(HOME[0], p.lat, 0.6) * 0.75 - lat) * ease;
        globe.rotation.y = Math.atan2(camera.position.x, camera.position.z - CENTRE); lean.rotation.x = lat * Math.PI / 180; spin.rotation.y = -lon * Math.PI / 180;
        along = Math.min(1, along + dt * 0.55); const arc = arcs[who];
        courier.visible = !!arc; if (arc) courier.position.copy(arc.userData.curve.getPoint(smooth(0, 1, along)));
        courier.scale.setScalar(0.13);
        items.forEach((el, i) => el.classList.toggle("on", i === who));
        globe.updateMatrixWorld(true);
        tag.textContent = p.name; tag.style.opacity = (smooth(0.8, 1, gk) * smooth(0.55, 0.9, along)).toFixed(2);
        const s = globePoint(p.lat, p.lon, R * 1.05).applyMatrix4(spin.matrixWorld).project(camera);
        tag.style.transform = `translate(-50%, 0.9rem) translate(${Math.min((s.x + 1) / 2 * view.w, view.w - tag.offsetWidth / 2 - 8).toFixed(1)}px, ${((1 - s.y) / 2 * view.h).toFixed(1)}px)`;
      } else if (tag.style.opacity !== "0") tag.style.opacity = "0";

      /* Arches step back as the globe arrives. */
      ring.visible = rk > 0.01 || (gk > 0 && gk < 1);
      if (ring.visible) arches.forEach((m) => {
        const out = RING + gk * 26; m.g.position.set(Math.sin(m.a) * out, 0, Math.cos(m.a) * out); m.g.visible = gk < 0.96; m.e.move(time);
      });

      sky.material.uniforms.sun.value.copy(orb.position).sub(camera.position).normalize();
      const w = water.material.uniforms; w.sun.value.copy(orb.position); w.time.value = time;
      aim.set(pointer.sx, -pointer.sy); ray.setFromCamera(aim, camera); const on = ray.ray.intersectPlane(flat, hit); w.touch.value.set(hit.x, hit.z, on && hit.distanceTo(camera.position) < 40 ? pointer.on : 0);
      W.subVectors(camera.position, look).setY(0).normalize();
      key.position.set(camera.position.x + W.x * 4 + W.z * 8, 12, camera.position.z + W.z * 4 - W.x * 8); key.target.position.copy(look);
      rim.position.copy(orb.position).setY(9); rim.target.position.copy(camera.position).setY(2);
      mark.forEach((m) => { m.visible = onRing < 0.5 || camera.position.z < -26; });
      dust.position.y = Math.sin(time * 0.15) * 0.3;
    },
    before() {
      const w = Math.round(renderer.domElement.width * share), h = Math.round(renderer.domElement.height * share), id = `${w}x${h}`;
      if (id !== sized) { sized = id; target.setSize(w, h); }
      mirror.position.set(camera.position.x, -camera.position.y, camera.position.z); mirror.lookAt(look.x, -look.y, look.z); mirror.updateMatrixWorld();
      mirror.projectionMatrix.copy(camera.projectionMatrix); mirror.projectionMatrix.elements[9] *= -1; mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
      water.visible = false; renderer.setRenderTarget(target); renderer.render(scene, mirror); renderer.setRenderTarget(null); water.visible = true;
    },
  };
}

export const start = (canvas) => runStage({ canvas, build, fov: 50, toneMapping: THREE.NeutralToneMapping });
