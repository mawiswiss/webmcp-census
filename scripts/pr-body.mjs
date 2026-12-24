import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const quarter = process.argv[2];
const now = JSON.parse(readFileSync("data/summary.json", "utf8"));
const before = JSON.parse(execFileSync("git", ["show", "HEAD:data/summary.json"], { encoding: "utf8", maxBuffer: 20_000_000 }));
const share = (s, key) => `${s.sites[key]} (${((100 * s.sites[key]) / s.sites.total).toFixed(1)}%)`;
const rows = [
  ["Sites", (s) => s.sites.total],
  ["With tools", (s) => share(s, "tools")],
  ["No tools", (s) => share(s, "no_tools")],
  ["Blocked", (s) => share(s, "blocked")],
  ["Error", (s) => share(s, "error")],
  ["Skipped by robots.txt", (s) => share(s, "skipped")],
  ["Tools seen", (s) => s.tools.seen],
  ["Tools called", (s) => s.tools.executed],
  ["Tools that worked on every call", (s) => `${s.tools.passed_pct}%`],
];
const table = `| | Before | This run |
| --- | --- | --- |
${rows.map(([label, f]) => `| ${label} | ${f(before)} | ${f(now)} |`).join("\n")}`;

if (process.argv.includes("--release")) {
  console.log(`The raw records of the ${quarter} WebMCP Census, one file per site, with the Ora scores and the directory snapshot. The method is in METHOD.md.\n\n${table}`);
} else {
  console.log(`The ${quarter} census data. Nothing reaches \`main\` or the releases page until you merge this and publish the draft release.

${table}

A jump in Blocked or Error points at the runners, not at the sites. Check that first.

Still by hand:

- [ ] Opt-outs that arrived since the start: unpack the raw archive in a clean checkout of this branch, add the host to \`data/optout.txt\`, delete its files, aggregate and replace the archive
- [ ] Write \`report/census-${quarter}.md\` and run \`node report/charts.mjs\`
- [ ] Update the figures in README.md, METHOD.md and the skill
- [ ] Publish the draft release with the raw data
- [ ] Publish the blog post`);
}
