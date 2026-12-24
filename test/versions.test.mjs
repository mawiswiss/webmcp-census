import { test } from "node:test";
import assert from "node:assert/strict";
import { versionsOf } from "../src/lib/versions.mjs";

const versions = { audit: "1", engine: "1", chromium: "161", playwright: "1.66.1", node: "v24", callLimitMs: 1, budgetMs: 2, loadTimeoutMs: 3 };
const fetchedAt = "2026-12-24T00:00:00.000Z";

test("versions name the run window, count audited hosts only and show a mixed browser", () => {
  const v = versionsOf([
    { versions, auditedAt: "2026-12-24T03:00:00.000Z" },
    { versions: { ...versions, chromium: "160" }, auditedAt: "2026-12-24T01:00:00.000Z" },
    { status: "skipped", host: "h.example" },
  ], fetchedAt, { playwright: "1.64.0" });
  assert.equal(v.firstAudit, "2026-12-24T01:00:00.000Z");
  assert.equal(v.lastAudit, "2026-12-24T03:00:00.000Z");
  assert.equal(v.hosts, 2);
  assert.equal(v.chromium, "160, 161");
  assert.equal(v.playwright, "1.66.1", "what the records say wins over what was published");
});

test("records that name no Playwright keep the published version", () => {
  const { playwright, ...older } = versions;
  const v = versionsOf([{ versions: older, auditedAt: "2026-10-13T03:00:00.000Z" }], fetchedAt, { playwright: "1.64.0" });
  assert.equal(v.playwright, "1.64.0");
});

test("a run without a single audited host is an error", () => {
  assert.throws(() => versionsOf([{ status: "error", host: "h.example" }], fetchedAt));
});
