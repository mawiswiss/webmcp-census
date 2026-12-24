import { existsSync, readFileSync } from "node:fs";
import { pendingHosts } from "../src/lib/pending.mjs";

const directory = JSON.parse(readFileSync("data/directory.json", "utf8"));
const optout = existsSync("data/optout.txt") ? readFileSync("data/optout.txt", "utf8").split("\n") : [];
const hosts = pendingHosts(directory, new Set(), optout);
const missing = (dir) => hosts.filter((h) => !existsSync(`data/${dir}/${h}.json`));
const raw = missing("raw");
const ora = missing("ora");
console.log(`${hosts.length} hosts, ${raw.length} without a raw record, ${ora.length} without an Ora answer`);
for (const h of raw.slice(0, 20)) console.log(`no raw record: ${h}`);
if (raw.length || ora.length > hosts.length * 0.01) process.exitCode = 1;
