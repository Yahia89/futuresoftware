export fn print_relief(value: f32, pixels: vec2f, detail: f32) -> f32 {
  // Hardware derivatives replace five complete field evaluations per fragment.
  let gradient = vec2f(dpdx(value), dpdy(value)) * pixels * 0.25;
  let normal = normalize(vec3f(-gradient, 1.0));
  let light = dot(normal, normalize(vec3f(-0.5, -0.65, 0.8))) * 0.5 + 0.5;
  let ridge = pow(value, 1.45);
  return clamp(ridge * 0.77 + light * mix(0.12, 0.23, detail), 0.0, 1.0);
}
