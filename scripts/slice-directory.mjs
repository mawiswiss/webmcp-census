import { readFileSync, writeFileSync } from "node:fs";
import { shardSites } from "../src/lib/shard.mjs";

const directory = JSON.parse(readFileSync("data/directory.json", "utf8"));
const sites = shardSites(directory.sites, process.argv[2] ?? "");
writeFileSync("data/directory.json", JSON.stringify({ ...directory, total: sites.length, sites }, null, 2) + "\n");
console.log(`shard ${process.argv[2]}: ${sites.length} of ${directory.sites.length} sites`);
