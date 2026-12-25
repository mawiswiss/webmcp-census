export function processTree(ps, root) {
  const rows = ps.trim().split("\n").map((line) => line.trim().split(/\s+/).map(Number));
  const pids = new Set([root]);
  for (let before = 0; before !== pids.size; ) {
    before = pids.size;
    for (const [pid, parent] of rows) if (pids.has(parent)) pids.add(pid);
  }
  const kilobytes = rows.filter(([pid]) => pids.has(pid)).reduce((sum, [, , rss]) => sum + rss, 0);
  return { pids: [...pids], megabytes: kilobytes / 1024 };
}
