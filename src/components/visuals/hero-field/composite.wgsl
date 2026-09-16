import { material_field } from "./field.wgsl";
import { print_relief } from "./relief.wgsl";
import { bayer, quantize } from "./dither.wgsl";

struct FrameParams {
  time: f32,
  strength: f32,
  pointer: vec2f,
  velocity: vec2f,
}
struct SurfaceParams {
  resolution: vec2f,
  css_size: vec2f,
  detail: f32,
  bayer_size: u32,
}
@group(0) @binding(0) var<uniform> frame: FrameParams;
@group(0) @binding(1) var<uniform> surface: SurfaceParams;

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let aspect = vec2f(surface.css_size.x / surface.css_size.y, 1.0);
  let p = (uv - 0.5) * aspect * 4.5;
  let pointer = (frame.pointer - 0.5) * aspect * 4.5;
  let sample = material_field(p, frame.time, pointer,
    frame.velocity, frame.strength, surface.detail);
  let relief = print_relief(sample.x, surface.resolution, surface.detail);
  // Lattice is independent of resolution tier and time, avoiding dither crawl.
  let threshold = bayer(uv * surface.css_size, surface.bayer_size);
  let band = quantize(relief, threshold);
  var palette = array<vec3f, 6>(
    vec3f(0.1294, 0.1216, 0.1098),
    vec3f(0.2314, 0.2157, 0.1922),
    vec3f(0.4118, 0.3882, 0.3490),
    vec3f(0.6275, 0.5961, 0.5412),
    vec3f(0.8235, 0.7961, 0.7373),
    vec3f(0.9608, 0.9490, 0.9216)
  );
  // One mineral seam carries rust. A much rarer seam reveals ultramarine.
  let seam = sin(sample.y * 0.48 + p.y * 0.3);
  if (seam > 0.94 && band == 2u) {
    palette[2] = vec3f(0.7137, 0.2941, 0.1882);
  }
  if (seam < -0.999 && band == 1u) {
    palette[1] = vec3f(0.2235, 0.3020, 0.6588);
  }
  let edge = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
  let coverage = smoothstep(0.0, 0.075, edge);
  let paper = vec3f(0.9608, 0.9490, 0.9216);
  return vec4f(select(paper, palette[band], threshold < coverage), 1.0);
}
