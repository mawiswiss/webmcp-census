const distinct = (values) => [...new Set(values)].sort().join(", ");

export function versionsOf(raws, directoryFetchedAt, stored = {}) {
  const audited = raws.filter((r) => r.versions && r.auditedAt);
  if (!audited.length) throw new Error("no audited host in data/raw");
  // The Q3 2026 records name neither Playwright nor Node, so those two stay as published.
  const all = (key) => distinct(audited.map((r) => r.versions[key] ?? stored[key] ?? "unknown"));
  const times = audited.map((r) => r.auditedAt).sort();
  const { callLimitMs, budgetMs, loadTimeoutMs } = audited[0].versions;
  return {
    audit: all("audit"),
    engine: all("engine"),
    chromium: all("chromium"),
    playwright: all("playwright"),
    node: all("node"),
    callLimitMs,
    budgetMs,
    loadTimeoutMs,
    directoryFetchedAt,
    firstAudit: times[0],
    lastAudit: times.at(-1),
    hosts: audited.length,
  };
}
