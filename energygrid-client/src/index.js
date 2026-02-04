import { aggregateAll } from "./aggregator.js";

console.time("TOTAL");
const data = await aggregateAll();
console.timeEnd("TOTAL");

console.log("Total devices:", data.length);
console.log("Sample device:", data[0]);
