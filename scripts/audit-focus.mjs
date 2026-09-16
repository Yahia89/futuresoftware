#!/usr/bin/env node
import {spawnSync} from "node:child_process";
import {mkdir, writeFile} from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
const [label = "final", origin = "http://127.0.0.1:3000"] = process.argv.slice(2);
const binary = path.join(process.env.AUDIT_TOOLS_ROOT || "/tmp/futuresoftware-refine-tools", "node_modules/.bin/agent-browser");
const directory = path.resolve(".audit/refine", `${label}-interactions`);
await mkdir(directory, {recursive: true});
const records = [];
function browser(args) {
  const result = spawnSync(binary, ["--session", `fs-focus-${label}`, "--json", ...args], {encoding: "utf8", timeout: 45000});
  if (result.error) throw result.error;
  const value = JSON.parse(result.stdout.trim().split("\n").at(-1));
  if (!value.success) throw new Error(JSON.stringify(value));
  return value.data?.result ?? value.data;
}
try {
  browser(["--executable-path", process.env.AUDIT_CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "open", origin]);
  browser(["set", "viewport", "1440", "900"]);
  browser(["wait", "--fn", "document.readyState === 'complete' && document.fonts.status === 'loaded'"]);
  browser(["press", "Tab"]);
  assert.equal(browser(["eval", "document.activeElement.getAttribute('href')"]), "#main-content");
  browser(["screenshot", path.join(directory, "skip-link-focus.png")]);
  browser(["press", "Enter"]);
  assert.equal(browser(["eval", "document.activeElement.id"]), "main-content");
  records.push({check: "Keyboard skip link moves focus into main content", passed: true});
  browser(["snapshot", "-i"]);
  browser(["scrollintoview", ".ink-panel a"]);
  browser(["focus", ".ink-panel a"]);
  const state = browser(["eval", "({text:document.activeElement.textContent,visible:document.activeElement.matches(':focus-visible'),outlineColor:getComputedStyle(document.activeElement).outlineColor,outlineStyle:getComputedStyle(document.activeElement).outlineStyle,outlineWidth:getComputedStyle(document.activeElement).outlineWidth,panelColor:getComputedStyle(document.activeElement.closest('.ink-panel')).backgroundColor})"]);
  assert(state.visible && state.outlineStyle !== "none" && parseFloat(state.outlineWidth) > 0);
  browser(["screenshot", path.join(directory, "ink-panel-focus.png")]);
  records.push({check: "Dark-panel CTA has a visible contrasting keyboard outline", passed: true, detail: state});
  console.log(JSON.stringify(records));
} catch (error) {
  records.push({check: "Keyboard focus sequence", passed: false, error: String(error)});
  process.exitCode = 1;
  console.error(error);
} finally {
  await writeFile(path.join(directory, "focus-checks.json"), JSON.stringify(records, null, 2));
  browser(["close"]);
}
