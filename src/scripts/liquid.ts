// The logo as liquid chrome. Lengths are in logo widths from its center, y down, measured on the official logo.
const RING = 0.427, TUBE = 0.068, GAP = 0.576, BEAD = 0.1173
/** Where each drop starts (angle, distance), how big it is, and when it reaches the middle. */
const DROPS = [[-2.2, 0.62, 0.105, 380], [0.5, 0.7, 0.095, 450], [2.5, 0.78, 0.085, 520], [-0.9, 0.84, 0.075, 585], [1.6, 0.92, 0.062, 640], [3.6, 0.98, 0.05, 690]]

const FRAGMENT = `precision highp float;
uniform float px; uniform vec2 mid; uniform vec3 drops[6]; uniform vec4 ring; uniform vec2 core; uniform vec2 bead; uniform float goo;
// A shape is a vec4: which way its outline lies (xy), how far (z, negative inside) and how round it is (w).
vec4 join(vec4 a, vec4 b, float k) { float h = clamp(.5 + .5 * (b.z - a.z) / k, 0., 1.); return mix(b, a, h) - vec4(0., 0., k * h * (1. - h), 0.); }
/* What has no size yet is out of reach, or it would swell its neighbors. */
float none(float r) { return r < .001 ? 9. : 0.; }
vec4 from(vec2 v, float r) { float l = max(length(v), 1e-5); return vec4(v / l, l - r + none(r), max(r, .01)); }
vec4 play(vec2 p) {
  float up = p.y < 0. ? -1. : 1.; p.y *= up;
  vec2 a = vec2(-.1316, .1816), e = vec2(.3189, -.1816), v = p - a, q = v - e * clamp(dot(v, e) / dot(e, e), 0., 1.), side = vec2(v.x, max(v.y, 0.));
  if (dot(side, side) < dot(q, q)) q = side;
  float l = max(length(q), 1e-5), s = e.x * v.y - e.y * v.x < 0. && v.x > 0. ? -1. : 1.;
  return vec4(q / l * s * vec2(1., up), l * s - .062, .062);
}
vec4 gap(vec2 p) {
  p = vec2(p.x + p.y, p.y - p.x) * .70711;
  float up = p.y < 0. ? -1. : 1., l = max(length(p), 1e-5); p.y *= up;
  vec2 e = vec2(cos(ring.y), sin(ring.y));
  vec4 d = e.y * p.x > e.x * p.y ? from(p - e * ring.x, ring.z) : vec4(p / l * sign(l - ring.x), abs(l - ring.x) - ring.z, max(ring.z, .01));
  d.y *= up;
  return vec4(vec2(d.x - d.y, d.x + d.y) * .70711, d.z + none(ring.z), d.w);
}
void main() {
  vec2 p = (gl_FragCoord.xy - mid) * vec2(px, -px);
  vec4 s = mix(from(p, core.x), play(p), core.y);
  for (int i = 0; i < 6; i++) s = join(s, from(p - drops[i].xy, drops[i].z), ring.w);
  s = join(s, join(gap(p), from(p - bead.x, bead.y), goo), ring.w);
  float d = s.z;
  if (d > px) discard;
  // The slope of a round body: flat on top, steep at the outline.
  float m = clamp(1. + d / s.w, 0., 1.), y = dot(s.xy, vec2(-.55, -.835)) * m;
  vec3 c = mix(vec3(.25, .27, .3), vec3(.34, .37, .41), smoothstep(-1., -.6, y));
  c = mix(c, vec3(.71, .75, .79), smoothstep(-.3, .2, y + .28 * (1. - m * m)));
  c = mix(c, vec3(.96, .97, .98), smoothstep(.25, .66, y));
  c = mix(c, vec3(.42, .45, .49), smoothstep(.84, 1., y));
  // A thin light that follows the outline on the dark side, as on the logo.
  c = mix(c, vec3(.96, .98, 1.), .9 * smoothstep(.09, .0, abs(m - .8)) * smoothstep(-.3, -.62, y));
  // The bead and the play button are pearl.
  vec3 pearl = mix(vec3(.89, .935, .955), vec3(.97, .98, .985), smoothstep(-.3, .6, y)); pearl = mix(pearl, vec3(.4, .44, .46), .8 * smoothstep(.62, 1., -y));
  float isPlay = core.y * smoothstep(.05, .0, play(p).z), isBead = smoothstep(.06, .11, bead.y) * smoothstep(.03, .0, length(p - bead.x) - bead.y);
  c = mix(c, pearl, max(isPlay, isBead));
  gl_FragColor = vec4(c, 1.) * clamp(.5 - d / px, 0., 1.);
}`

const part = (t: number, from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)))
const smooth = (p: number) => p * p * (3 - 2 * p)
/** Goes a little too far, then settles. */
const spring = (p: number) => 1 - Math.exp(-6.5 * p) * Math.cos(5.2 * p) * (1 - p)

/** Prepares the canvas and returns what draws a moment of it, in ms. Undefined without a graphics card. */
export function liquid(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true, antialias: false })
  if (!gl) return
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }'], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  const at = (name: string) => gl.getUniformLocation(program, name)
  const [drops, ring, core, bead, goo] = ['drops', 'ring', 'core', 'bead', 'goo'].map(at)
  const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2))
  canvas.width = canvas.height = size
  gl.viewport(0, 0, size, size)
  gl.uniform1f(at('px'), 2.4 / size); gl.uniform2f(at('mid'), size / 2, size / 2)

  return (t: number) => {
    const open = spring(part(t, 700, 1290)), melt = smooth(part(t, 700, 900))
    let mass = 0
    const list = DROPS.flatMap(([a, far, r, hit], i) => {
      // Each one speeds up as it falls in, then keeps moving under the surface and makes it wobble.
      const p = part(t, hit - 430, hit), left = 1 - p ** 2.4, turn = a + (1 - left) * 1.5 + t / 420
      mass += r * r * smooth(part(t, hit - 30, hit + 130))
      const out = 0.085 + left * (far - 0.085) + open * 0.1
      return [Math.cos(turn) * out, Math.sin(turn) * out, r * smooth(part(t, hit - 430 - i * 8, hit - 210)) * (1 - melt)]
    })
    gl.uniform3fv(drops, list)
    gl.uniform4f(ring, RING * open, GAP * spring(part(t, 930, 1300)), TUBE * smooth(part(t, 690, 900)), 0.13 * (1 - smooth(part(t, 900, 1200))) + 0.0001)
    gl.uniform2f(core, Math.sqrt(mass), smooth(part(t, 760, 1200)))
    gl.uniform2f(bead, 0.3014 * open, BEAD * smooth(part(t, 860, 1240)))
    gl.uniform1f(goo, 0.16 * (1 - smooth(part(t, 960, 1290))) + 0.0001)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
