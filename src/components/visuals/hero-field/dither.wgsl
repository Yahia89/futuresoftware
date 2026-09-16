// True ordered Bayer thresholds, locked to CSS pixels. No random per-frame noise.
fn bayer2(p: vec2u) -> u32 {
  return ((p.x ^ p.y) & 1u) * 2u + (p.y & 1u);
}

export fn bayer(pixel: vec2f, size: u32) -> f32 {
  let p = vec2u(floor(pixel));
  let b4 = 4u * bayer2(p) + bayer2(p >> vec2u(1u));
  if (size == 4u) { return (f32(b4) + 0.5) / 16.0; }
  let b8 = 4u * b4 + bayer2(p >> vec2u(2u));
  return (f32(b8) + 0.5) / 64.0;
}

export fn quantize(value: f32, threshold: f32) -> u32 {
  let scaled = clamp(value, 0.0, 1.0) * 5.0;
  return u32(min(5.0, floor(scaled) + step(threshold, fract(scaled))));
}
