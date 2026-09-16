// Continuous material: the lattice never moves; only this low-frequency field evolves.
fn hash(p: vec2f) -> f32 {
  var p3 = fract(vec3f(p.x, p.y, p.x) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  var f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2f(1, 0)), f.x),
    mix(hash(i + vec2f(0, 1)), hash(i + vec2f(1, 1)), f.x), f.y);
}

fn octave(p: vec2f, detail: f32) -> f32 {
  let rotation = mat2x2f(0.8, 0.6, -0.6, 0.8);
  var f = noise(p) * 0.62 + noise(rotation * p * 2.03) * 0.26;
  if (detail > 0.5) { f += noise(p * 4.11 + 7.3) * 0.12; }
  return f;
}

export fn material_field(position: vec2f, time: f32, pointer: vec2f,
  velocity: vec2f, strength: f32, detail: f32) -> vec2f {
  var p = position;
  let delta = p - pointer;
  let influence = exp(-dot(delta, delta) * 3.2) * strength;
  // A directional compression, never a cursor ring or radial ripple.
  p += (delta * 0.17 + velocity * 0.095) * influence;
  let drift = vec2f(sin(time * 0.037), cos(time * 0.023)) * 0.22;
  let warp = vec2f(octave(p * 0.72 + drift, detail),
    octave(p * 0.72 + vec2f(5.2, 1.7) - drift * 0.7, detail));
  p += (warp - 0.45) * 1.8;
  let fold = p.x * 2.55 + sin(p.y * 1.42 + sin(time * 0.019) * 0.3) * 1.45;
  let cross = sin(p.y * 2.1 - p.x * 0.63 + cos(time * 0.031) * 0.32);
  let signal = sin(fold + cross * 0.36) * 0.5 + 0.5;
  let grain = octave(p * 1.6 + vec2f(time * 0.006, 0), detail);
  return vec2f(clamp(signal * 0.84 + grain * 0.16, 0.0, 1.0), fold);
}
