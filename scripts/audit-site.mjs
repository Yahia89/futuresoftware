#!/usr/bin/env node
// Reproducible browser evidence. Install audit-only tools outside the app:
// npm install --prefix /tmp/futuresoftware-refine-tools agent-browser lighthouse axe-core
// node scripts/audit-site.mjs baseline-local http://127.0.0.1:3000
import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const [label = "local", origin = "http://127.0.0.1:3000"] = process.argv.slice(2);
const toolsRoot = process.env.AUDIT_TOOLS_ROOT || "/tmp/futuresoftware-refine-tools";
const binary = path.join(toolsRoot, "node_modules/.bin/agent-browser");
const session = `fs-refine-${label}`;
const directory = path.resolve(".audit/refine", label);
const routes = process.env.AUDIT_ROUTES?.split(",") || ["/", "/services", "/work", "/work/future-transportation", "/capabilities", "/about", "/contact", "/privacy", "/accessibility"];
const viewports = process.env.AUDIT_VIEWPORTS ? JSON.parse(process.env.AUDIT_VIEWPORTS) : [[1440, 900], [1280, 800], [1024, 768], [768, 1024], [430, 932], [390, 844], [360, 800]];
const axeSource = await readFile(path.join(toolsRoot, "node_modules/axe-core/axe.min.js"), "utf8");
await mkdir(directory, { recursive: true });
const previousSummary = process.env.AUDIT_ROUTES
  ? await readFile(path.join(directory, "summary.json"), "utf8").then(JSON.parse).catch(() => null)
  : null;

function browser(args, input) {
  const result = spawnSync(binary, ["--session", session, "--json", ...args], { encoding: "utf8", input, maxBuffer: 24 * 1024 * 1024, timeout: 90000 });
  if (result.error) throw result.error;
  const lines = result.stdout.trim().split("\n");
  const value = JSON.parse(lines.at(-1) || "{}");
  if (result.status !== 0 || value.success === false) throw new Error(JSON.stringify({ args: args.slice(0, 2), result: value, stderr: result.stderr }));
  return value.data?.result ?? value.data ?? value;
}
const evaluate = (source) => browser(["eval", "--stdin"], source);
const records = [];
const failures = [];
try {
  browser(["--executable-path", process.env.AUDIT_CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "open", origin]);
  for (const route of routes) {
    const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "--");
    const routeDir = path.join(directory, slug);
    await mkdir(routeDir, { recursive: true });
    const response = await fetch(new URL(route, origin));
    const rawHtml = await response.text();
    await writeFile(path.join(routeDir, "server.html"), rawHtml);
    browser(["console", "--clear"]);
    browser(["errors", "--clear"]);
    browser(["open", new URL(route, origin).href]);
    browser(["wait", "--fn", "document.readyState === 'complete' && document.fonts.status === 'loaded'"]);
    for (const [width, height] of viewports) {
      try {
        browser(["set", "viewport", String(width), String(height), "1"]);
        const state = evaluate(`(async () => {
          await document.fonts.ready;
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          return {
            url: location.href, title: document.title, viewport: {width: innerWidth, height: innerHeight, dpr: devicePixelRatio},
            htmlLang: document.documentElement.lang,
            metas: Array.from(document.querySelectorAll('head meta')).map(el => ({name: el.name || el.getAttribute('property'), content: el.content})),
            headLinks: Array.from(document.querySelectorAll('head link')).map(el => ({rel: el.rel, href: el.href, type: el.type, sizes: el.sizes.value})),
            jsonLd: Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(el => el.textContent),
            headings: Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map(el => ({tag: el.tagName, text: el.textContent.trim()})),
            typography: Array.from(document.querySelectorAll('h1,h2,h3,label,input,textarea,button')).filter(el => el.getBoundingClientRect().width > 0).map(el => ({tag: el.tagName, text: el.textContent.trim().slice(0,120), fontSize: getComputedStyle(el).fontSize, lineHeight: getComputedStyle(el).lineHeight})),
            text: document.body.innerText,
            links: Array.from(document.querySelectorAll('a[href]')).map(el => ({text: el.textContent.trim(), href: el.href})),
            images: Array.from(document.images).map(el => ({src: el.currentSrc, alt: el.alt, loaded: el.complete && el.naturalWidth > 0})),
            scripts: Array.from(document.scripts).map(el => el.src).filter(Boolean),
            scrollWidth: document.documentElement.scrollWidth,
            overflow: Array.from(document.querySelectorAll('body *')).filter(el => { const rect = el.getBoundingClientRect(); return rect.width > 0 && (rect.right > innerWidth + 1 || rect.left < -1) && getComputedStyle(el).visibility !== 'hidden'; }).slice(0, 20).map(el => ({tag: el.tagName, class: el.className, text: el.textContent.slice(0, 90), rect: el.getBoundingClientRect().toJSON()}))
          };
        })()`);
        browser(["screenshot", path.join(routeDir, `${width}x${height}.png`)]);
        if (width === 1440 || width === 390) browser(["screenshot", "--full", path.join(routeDir, `${width}x${height}-full.png`)]);
        evaluate(`${axeSource}; 'axe-loaded'`);
        const axe = evaluate(`axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']}, rules: {'label-content-name-mismatch': {enabled: true}}}).then(result => ({violations: result.violations, incomplete: result.incomplete, passes: result.passes.map(item => item.id), testEngine: result.testEngine}))`);
        const record = { route, capturedAt: new Date().toISOString(), status: response.status, ...state, axe, console: browser(["console"]), errors: browser(["errors"]) };
        await writeFile(path.join(routeDir, `${width}x${height}.json`), JSON.stringify(record, null, 2));
        records.push({route, width, height, status: response.status, scrollWidth: state.scrollWidth, violationIds: axe.violations.map(item => item.id), violationNodes: axe.violations.reduce((total, item) => total + item.nodes.length, 0)});
      } catch (error) {
        failures.push({route, width, height, error: String(error)});
      }
    }
    console.log(`${label}: ${route} captured; ${failures.length} failures`);
  }
  const files = {};
  for (const file of ["/robots.txt", "/sitemap.xml", "/favicon.ico", "/llms.txt"]) {
    const response = await fetch(new URL(file, origin));
    const bytes = Buffer.from(await response.arrayBuffer());
    files[file] = {status: response.status, contentType: response.headers.get("content-type"), bytes: bytes.length};
    await writeFile(path.join(directory, file.slice(1)), bytes);
  }
  const retainedRecords = previousSummary?.records.filter(record => !routes.includes(record.route)) || [];
  await writeFile(path.join(directory, "summary.json"), JSON.stringify({label, origin, capturedAt: new Date().toISOString(), records: [...retainedRecords, ...records], failures, files}, null, 2));
} finally {
  browser(["close"]);
}
if (failures.length) process.exitCode = 1;
