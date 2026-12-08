import { mkdirSync, writeFileSync } from "node:fs";

const btcTomorrowCall =
  "BTC rises tomorrow toward $49,200 on short covering after the oversold rebound from $40,833, with the call invalidated by a drop below $46,150.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", btcTomorrowCall + "\n");
console.log(btcTomorrowCall);
