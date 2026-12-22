import { defineAgent } from "eve";

export default defineAgent({
  "model": "amazon/ergo-1.0",
  "reasoning": "medium",
  "compaction": {
    "threshold": 0.7
  }
});
