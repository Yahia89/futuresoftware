#!/usr/bin/env node
// JavaScript-disabled and pre-hydration Date emulation require a fresh browser
// context; agent-browser currently exposes neither configuration directly.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const require = createRequire(import.meta.url);
const toolsRoot = process.env.AUDIT_TOOLS_ROOT || "/tmp/futuresoftware-refine-tools";
const {default: puppeteer} = await import(require.resolve("puppeteer-core", {paths: [toolsRoot]}));
const [label = "final", origin = "http://127.0.0.1:3000"] = process.argv.slice(2);
assert(["localhost", "127.0.0.1"].includes(new URL(origin).hostname), "Enhancement audit is restricted to localhost.");
const directory = path.resolve(".audit/refine", `${label}-enhancement`);
await mkdir(directory, {recursive: true});
const browser = await puppeteer.launch({executablePath: process.env.AUDIT_CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true});
const checks = [];
const record = (check, detail) => {checks.push({check, passed: true, detail});console.log(`PASS ${check}`);};
try {
  const noJsPage = await browser.newPage();
  await noJsPage.setViewport({width: 390, height: 844, deviceScaleFactor: 1});
  await noJsPage.setJavaScriptEnabled(false);
  await noJsPage.goto(origin, {waitUntil: "networkidle0"});
  const home = await noJsPage.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent,
    h1Count: document.querySelectorAll("h1").length,
    noJsNavVisible: Boolean(document.querySelector(".no-js-nav")?.getBoundingClientRect().height),
    navLinks: Array.from(document.querySelectorAll(".no-js-nav a")).map(link => link.getAttribute("href")),
    overflow: document.documentElement.scrollWidth > innerWidth,
  }));
  assert.equal(home.h1Count, 1);
  assert(home.h1.includes("Software for the systems"));
  assert(home.noJsNavVisible && home.navLinks.length >= 5);
  assert.equal(home.overflow, false);
  await noJsPage.screenshot({path: path.join(directory, "home-no-javascript.png"), fullPage: true});
  record("No-JavaScript home preserves server content, mobile links and layout", home);
  await noJsPage.goto(new URL("/contact", origin).href, {waitUntil: "networkidle0"});
  const formState = await noJsPage.evaluate(() => ({
    inputs: Array.from(document.querySelectorAll("form input,form textarea,form button")).map(input => ({tag: input.tagName, disabled: input.matches(":disabled")})),
    noscriptText: Array.from(document.querySelectorAll("noscript")).map(node => node.textContent).join(" "),
  }));
  assert(formState.inputs.length > 0 && formState.inputs.every(input => input.disabled), "The contact form must stay disabled without hydration.");
  assert(/JavaScript/i.test(formState.noscriptText), "No-JavaScript contact guidance is missing.");
  const originalUrl = noJsPage.url();
  await noJsPage.click("form button[type='submit']");
  assert.equal(noJsPage.url(), originalUrl);
  await noJsPage.screenshot({path: path.join(directory, "contact-no-javascript.png"), fullPage: true});
  record("No-JavaScript contact form cannot serialize inquiry fields into a GET URL", formState);
  await noJsPage.close();

  const datePage = await browser.newPage();
  const errors = [];
  datePage.on("pageerror", error => errors.push(error.message));
  datePage.on("console", message => {if (message.type() === "error") errors.push(message.text());});
  await datePage.evaluateOnNewDocument(() => {
    const OriginalDate = Date;
    const timestamp = OriginalDate.UTC(2027, 0, 2, 12);
    globalThis.Date = new Proxy(OriginalDate, {
      construct(target, args, newTarget) {return Reflect.construct(target, args.length ? args : [timestamp], newTarget);},
      apply() {return new OriginalDate(timestamp).toString();},
      get(target, key, receiver) {return key === "now" ? () => timestamp : Reflect.get(target, key, receiver);},
    });
  });
  await datePage.goto(new URL("/services", origin).href, {waitUntil: "networkidle0"});
  await datePage.waitForFunction(() => /©\s*2027/.test(document.querySelector("footer")?.innerText || ""));
  const footer = await datePage.$eval("footer", node => node.innerText);
  assert.equal(errors.length, 0, `Year rollover emitted browser errors: ${errors.join("; ")}`);
  record("A 2026 static build displays copyright 2027 after hydration without errors", {footer, errors});
  await datePage.close();
} catch (error) {
  checks.push({check: "Progressive-enhancement sequence", passed: false, error: String(error)});
  process.exitCode = 1;
  console.error(error);
} finally {
  await writeFile(path.join(directory, "summary.json"), JSON.stringify({origin, label, checks}, null, 2));
  await browser.close();
}
