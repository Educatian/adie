// The lab site: the AdDIE mark built at full size on open water.
// Drawn in perspective, the three frames of the mark stand one behind another and the gold disc
// sits on the horizon. Scrolling carries the visitor through the frames and into each game.
import { THREE, runStage, canvasTexture, studioEnvironment, imageLoader, smooth, lerp, clamp } from "./stage.js";

const EYE = 3.2, D0 = 12, K = EYE / 62.4;             // metres per unit of the logo at the first frame
const GATES = ["mecha", "tide", "reboot", "ethobot"];
const STILLS = { mecha: ["mecha-1", "mecha-2", "mecha-3", "mecha-4"], tide: ["tide-1", "tide-2", "tide-3", "tide-4"], reboot: ["reboot-1", "reboot-2", "reboot-3", "reboot-4"], ethobot: ["ethobot-1", "ethobot-2"] };
const GATE0 = -62, GAP = 50, SCREEN_W = 10.2, SCREEN_H = SCREEN_W * 9 / 16, SCREEN_Y = 4.0;
const gateZ = (i) => GATE0 - GAP * i;
const MOOD = {
  dark: { top: "#070b14", mid: "#1b1c33", low: "#7b2a35", glow: "#ffb45e", fog: "#3a1f2e", water: "#0a1220", waterK: 0.62, hemi: 0.5, sky: "#6f7fb0", ground: "#5a2430", sun: 1.7, sunColor: "#ffb469", orb: "#ffc36b", halo: 0.85, env: 0.45, exposure: 1.0, dust: "#ffcf8f", crimson: "#c02a45", teal: "#1aa6d6", dark: "#ece6da", stars: 0.8 },
  light: { top: "#8fb6cf", mid: "#cfe0e6", low: "#f7ead6", glow: "#fff3d2", fog: "#e6e4da", water: "#86a9b5", waterK: 0.6, hemi: 2.3, sky: "#ffffff", ground: "#b9a88c", sun: 2.6, sunColor: "#fff0d2", orb: "#dc9a2c", halo: 0.5, env: 0.9, exposure: 1.0, dust: "#ffffff", crimson: "#9e1b32", teal: "#2b8c87", dark: "#1a191e", stars: 0 },
};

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

const screenShader = {
  vertexShader: "varying vec2 vUv; varying float vFog; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vFog = -p.z; gl_Position = projectionMatrix * p; }",
  // The picture opens from its centre in small frames, the shape of the mark.
  fragmentShader: `uniform sampler2D map; uniform float open, fade, near, far, dim; uniform vec3 fog, edge; varying vec2 vUv; varying float vFog;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    void main(){
      vec2 g = vec2(32.0, 18.0), id = floor(vUv * g), f = fract(vUv * g) - 0.5;
      vec2 c = (id + 0.5) / g - 0.5; c.x *= 1.78;
      float when = length(c) * 0.75 + hash(id) * 0.28, k = clamp((open * 1.45 - when) / 0.22, 0.0, 1.0);
      float cell = max(abs(f.x), abs(f.y)) * 2.0;
      if (k > 0.0 && cell < k * 1.02) discard;
      vec3 col = texture2D(map, vUv).rgb * dim;
      col = mix(col, edge, step(0.001, k) * smoothstep(0.0, 0.3, k) * 0.85);
      float x = clamp((vFog - near) / (far - near), 0.0, 1.0);
      gl_FragColor = vec4(mix(col, fog, x * x * 0.9), fade);
      #include <colorspace_fragment>
    }`,
};

