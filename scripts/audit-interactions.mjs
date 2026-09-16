#!/usr/bin/env node
// Local-only keyboard, dialog and contact-validation checks. Never sends a message.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const [label = "final", origin = "http://127.0.0.1:3000"] = process.argv.slice(2);
assert(["localhost", "127.0.0.1"].includes(new URL(origin).hostname), "Interaction audit is restricted to localhost.");
const directory = path.resolve(".audit/refine", `${label}-interactions`);
await mkdir(directory, {recursive: true});
const binary = path.join(process.env.AUDIT_TOOLS_ROOT || "/tmp/futuresoftware-refine-tools", "node_modules/.bin/agent-browser");
const session = `fs-interactions-${label}`;
const checks = [];
function browser(args, input) {
  const result = spawnSync(binary, ["--session", session, "--json", ...args], {encoding: "utf8", input, timeout: 45000, maxBuffer: 8 * 1024 * 1024});
  if (result.error) throw result.error;
  const value = JSON.parse(result.stdout.trim().split("\n").at(-1) || "{}");
  if (result.status !== 0 || value.success === false) throw new Error(JSON.stringify({args: args.slice(0, 3), value, stderr: result.stderr}));
  return value.data?.result ?? value.data ?? value;
}
const evaluate = source => browser(["eval", "--stdin"], source);
const discover = () => browser(["snapshot", "-i"]);
const wait = expression => browser(["wait", "--fn", expression]);
const screenshot = name => browser(["screenshot", path.join(directory, `${name}.png`)]);
const record = (check, detail) => {checks.push({check, passed: true, detail});console.log(`PASS ${check}`);};
try {
  browser(["--executable-path", process.env.AUDIT_CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "open", origin]);
  wait("document.readyState === 'complete' && document.fonts.status === 'loaded'");
  browser(["set", "viewport", "390", "844", "1"]);
  discover();
  browser(["find", "role", "button", "click", "--name", "Open menu", "--exact"]);
  wait("document.querySelector('#mobile-nav').open && document.body.style.overflow === 'hidden'");
  screenshot("mobile-menu");
  const focusHistory = [];
  for (let index = 0; index < 9; index++) {
    browser(["press", "Tab"]);
    const state = evaluate("({inside: document.querySelector('#mobile-nav').contains(document.activeElement), text: document.activeElement.textContent.trim()})");
    assert(state.inside, "Keyboard focus escaped the open mobile dialog.");
    focusHistory.push(state.text);
  }
  record("Mobile navigation contains keyboard focus", focusHistory);
  discover();
  browser(["focus", "#mobile-nav button[aria-label='Close menu']"]);
  browser(["press", "Shift+Tab"]);
  assert.equal(evaluate("document.activeElement.getAttribute('href')"), "/contact");
  browser(["press", "Tab"]);
  assert.equal(evaluate("document.activeElement.getAttribute('aria-label')"), "Close menu");
  record("Mobile dialog wraps focus in both tab directions");
  browser(["press", "Escape"]);
  wait("!document.querySelector('#mobile-nav').open && document.body.style.overflow !== 'hidden'");
  assert.equal(evaluate("document.activeElement.getAttribute('aria-label')"), "Open menu");
  record("Escape closes dialog, restores trigger focus and body scrolling");
  discover();
  browser(["find", "role", "button", "click", "--name", "Open menu", "--exact"]);
  wait("document.querySelector('#mobile-nav').open");
  discover();
  browser(["click", "#mobile-nav a[href='/services']"]);
  wait("location.pathname === '/services' && !document.querySelector('#mobile-nav').open && document.body.style.overflow !== 'hidden'");
  assert.equal(evaluate("document.querySelector('#mobile-nav a[href=\"/services\"]').getAttribute('aria-current')"), "page");
  record("Mobile navigation changes route, closes dialog and marks current page");
  discover();
  browser(["find", "role", "button", "click", "--name", "Open menu", "--exact"]);
  wait("document.querySelector('#mobile-nav').open");
  browser(["set", "viewport", "1024", "768", "1"]);
  wait("!document.querySelector('#mobile-nav').open && document.body.style.overflow !== 'hidden'");
  record("Crossing desktop breakpoint closes mobile dialog and unlocks scrolling");

  browser(["open", new URL("/contact", origin).href]);
  browser(["set", "viewport", "390", "844", "1"]);
  wait("document.querySelector('#contact-name') !== null && document.querySelector('form button[type=\"submit\"]').matches(':enabled')");
  browser(["scrollintoview", "form button[type='submit']"]);
  discover();
  browser(["click", "form button[type='submit']"]);
  wait("document.querySelectorAll('form [aria-invalid=\"true\"]').length === 3");
  assert.equal(evaluate("document.activeElement.id"), "contact-name");
  screenshot("contact-validation-errors");
  record("Empty contact fields expose three errors and focus the first field");
  discover();
  browser(["fill", "#contact-name", "QA example"]);
  browser(["fill", "#contact-email", "invalid-address"]);
  browser(["fill", "#contact-message", "A local validation check. No message is being sent."]);
  browser(["scrollintoview", "form button[type='submit']"]);
  discover();
  browser(["click", "form button[type='submit']"]);
  wait("document.querySelectorAll('form [aria-invalid=\"true\"]').length === 1");
  assert.equal(evaluate("document.activeElement.id"), "contact-email");
  record("Malformed email remains invalid and receives focus");
  discover();
  browser(["fill", "#contact-email", "qa@example.invalid"]);
  const action = evaluate("document.querySelector('form button[type=\"submit\"]').textContent");
  if (action.includes("Review inquiry")) {
    browser(["scrollintoview", "form button[type='submit']"]);
    discover();
    browser(["click", "form button[type='submit']"]);
    wait("document.querySelector('[role=\"status\"]').textContent.includes('have not been sent')");
    assert.equal(evaluate("document.querySelectorAll('form [aria-invalid=\"true\"]').length"), 0);
    screenshot("contact-review-status");
    record("Valid local inquiry shows truthful unavailable-delivery status and clears errors");
  } else {
    record("Configured email destination detected; populated submission deliberately not activated");
  }
  const inputStyles = evaluate("Array.from(document.querySelectorAll('input,textarea')).map(el => ({id: el.id,fontSize:getComputedStyle(el).fontSize,autocomplete:el.autocomplete}))");
  assert(inputStyles.every(input => parseFloat(input.fontSize) >= 16), "A mobile form field is smaller than 16px.");
  record("Mobile inputs have at least 16px text", inputStyles);
  browser(["open", origin]);
  browser(["set", "viewport", "390", "844", "2"]);
  wait("document.readyState === 'complete' && document.fonts.status === 'loaded'");
  screenshot("home-390x844-dpr2");
  assert.equal(evaluate("devicePixelRatio"), 2);
  assert(evaluate("document.documentElement.scrollWidth <= innerWidth"));
  record("High-DPR mobile viewport remains free of document overflow");
} catch (error) {
  checks.push({check: "Interaction sequence", passed: false, error: String(error)});
  process.exitCode = 1;
  console.error(error);
} finally {
  await writeFile(path.join(directory, "summary.json"), JSON.stringify({origin, label, checks}, null, 2));
  browser(["close"]);
}
