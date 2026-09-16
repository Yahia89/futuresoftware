// Rebuild the committed, cacheable brand files using the image library shipped with Next.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "public/brand");
const review = path.join(root, ".audit/refine/brand");
await mkdir(output, { recursive: true });
await mkdir(review, { recursive: true });

const paper = "#f5f2eb";
const ink = "#211f1c";
const rust = "#b64b30";
const variants = {
  "01-forward-aperture": ["1111110", "1111111", "1100001", "1100011", "1100110", "1101100", "1111000"],
  "02-open-register": ["1111100", "1000000", "1000100", "1001100", "1011100", "1111100", "0000002"],
  "03-offset-signal": ["1110000", "1111000", "1111100", "0011110", "0001111", "0000111", "2000011"],
};
const selected = "01-forward-aperture";

function markPixels(grid, size, x = 0, y = 0) {
  const cell = Math.floor(size / 8);
  const start = Math.floor((size - cell * 7) / 2);
  return grid.flatMap((row, gy) => [...row].flatMap((value, gx) => value === "0" ? [] : [
    `<rect x="${x + start + gx * cell}" y="${y + start + gy * cell}" width="${cell}" height="${cell}" fill="${value === "2" ? rust : ink}"/>`,
  ])).join("");
}

function markSvg(grid, size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${paper}"/>${markPixels(grid, size)}</svg>`;
}

const proofLayers = [];
for (const [row, [name, grid]] of Object.entries(variants).entries()) {
  let x = 30;
  for (const size of [16, 32, 48, 128, 512]) {
    const file = path.join(review, `${name}-${size}.png`);
    await sharp(Buffer.from(markSvg(grid, size))).png().toFile(file);
    proofLayers.push({ input: file, left: x, top: 50 + row * 550 });
    x += size + 25;
  }
}
await sharp({ create: { width: 920, height: 1650, channels: 4, background: "#ffffff" } })
  .composite(proofLayers).png().toFile(path.join(review, "variants.png"));

const grid = variants[selected];
await writeFile(path.join(output, "future-software-mark.svg"), markSvg(grid, 512));
await sharp(Buffer.from(markSvg(grid, 512))).png().toFile(path.join(output, "future-software-mark.png"));
await sharp(Buffer.from(markSvg(grid, 512))).png().toFile(path.join(root, "src/app/icon.png"));
await sharp(Buffer.from(markSvg(grid, 180))).png().toFile(path.join(root, "src/app/apple-icon.png"));

// Each favicon frame is rasterized on its own integer pixel grid, never downsampled.
const iconSizes = [16, 32, 48, 128, 256];
const frames = await Promise.all(iconSizes.map((size) => sharp(Buffer.from(markSvg(grid, size))).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * frames.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(frames.length, 4);
let offset = header.length;
frames.forEach((frame, index) => {
  const entry = 6 + 16 * index;
  const dimension = iconSizes[index] === 256 ? 0 : iconSizes[index];
  header.writeUInt8(dimension, entry);
  header.writeUInt8(dimension, entry + 1);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(frame.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += frame.length;
});
await writeFile(path.join(root, "src/app/favicon.ico"), Buffer.concat([header, ...frames]));

const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function material(caseStudy) {
  const points = [];
  for (let y = 0; y < 630; y += 4) {
    for (let x = 700; x < 1200; x += 4) {
      const u = (x - 970) / 370;
      const v = (y - 325) / 340;
      const ridge = Math.sin(7.2 * u + 3.4 * v + Math.sin(v * 4.1) * 1.2 + Math.cos(u * 3.7) * 0.9);
      const signal = (ridge + 1) * 0.5;
      const edge = Math.max(0, Math.min(1, (x - 715) / 165));
      const threshold = (bayer[((y / 4) % 4) * 4 + ((x / 4) % 4)] + 0.5) / 16;
      if (signal * edge < threshold * 0.8) continue;
      const color = signal > 0.87 ? ink : signal > 0.67 ? "#625c52" : signal > 0.52 ? (caseStudy ? "#394da8" : rust) : "#b4ad9f";
      points.push(`<rect x="${x}" y="${y}" width="3" height="3" fill="${color}"/>`);
    }
  }
  return points.join("");
}

function socialSvg(caseStudy) {
  const lineOne = caseStudy ? "A connected" : "Software for";
  const lineTwo = caseStudy ? "operation." : "the real world.";
  const label = caseStudy ? "FUTURE TRANSPORTATION / CASE STUDY" : "CUSTOM SOFTWARE / WEB / MOBILE";
  const detail = caseStudy ? "Dispatch. Drivers. Daily operations." : "Built around the systems people depend on.";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${paper}"/>
    ${material(caseStudy)}
    ${markPixels(grid, 48, 58, 54)}
    <g font-family="Arial, Helvetica, sans-serif" fill="${ink}">
      <text x="126" y="91" font-size="34" letter-spacing="-1.1">Future Software</text>
      <text x="60" y="277" font-size="78" font-weight="500" letter-spacing="-3.4">${lineOne}</text>
      <text x="60" y="363" font-size="78" font-weight="500" letter-spacing="-3.4">${lineTwo}</text>
      <text x="63" y="422" font-size="25" fill="#625c52">${detail}</text>
      <path d="M64 503 H674" stroke="#b4ad9f"/>
      <rect x="64" y="542" width="7" height="7" fill="${caseStudy ? "#394da8" : rust}"/>
      <text x="86" y="553" font-size="18" letter-spacing="1.3" font-family="monospace">${label}</text>
    </g>
  </svg>`;
}

for (const caseStudy of [false, true]) {
  const name = caseStudy ? "future-transportation-social" : "future-software-social";
  await sharp(Buffer.from(socialSvg(caseStudy))).png({ compressionLevel: 9 }).toFile(path.join(output, `${name}.png`));
}
await writeFile(path.join(review, "selection.md"), `# Favicon review\n\nSelected ${selected}: the 7 by 7 aperture preserves a recognizable diagonal opening at 16px. Variant 02 reads too much like a letter; variant 03 loses its enclosure and becomes a generic slash. All variants were rendered at 16, 32, 48, 128, and 512px and visually inspected. The ICO includes individually rasterized 16, 32, 48, 128, and 256px frames.\n`);
console.log(`Brand files generated. Review sheet: ${path.join(review, "variants.png")}`);
