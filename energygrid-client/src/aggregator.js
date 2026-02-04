import { fetchDevices } from "./api.js";
import { RateLimiter } from "./rateLimiter.js";

const limiter = new RateLimiter();

function generateSN() {
  return Array.from({ length: 500 }, (_, i) =>
    `SN-${String(i).padStart(3, "0")}`
  );
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size)
    out.push(arr.slice(i, i + size));
  return out;
}

export async function aggregateAll() {
  const sns = generateSN();
  const batches = chunk(sns, 10);
  const final = [];

  for (const batch of batches) {
    const res = await limiter.enqueue(() => fetchDevices(batch));
    final.push(...res.data);
    console.log("Fetched:", batch[0], "→", batch[batch.length - 1]);
  }

  return final;
}
