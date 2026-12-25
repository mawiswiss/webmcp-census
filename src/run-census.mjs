import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { processTree } from "./lib/memory.mjs";
import { errorFor, needsRetry, pendingHosts } from "./lib/pending.mjs";

const CONCURRENCY = Number(process.env.CENSUS_CONCURRENCY ?? 4);
const TIMEOUT_MS = Number(process.env.CENSUS_TIMEOUT_MS ?? 420_000);
const MEMORY_MB = Number(process.env.CENSUS_MEMORY_MB ?? 4096);
const retryErrors = process.argv.includes("--retry-errors");

const directory = JSON.parse(readFileSync("data/directory.json", "utf8"));
mkdirSync("data/raw", { recursive: true });
const optout = existsSync("data/optout.txt") ? readFileSync("data/optout.txt", "utf8").split("\n") : [];
const done = new Set(readdirSync("data/raw").filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).filter((h) => {
  if (!retryErrors) return true;
  return !needsRetry(JSON.parse(readFileSync(`data/raw/${h}.json`, "utf8")));
}));
const queue = pendingHosts(directory, done, optout);
if (process.env.CENSUS_LIMIT) queue.length = Math.min(queue.length, Number(process.env.CENSUS_LIMIT));
console.log(`${queue.length} hosts pending, ${done.size} done, concurrency ${CONCURRENCY}`);

const startedAt = Date.now();
let active = 0;
let finished = 0;
const running = new Set();
const overLimit = new Set();

function next() {
  while (active < CONCURRENCY && queue.length) {
    const host = queue.shift();
    active++;
    const t0 = Date.now();
    const child = execFile(process.execPath, ["src/audit-one.mjs", host], { timeout: TIMEOUT_MS, maxBuffer: 20_000_000 }, (err, stdout, stderr) => {
      const file = `data/raw/${host}.json`;
      running.delete(child);
      const error = overLimit.has(child) ? `memory: more than ${MEMORY_MB} MB` : errorFor(err, stderr, existsSync(file));
      if (error) writeFileSync(file, JSON.stringify({ status: "error", host, error }, null, 2) + "\n");
      const status = JSON.parse(readFileSync(file, "utf8")).status;
      finished++;
      active--;
      const rate = finished / ((Date.now() - startedAt) / 60_000);
      console.log(`${String(finished).padStart(5)} ${status.padEnd(7)} ${host} ${Math.round((Date.now() - t0) / 1000)}s  ${rate.toFixed(1)}/min, ~${Math.round(queue.length / Math.max(rate, 0.1))} min left`);
      next();
    });
    running.add(child);
  }
}

function watchMemory() {
  execFile("ps", ["-axo", "pid=,ppid=,rss="], { maxBuffer: 20_000_000 }, (err, ps) => {
    if (err) throw err;
    for (const child of running) {
      const { pids, megabytes } = processTree(ps, child.pid);
      if (megabytes <= MEMORY_MB) continue;
      overLimit.add(child);
      for (const pid of pids) {
        try {
          process.kill(pid, "SIGKILL");
        } catch (error) {
          if (error.code !== "ESRCH") throw error;
        }
      }
    }
    if (running.size) setTimeout(watchMemory, 1000);
  });
}

next();
if (running.size) watchMemory();
