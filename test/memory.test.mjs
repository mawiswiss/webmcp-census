import { test } from "node:test";
import assert from "node:assert/strict";
import { processTree } from "../src/lib/memory.mjs";

test("processTree adds up a process and all its descendants, whatever the order of the list", () => {
  const ps = "  40  30 4096\n   1   0 9999\n  10   1 1024\n  30  10 2048\n  20   1 8192\n";
  const { pids, megabytes } = processTree(ps, 10);
  assert.deepEqual(pids.sort(), [10, 30, 40]);
  assert.equal(megabytes, 7);
});

test("processTree counts nothing for a process that has ended", () => {
  assert.equal(processTree("1 0 1024\n", 10).megabytes, 0);
});
