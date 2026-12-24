import { test } from "node:test";
import assert from "node:assert/strict";
import { shardList, shardSites } from "../src/lib/shard.mjs";

test("the shards of a run cover every site exactly once", () => {
  const sites = Array.from({ length: 9397 }, (_, i) => ({ host: `h${i}.example` }));
  const shards = shardList(sites.length, 600);
  assert.equal(shards.length, 16);
  const hosts = shards.flatMap((s) => shardSites(sites, s)).map((s) => s.host);
  assert.equal(hosts.length, sites.length);
  assert.equal(new Set(hosts).size, sites.length);
  assert.ok(shards.every((s) => shardSites(sites, s).length <= 600));
});

test("a malformed shard is an error, not an empty run", () => {
  for (const bad of ["", "0/4", "5/4", "x"]) assert.throws(() => shardSites([], bad));
});
