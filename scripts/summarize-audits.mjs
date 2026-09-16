#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const [label = "final"] = process.argv.slice(2);
const directory = path.resolve(".audit/refine/lighthouse", label);
const report = JSON.parse(await readFile(path.join(directory, "summary.json"), "utf8"));
const median = values => values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
const groups = Map.groupBy(report.results, result => `${result.route}|${result.profile}`);
const rows = Array.from(groups.values()).map(runs => {
  const completed = runs.filter(run => run.scores);
  return {
    route: runs[0].route,
    profile: runs[0].profile,
    completedRuns: completed.length,
    errors: runs.filter(run => run.error).map(run => run.error),
    scores: Object.fromEntries(["performance", "accessibility", "best-practices", "seo"].map(key => [key, median(completed.map(run => run.scores[key]))])),
    lcpMs: median(completed.map(run => run.lcp)),
    tbtMs: median(completed.map(run => run.tbt)),
    cls: median(completed.map(run => run.cls)),
  };
});
await writeFile(path.join(directory, "medians.json"), JSON.stringify(rows, null, 2));
const markdown = [
  `Lighthouse production-server results: ${label}`,
  "",
  `Measured ${report.origin}; median of ${report.repeats} runs per route and profile. Lab measurements do not establish field Core Web Vitals.`,
  "",
  "| Route | Profile | Runs | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |",
  "| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
  ...rows.map(row => `| ${row.route} | ${row.profile} | ${row.completedRuns} | ${row.scores.performance} | ${row.scores.accessibility} | ${row.scores["best-practices"]} | ${row.scores.seo} | ${(row.lcpMs / 1000).toFixed(2)}s | ${Math.round(row.tbtMs)}ms | ${row.cls?.toFixed(3)} |`),
  "",
].join("\n");
await writeFile(path.join(directory, "results.md"), markdown);
console.log(markdown);
