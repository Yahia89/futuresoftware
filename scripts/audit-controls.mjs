#!/usr/bin/env node
import {spawnSync} from "node:child_process";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
const [label = "final", origin = "http://127.0.0.1:3000"] = process.argv.slice(2);
const toolsRoot = process.env.AUDIT_TOOLS_ROOT || "/tmp/futuresoftware-refine-tools";
const binary = path.join(toolsRoot, "node_modules/.bin/agent-browser");
const axeSource = await readFile(path.join(toolsRoot, "node_modules/axe-core/axe.min.js"), "utf8");
const directory = path.resolve(".audit/refine", `${label}-interactions`);
await mkdir(directory, {recursive: true});
const records = [];
function browser(args, input) {
  const result = spawnSync(binary, ["--session", `fs-controls-${label}`, "--json", ...args], {encoding: "utf8", timeout: 45000, input, maxBuffer: 12 * 1024 * 1024});
  if (result.error) throw result.error;
  const value = JSON.parse(result.stdout.trim().split("\n").at(-1));
  if (!value.success) throw new Error(JSON.stringify(value));
  return value.data?.result ?? value.data;
}
const evaluate = source => browser(["eval", "--stdin"], source);
try {
  browser(["--executable-path", process.env.AUDIT_CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "open", origin]);
  browser(["set", "viewport", "390", "844"]);
  browser(["snapshot", "-i"]);
  browser(["click", "button[aria-controls='mobile-nav']"]);
  browser(["wait", "--fn", "document.querySelector('#mobile-nav').open"]);
  evaluate(`${axeSource}; 'axe-loaded'`);
  const menuAxe = evaluate("axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']},rules:{'label-content-name-mismatch':{enabled:true}}}).then(r=>({violations:r.violations}))");
  await writeFile(path.join(directory, "mobile-menu-axe.json"), JSON.stringify(menuAxe, null, 2));
  records.push({check: "Open mobile menu passes axe including visible-label matching", passed: menuAxe.violations.length === 0, violations: menuAxe.violations});
  console.log(`Open-menu axe: ${menuAxe.violations.length} violations`);
  browser(["press", "Escape"]);
  browser(["open", new URL("/work/future-transportation", origin).href]);
  const names = ["Operations web", "Dispatch", "Driver mobile", "Shared backend"];
  for (const [width, height] of [[390, 844], [1440, 900]]) {
    browser(["set", "viewport", String(width), String(height)]);
    for (let index = 0; index < names.length; index++) {
      const selector = `[aria-label='System layers'] button:nth-child(${index + 1})`;
      browser(["scrollintoview", selector]);
      browser(["snapshot", "-i"]);
      browser(["click", selector]);
      browser(["wait", "--fn", `document.querySelector('#system-layer-detail h3').textContent === ${JSON.stringify(names[index])}`]);
      assert.equal(evaluate("document.querySelectorAll('[aria-label=\"System layers\"] button[aria-pressed=\"true\"]').length"), 1);
      const selected = evaluate("({heading:document.querySelector('#system-layer-detail h3').textContent,description:document.querySelector('#system-layer-detail p').textContent,live:document.querySelector('#system-layer-detail').getAttribute('aria-live')})");
      assert.equal(selected.live, "polite");
      assert(selected.description.length > 30);
      browser(["screenshot", path.join(directory, `system-layer-${index + 1}-${width}.png`)]);
      records.push({check: `System layer ${names[index]} updates selection and live description at ${width}px`, passed: true, detail: selected});
    }
  }
  console.log("System layers: all 8 selections passed");
  if (records.some(record => !record.passed)) process.exitCode = 1;
} catch (error) {
  records.push({check: "Interactive controls sequence", passed: false, error: String(error)});
  process.exitCode = 1;
  console.error(error);
} finally {
  await writeFile(path.join(directory, "controls-checks.json"), JSON.stringify(records, null, 2));
  browser(["close"]);
}
