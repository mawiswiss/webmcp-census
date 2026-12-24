import { readFileSync } from "node:fs";
import { shardList } from "../src/lib/shard.mjs";

const AUDITS_PER_JOB = 600;
// Ora allows 10 requests a minute, so 2400 hosts take about 4.5 of a job's 6 hours.
const SCORES_PER_JOB = 2400;

const { fetchedAt, sites } = JSON.parse(readFileSync("data/directory.json", "utf8"));
const date = new Date(fetchedAt);
const quarter = `${date.getUTCFullYear()}-q${Math.floor(date.getUTCMonth() / 3) + 1}`;
console.log(`quarter=${quarter}`);
console.log(`audit=${JSON.stringify(shardList(sites.length, AUDITS_PER_JOB))}`);
console.log(`ora=${JSON.stringify(shardList(sites.length, SCORES_PER_JOB))}`);
