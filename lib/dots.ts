// Draws a turning object, and optionally two hands, as ordered-dither dots with plain WebGL2.
const GRID = 160 // dots per side of the object
const HW = 312, HH = 250 // dots across and down each hand
const TIP = [[293, 216], [18, 31]] // index fingertip in each hand image: left, right
// Where the fingertips meet the object, as fractions of its box. Side by side on wide screens;
// on upright ones the hands come from opposite corners, so both fit whole.
const WIDE = [[.04, .44], [.96, .5]], TALL = [[.25, .11], [.75, .86]]
const STREAM = 420
const FRAMES = 64
const TRAIL = 10

// Every dot is one vertex. Mode 0: the turning object. 1: a hand. 2: dots passing from one fingertip to the other.
const VS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform vec4 uBox, uFace, uText; uniform vec2 uEdge; uniform int uMode; uniform float uTime, uTurn, uMorph, uScatter, uDot;
uniform sampler2D uA, uB; uniform vec3 uTrail[${TRAIL}];
float h(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
float bayer(ivec2 p){ int r = 0; for (int i = 0; i < 3; i++) { int x = (p.x >> i) & 1, y = (p.y >> i) & 1; r = r * 4 + (((x ^ y) << 1) | y); } return (float(r) + .5) / 64.; }
float look(sampler2D t, vec2 uv){
  float f = fract(uTurn) * ${FRAMES}.; float a = floor(f), b = mod(a + 1., ${FRAMES}.);
  vec2 ca = vec2(mod(a, 8.), floor(a / 8.)), cb = vec2(mod(b, 8.), floor(b / 8.));
  return mix(textureLod(t, (ca + uv) / 8., 0.).r, textureLod(t, (cb + uv) / 8., 0.).r, f - a);
}
void main(){
  float id = float(gl_VertexID), r1 = h(id + 1.), r2 = h(id + 7.3), r3 = h(id + 3.7);
  vec2 p; float on = 1.; float size = uDot;
  if (uMode == 0) {
    ivec2 c = ivec2(gl_VertexID % ${GRID}, gl_VertexID / ${GRID}); vec2 uv = (vec2(c) + .5) / ${GRID}.;
    float v = r1 < uMorph ? look(uB, uv) : look(uA, uv);
    on = step(bayer(c), v * .98); p = uBox.xy + uv * uBox.zw;
  } else if (uMode == 1) {
    ivec2 c = ivec2(gl_VertexID % ${HW}, gl_VertexID / ${HW}); vec2 uv = (vec2(c) + .5) / vec2(${HW}., ${HH}.);
    on = step(bayer(c), texelFetch(uA, c, 0).r); p = uFace.xy + uv * uFace.zw;
  } else {
    float t = fract(r1 + uTime * (.04 + .03 * r2));
    vec2 a = uFace.xy, b = uFace.zw, m = mix(a, b, .5) + vec2(0., (r3 - .5) * uBox.w * 1.5);
    p = mix(mix(a, m, t), mix(m, b, t), t) + vec2(sin(uTime * .9 + r1 * 40.), cos(uTime * .7 + r2 * 40.)) * 8.;
    on = step(r3 * .5, sin(t * 3.1416));
  }
  float ang = r2 * 6.2832; vec2 dir = vec2(cos(ang), sin(ang));
  float push = uMode == 0 ? uScatter * .32 : uMode == 1 ? uScatter * uScatter * .12 : 0.;
  p += dir * (.15 + r3 * r3) * push * uBox.z;
  float near = 0.; for (int i = 0; i < ${TRAIL}; i++) { vec2 d = p - uTrail[i].xy; near = max(near, uTrail[i].z * exp(-dot(d, d) / (uBox.z * uBox.z * .015))); }
  p += (dir * (.2 + r3) + vec2(sin(uTime * 2. + r1 * 30.), cos(uTime * 1.7 + r3 * 30.)) * .35) * near * uBox.z * .075;
  if (near < .02 && push < .002 && uMode == 0) p = floor(p);
  if (p.x < uText.z && p.y > uText.y && p.y < uText.w) on = 0.; // keep the intro readable
  // dissolve under the nav and where the arm passes behind the cards
  if (r3 > (p.y - uEdge.y) / 70. || r3 < (p.x - uEdge.x) / 70.) on = 0.;
  gl_Position = on > 0. ? vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.) : vec4(2., 2., 2., 1.);
  gl_PointSize = size;
}`
const FS = `#version 300 es
precision mediump float; out vec4 c; void main(){ c = vec4(.973, .961, .933, 1.); }`

type Zones = (host: DOMRect, width: number, dpr: number) => [text: number[], edge: number[]]
type Options = { canvas: HTMLCanvasElement; slot: HTMLElement; spins: string[]; hands?: string[]; zones?: Zones; failed: () => void }

export function startDots({ canvas: el, slot, spins, hands: handSrc = [], zones, failed }: Options) {
  const hero = el.parentElement!
  const gl = el.getContext('webgl2', { antialias: false, alpha: true })
  if (!gl) return null
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches

  const prog = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return null }
  gl.useProgram(prog)
  gl.bindVertexArray(gl.createVertexArray())
  const u = (n: string) => gl.getUniformLocation(prog, n)
  const loc = { res: u('uRes'), box: u('uBox'), face: u('uFace'), text: u('uText'), edge: u('uEdge'), mode: u('uMode'), time: u('uTime'), turn: u('uTurn'), morph: u('uMorph'), scatter: u('uScatter'), dot: u('uDot'), a: u('uA'), b: u('uB'), trail: u('uTrail') }

  let gone = false, raf = 0, visible = true, playing = true
  const load = async (src: string) => {
    const img = new Image(); img.src = src; await img.decode()
    if (gone) return null
    const t = gl.createTexture()
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST)
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)
    return t
  }
  const sheets: (Promise<WebGLTexture | null> | undefined)[] = []
  const sheet = (i: number) => (sheets[i] ??= load(spins[i]))

  let box = [0, 0, 1, 1], text = [0, 0, 0, 0], edge = [0, 0], dpr = 1, reach = WIDE
  const measure = () => {
    const h = hero.getBoundingClientRect(), b = slot.getBoundingClientRect()
    dpr = 2 // also on 1x screens, where the downscale keeps small dots smooth
    const tall = hands.length > 0 && matchMedia('(max-aspect-ratio: 1/1)').matches
    reach = tall ? TALL : WIDE
    // Both hands must span the screen exactly, so here the canvas density follows the layout.
    if (tall && b.width) dpr = Math.max(2, Math.round((b.width * 2) / GRID)) * GRID / b.width
    el.width = Math.round(h.width * dpr); el.height = Math.round(h.height * dpr)
    gl.viewport(0, 0, el.width, el.height)
    // Whole device pixels per dot keep the grid even.
    const s = Math.max(1, Math.round((b.width * dpr) / GRID)) * GRID
    box = [Math.round((b.left - h.left + b.width / 2) * dpr - s / 2), Math.round((b.top - h.top + b.height / 2) * dpr - s / 2), s, s]
    ;[text, edge] = zones?.(h, el.width, dpr) ?? [[0, 0, 0, 0], [el.width * 2, -9999]]
    if (still) draw(0)
    else if (!raf) draw(last) // resizing clears a paused canvas
  }

  let cur: WebGLTexture | null = null, next: WebGLTexture | null = null, hands: WebGLTexture[] = []
  let born = 0, morphAt = 0, turn = 0, last = 0, wanted = 0
  const trail = new Float32Array(TRAIL * 3).fill(-9999)
  for (let i = 0; i < TRAIL; i++) trail[i * 3 + 2] = 0
  let head = 0

  const draw = (ms: number) => {
    if (!cur) return
    const dt = Math.min(50, ms - last); last = ms
    if (!born) born = ms || 1
    turn += dt / 16000
    let morph = 0, scatter = still || !playing ? 0 : Math.pow(1 - Math.min(1, (ms - born) / 1500), 3)
    if (next) {
      const k = still ? 1 : Math.min(1, (ms - morphAt) / 900)
      morph = k * k * (3 - 2 * k); scatter = Math.max(scatter, Math.sin(k * Math.PI) * .75)
      if (k === 1) { cur = next; next = null; morph = 0 }
    }
    for (let i = 0; i < TRAIL; i++) trail[i * 3 + 2] *= Math.exp(-dt / 480)
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(loc.res, el.width, el.height)
    gl.uniform4fv(loc.box, box); gl.uniform4fv(loc.text, text); gl.uniform2fv(loc.edge, edge)
    gl.uniform1f(loc.time, ms / 1000); gl.uniform1f(loc.turn, turn)
    gl.uniform1f(loc.morph, morph); gl.uniform1f(loc.scatter, scatter)
    gl.uniform3fv(loc.trail, trail)
    gl.uniform1i(loc.a, 0); gl.uniform1i(loc.b, 1)
    const cell = box[2] / GRID, pass = (mode: number, tex: WebGLTexture, dot: number, n: number) => {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.uniform1i(loc.mode, mode); gl.uniform1f(loc.dot, dot); gl.drawArrays(gl.POINTS, 0, n)
    }
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, next ?? cur)
    const dot = cell > 2 ? cell - 1 : cell
    // Fingertips sit either side of the object and drift a little, in whole dots.
    const sway = still ? 0 : Math.round(Math.sin(ms / 1900) * 2) * cell
    const tips = reach.map(([x, y], i) => [box[0] + box[2] * x, box[1] + box[3] * y + (i ? -sway : sway)])
    hands.forEach((h, i) => {
      gl.uniform4f(loc.face, tips[i][0] - TIP[i][0] * cell, tips[i][1] - TIP[i][1] * cell, HW * cell, HH * cell)
      pass(1, h, dot, HW * HH)
    })
    if (!still && hands.length) { gl.uniform4f(loc.face, tips[0][0], tips[0][1], tips[1][0], tips[1][1]); pass(2, cur, dot, STREAM) }
    pass(0, cur, dot, GRID * GRID)
  }
  const loop = (ms: number) => { draw(ms); raf = visible && playing ? requestAnimationFrame(loop) : 0 }
  const wake = () => { if (visible && playing && !raf && !still) raf = requestAnimationFrame(loop) }
  const play = (on: boolean) => {
    playing = on
    if (!on && cur) draw(last) // rest whole, not halfway through its entrance
    wake()
  }

  const show = async (i: number) => {
    wanted = i
    const t = await sheet(i).catch(() => null)
    if (!t || !cur || wanted !== i || gone || t === (next ?? cur)) return
    if (next) cur = next
    next = t; morphAt = performance.now()
    if (still) draw(0)
  }

  const move = (e: PointerEvent) => {
    if (still) return
    const r = hero.getBoundingClientRect()
    trail.set([(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr, 1], head * 3)
    head = (head + 1) % TRAIL
  }
  hero.addEventListener('pointermove', move)
  const ro = new ResizeObserver(measure); ro.observe(hero); ro.observe(slot)
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() })
  io.observe(hero)

  Promise.all([sheet(0), ...handSrc.map(load)]).then(([a, ...h]) => {
    if (gone || !a) return
    cur = a; hands = h.filter((t) => t !== null); measure()
    if (wanted) show(wanted)
    spins.forEach((_, i) => sheet(i).catch(() => {}))
  }).catch(failed)

  const stop = () => { gone = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); hero.removeEventListener('pointermove', move) }
  return { show, play, stop }
}
