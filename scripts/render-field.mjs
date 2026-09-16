import { mkdir, writeFile } from "node:fs/promises";
import { resolveShader } from "@vgpu/wgsl/runtime";
import { effect, init, target } from "vgpu/node";
import sharp from "sharp";

// Deterministic material proof and the actual no-WebGPU/reduced-motion poster.
const shader = await resolveShader({ entry: "src/components/visuals/hero-field/composite.wgsl" });
const gpu = await init();
const errors = [];
gpu.onError((error) => errors.push(String(error)));
await mkdir(".audit/refine/shader", { recursive: true });
await mkdir("public/visuals", { recursive: true });
const report = [];
try {
  for (const bayerSize of [4, 8]) {
    const width = 720;
    const height = 800;
    const output = target(gpu, { size: [width, height] });
    const material = effect(gpu, shader.wgsl, { set: {
      frame: { time: 14.8, strength: 0, pointer: [0.5, 0.5], velocity: [0, 0] },
      surface: { resolution: [width, height], css_size: [width, height], detail: 1, bayer_size: bayerSize },
    } });
    await material.compile(output);
    material.draw(output);
    const pixels = await output.color.read({ mipLevel: 0, region: "all" });
    const raster = sharp(pixels, { raw: { width, height, channels: 4 } });
    await raster.png().toFile(`.audit/refine/shader/bayer-${bayerSize}.png`);
    if (bayerSize === 8) await raster.webp({ lossless: true }).toFile("public/visuals/printed-signal.webp");
    const colors = new Set();
    for (let i = 0; i < pixels.length; i += 4) colors.add(`${pixels[i]},${pixels[i + 1]},${pixels[i + 2]}`);
    material.draw(output);
    const again = await output.color.read({ mipLevel: 0, region: "all" });
    const deterministic = pixels.every((v, i) => v === again[i]);
    if (!deterministic || colors.size < 6) throw new Error("Material failed deterministic palette validation");
    report.push({ bayerSize, width, height, colors: [...colors], deterministic });
  }
  await gpu.settled();
  if (errors.length) throw new Error(errors.join("\n"));
  await writeFile(".audit/refine/shader/pixels.json", JSON.stringify({ report, errors }, null, 2));
  console.log(JSON.stringify({ report, errors }));
} finally {
  gpu.dispose();
}