async function build({ scene, camera, renderer, tier, view, pointer }) {
  const high = tier === "high", load = imageLoader(renderer, tier);
  scene.fog = new THREE.Fog("#000", 20, 150);
  scene.environment = studioEnvironment(renderer, { base: "#2a2730", key: "#ffe3bd", fill: "#9fc3d8" });
  const world = new THREE.Group(); scene.add(world);

  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, sun: { value: new THREE.Vector3(0, 0, -1) }, stars: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform vec3 top, mid, low, glow, sun; uniform float stars; varying vec3 d;
      float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9, 78.2, 37.7))) * 43758.5); }
      void main(){ vec3 n = normalize(d); float h = abs(n.y);
        vec3 c = mix(low, mid, smoothstep(0.0, 0.26, h)); c = mix(c, top, smoothstep(0.18, 0.75, h));
        float s = max(dot(n, normalize(sun)), 0.0); c += glow * (pow(s, 18.0) * 0.32 + pow(s, 160.0) * 0.35);
        vec3 q = floor(n * 210.0); float st = step(0.9984, hash(q)) * smoothstep(0.12, 0.5, h); c += st * stars * hash(q + 3.0);
        c += (hash(n * 900.0) - 0.5) * 0.008;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -10; scene.add(sky);

  const paint = (c, rough = 0.32, metal = 0.12) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal });
  const M = { crimson: paint("#9e1b32"), teal: paint("#2b8c87"), dark: paint("#1a191e", 0.28, 0.2) };
  // width, height above ground and stroke come straight from the logo file.
  const mark = [[156.8 + 17.6, 159.2, 17.6, 62.4, M.crimson], [99.2 + 14.4, 113.6, 14.4, 47.2, M.teal], [44.8 + 12.8, 70.4, 12.8, 32, M.dark]].map(([w, h, t, foot, m]) => {
    const d = D0 * 62.4 / foot, k = K * 62.4 / foot;
    const f = new THREE.Mesh(uFrame(w * k, h * k, t * k, t * k * 1.1), m); f.position.z = -d; world.add(f); return f;
  });
  const orbMat = new THREE.MeshBasicMaterial({ color: "#dc9a2c", fog: false });
  const orb = new THREE.Mesh(new THREE.SphereGeometry(10.4 * K * 5, 48, 32), orbMat);
  const haloTex = canvasTexture(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, "rgba(255,196,110,.75)"); g.addColorStop(0.35, "rgba(255,170,90,.22)"); g.addColorStop(1, "rgba(255,150,80,0)"); c.fillStyle = g; c.fillRect(0, 0, 256, 256); });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  halo.scale.setScalar(26); orb.add(halo); world.add(orb);

  /* Gates: a frame around each game's picture, with more pictures behind it. */
  const names = GATES.flatMap((g) => STILLS[g]);
  const tex = Object.fromEntries(await Promise.all(names.map(async (n) => [n, await load(n)])));
  const blank = canvasTexture(4, 4, (c) => { c.fillStyle = "#222"; c.fillRect(0, 0, 4, 4); });
  const fogColor = new THREE.Color(), dim = { value: 1 }, pickable = [];
  const picture = (name, w, h) => {
    const m = new THREE.ShaderMaterial({ ...screenShader, transparent: true, side: THREE.DoubleSide, uniforms: { map: { value: tex[name] || blank }, open: { value: 0 }, fade: { value: 1 }, near: { value: 22 }, far: { value: 95 }, fog: { value: fogColor }, edge: { value: new THREE.Color("#ffd08a") }, dim } });
    const geo = new THREE.PlaneGeometry(w, h, 24, 1), a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) a.setZ(i, (a.getX(i) / w) ** 2 * w * 0.1);
    return new THREE.Mesh(geo, m);
  };
  const gates = GATES.map((id, i) => {
    const g = new THREE.Group(); g.position.z = gateZ(i);
    const mat = [M.teal, M.crimson, M.dark, M.crimson][i], mat2 = [M.crimson, M.dark, M.teal, M.teal][i];
    const main = picture(STILLS[id][0], SCREEN_W, SCREEN_H); main.position.set(0, SCREEN_Y, -0.35); main.userData.pick = id; pickable.push(main);
    const f = new THREE.Mesh(uFrame(SCREEN_W + 2.1, SCREEN_Y + SCREEN_H / 2 + 1.15, 0.72, 0.8), mat);
    const back = new THREE.Mesh(uFrame(SCREEN_W + 4.6, SCREEN_Y + SCREEN_H / 2 + 2.7, 0.5, 0.5), mat2); back.position.z = -3.2;
    g.add(main, f, back);
    const extra = STILLS[id].slice(1).map((n, k) => {
      const s = k % 2 ? 1 : -1, p = picture(n, 7.2, 4.05);
      p.position.set(s * 6.3, 3.3 + (k % 2) * 0.5, -11 - k * 8); p.rotation.y = -s * 0.62; p.userData.pick = id; pickable.push(p); g.add(p); return p;
    });
    world.add(g);
    return { g, main, extra };
  });

  /* Water: the world again, upside down, under a rippled, partly clear surface. */
  let mirror = null;
  if (high) { mirror = world.clone(true); mirror.scale.y = -1; scene.add(mirror); mirror.traverse((o) => { o.userData = {}; }); }
  const water = new THREE.Mesh(new THREE.PlaneGeometry(600, 600).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { color: { value: new THREE.Color() }, sky: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, time: { value: 0 }, solid: { value: high ? 0.6 : 0.93 }, orb: { value: new THREE.Vector3() }, path: { value: 1 } },
    vertexShader: "varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",
    fragmentShader: `uniform vec3 color, sky, glow, orb; uniform float time, solid, path; varying vec3 w;
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); vec4 h = fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+vec2(1,1),vec2(127.1,311.7))))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
      void main(){ vec3 v = cameraPosition - w; float dist = length(v), graze = pow(1.0 - v.y / dist, 3.0), calm = exp(-dist * 0.035);
        float r = n(vec2(w.x * 0.55, w.z * 2.2 + time * 0.35)) * 0.6 + n(vec2(w.x * 1.7 - time * 0.2, w.z * 6.0)) * 0.4;
        vec3 c = mix(color, sky, graze * 0.72);
        c += (r - 0.5) * 0.16 * calm * (sky + 0.15);
        float line = exp(-pow((w.x - mix(cameraPosition.x, orb.x, clamp((cameraPosition.z - w.z) / max(cameraPosition.z - orb.z, 1.0), 0.0, 1.0))) / (1.1 + dist * 0.018), 2.0));
        c += glow * line * smoothstep(0.52, 0.78, r) * 0.7 * path;
        float a = solid + (r - 0.5) * 0.5 * calm + smoothstep(60.0, 220.0, dist);
        gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
        #include <colorspace_fragment>
      }`,
  }));
  scene.add(water);

  /* Lit dust, to give the flight some speed. */
  const N = high ? 420 : 160, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 34; pos[i * 3 + 1] = 0.3 + Math.random() * 11; pos[i * 3 + 2] = 6 - Math.random() * (GAP * 4 + 70); }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dustMat = new THREE.PointsMaterial({ size: 0.07, map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const dust = new THREE.Points(dustGeo, dustMat); scene.add(dust);

  const hemi = new THREE.HemisphereLight(), key = new THREE.DirectionalLight(), rim = new THREE.DirectionalLight();
  scene.add(hemi, key, key.target, rim, rim.target);

  const last = GATES.length, look = new THREE.Vector3();
  const mirrorGate = (i) => mirror?.children[world.children.indexOf(gates[i].g)];
  const mirrorOrb = mirror?.children[world.children.indexOf(orb)];
  // Camera distance along the water for each stop: 0 opening, i standing in front of gate i.
  const stand = (i) => (i === 0 ? 0 : gateZ(i - 1) + (view.portrait ? 20.5 : 11.2));

  return {
    setTheme(name) {
      const m = MOOD[name], u = sky.material.uniforms, w = water.material.uniforms;
      for (const k of ["top", "mid", "low", "glow"]) u[k].value.set(m[k]);
      u.stars.value = m.stars; fogColor.set(m.fog); scene.fog.color.set(m.fog); scene.background = new THREE.Color(m.fog);
      w.color.value.set(m.water); w.sky.value.set(m.low).lerp(new THREE.Color(m.mid), 0.45); w.glow.value.set(m.glow); w.path.value = name === "dark" ? 1 : 0.55; if (high) w.solid.value = m.waterK;
      M.crimson.color.set(m.crimson); M.teal.color.set(m.teal); M.dark.color.set(m.dark);
      orbMat.color.set(m.orb); halo.material.opacity = m.halo; dustMat.color.set(m.dust); dustMat.opacity = name === "dark" ? 0.9 : 0.7;
      hemi.color.set(m.sky); hemi.groundColor.set(m.ground); hemi.intensity = m.hemi;
      key.color.set(m.sunColor); key.intensity = m.sun; rim.color.set(m.glow); rim.intensity = m.sun * 0.8;
      scene.environmentIntensity = m.env; renderer.toneMappingExposure = m.exposure; dim.value = 1;
    },
    update(t, dt, time) {
      const tt = clamp(t, 0, last), i = Math.min(Math.floor(tt), last - 1), f = tt - i;
      const e = f * f * f * (f * (f * 6 - 15) + 10), z = lerp(stand(i), stand(i + 1), e);
      const k = Math.round(tt), near = 1 - smooth(0.0, 0.4, Math.abs(tt - k)), side = k % 2 ? 1 : -1;
      // Stand a little to one side of a gate, then swing back to its axis to go through.
      const off = k > 0 ? -side * 2.3 * near : 0;
      camera.position.set(off + pointer.sx * (k ? 0.5 : 0.35), EYE - pointer.sy * 0.25, z);
      look.set(k > 0 ? 0 : 0, k > 0 ? lerp(EYE, SCREEN_Y - 0.15, near) : EYE, z - 14);
      if (k > 0) look.x = lerp(0, -off * 0.25, near);
      camera.lookAt(look);
      camera.fov = view.portrait ? (k > 0 ? lerp(62, 46, near) : 58) : lerp(50, 46, near) * (view.aspect < 1.4 ? 1.15 : 1);
      view.shiftX = view.portrait ? 0 : near * (k > 0 ? 0.33 * side : 0.4);
      view.shiftY = near * (view.portrait ? (k > 0 ? 0.52 : 0.36) : k > 0 ? 0 : -0.12);

      sky.position.set(camera.position.x, 0, z); water.position.z = z;
      const ahead = z - 60; orb.position.set(0, EYE + Math.sin(time * 0.5) * 0.06, Math.max(ahead, -400));
      orb.position.x = lerp(0, 9 * (i % 2 ? 1 : -1), Math.min(smooth(0.25, 0.7, f), 1)) * (i === 0 ? 1 : 1) * (tt > 0.2 ? 1 : 0);
      if (i > 0) orb.position.x = lerp(9 * (i % 2 ? -1 : 1), 9 * (i % 2 ? 1 : -1), smooth(0.3, 0.7, f));
      if (mirrorOrb) mirrorOrb.position.copy(orb.position);
      sky.material.uniforms.sun.value.copy(orb.position).sub(camera.position).normalize(); water.material.uniforms.orb.value.copy(orb.position); water.material.uniforms.time.value = time;
      key.position.set(camera.position.x + 7, 12, z + 9); key.target.position.set(0, 2, z - 14);
      rim.position.copy(orb.position).setY(9); rim.target.position.set(0, 2, z - 10);
      gates.forEach((g, n) => {
        // A gate rises out of the water as the previous one is passed.
        const rise = smooth(n + 0.28, n + 0.72, tt), openTo = smooth(n + 1.2, n + 1.5, tt), shown = rise > 0.001 && tt < n + 2.15;
        g.g.visible = shown; g.g.position.y = (rise - 1) * 11;
        g.main.material.uniforms.open.value = openTo;
        g.extra.forEach((p, q) => { p.material.uniforms.fade.value = smooth(n + 1.12, n + 1.3, tt); p.visible = shown && tt > n + 1.12; p.position.y = 3.3 + (q % 2) * 0.5 + Math.sin(time * 0.6 + q * 2) * 0.12; });
        const m = mirrorGate(n);
        if (m) { m.visible = shown; m.position.y = g.g.position.y; g.extra.forEach((p, q) => { const c = m.children[g.g.children.indexOf(p)]; c.visible = p.visible; c.position.y = p.position.y; }); }
      });
      mark.forEach((f) => { f.visible = f.position.z < z + 4; });
      dust.position.y = Math.sin(time * 0.15) * 0.3;
    },
    pick(ray) {
      const hit = ray.intersectObjects(pickable.filter((o) => o.visible && o.parent.visible), false)[0];
      return hit && hit.distance < 24 ? hit.object.userData.pick : null;
    },
  };
}

export const start = (stage, canvas) => runStage({ stage, canvas, build, fov: 50 });
