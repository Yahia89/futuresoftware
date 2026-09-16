#!/usr/bin/env node
// Run against `next build && next start`, never `next dev`.
// node scripts/audit-lighthouse.mjs baseline http://127.0.0.1:3000 1
import { spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
const [label = "local", origin = "http://127.0.0.1:3000", repeatArg = "3"] = process.argv.slice(2);
const root = process.env.AUDIT_TOOLS_ROOT || "/tmp/futuresoftware-refine-tools";
const binary = path.join(root, "node_modules/.bin/lighthouse");
const directory = path.resolve(".audit/refine/lighthouse", label);
await mkdir(directory, {recursive: true});
const routes = ["/", "/services", "/work", "/work/future-transportation", "/capabilities", "/about", "/contact"];
const results = [];
for (const route of routes) {
  for (const profile of ["mobile", "desktop"]) {
    for (let run = 1; run <= Number(repeatArg); run++) {
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "--");
      const prefix = path.join(directory, `${slug}-${profile}-${run}`);
      const args = [new URL(route, origin).href, "--quiet", "--chrome-flags=--headless", "--only-categories=performance,accessibility,best-practices,seo", "--output=json", "--output=html", `--output-path=${prefix}`, "--no-enable-error-reporting"];
      if (profile === "desktop") args.push("--preset=desktop");
      const processResult = spawnSync(binary, args, {encoding: "utf8", timeout: 180000, maxBuffer: 8 * 1024 * 1024, env: {...process.env, CHROME_PATH: process.env.AUDIT_CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}});
      if (processResult.status !== 0) {
        results.push({route, profile, run, error: processResult.stderr || String(processResult.error)});
        console.log(`${label}: ${route} ${profile} ${run} FAILED`);
      } else {
        const report = JSON.parse(await readFile(`${prefix}.report.json`, "utf8"));
        const failedAudits = Object.values(report.audits).filter(audit => audit.score !== null && audit.score < 1).map(audit => ({id: audit.id, title: audit.title, score: audit.score, displayValue: audit.displayValue, explanation: audit.explanation}));
        const scores = Object.fromEntries(Object.entries(report.categories).map(([key, value]) => [key, Math.round(value.score * 100)]));
        results.push({route, profile, run, scores, lcp: report.audits["largest-contentful-paint"].numericValue, cls: report.audits["cumulative-layout-shift"].numericValue, tbt: report.audits["total-blocking-time"].numericValue, failedAudits});
        console.log(`${label}: ${route} ${profile} ${run} ${JSON.stringify(scores)}`);
      }
      await writeFile(path.join(directory, "summary.json"), JSON.stringify({origin, label, repeats: Number(repeatArg), results}, null, 2));
    }
  }
}
if (results.some(result => result.error)) process.exitCode = 1;
