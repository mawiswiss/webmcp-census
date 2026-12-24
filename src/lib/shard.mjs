export function shardSites(sites, shard) {
  const [i, n] = shard.split("/").map(Number);
  if (!(Number.isInteger(i) && Number.isInteger(n) && i >= 1 && i <= n)) throw new Error(`shard must look like 2/16, got ${shard}`);
  return sites.filter((_, k) => k % n === i - 1);
}

export function shardList(count, perShard) {
  const n = Math.max(1, Math.ceil(count / perShard));
  return Array.from({ length: n }, (_, i) => `${i + 1}/${n}`);
}
