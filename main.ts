// The 3AM Bounty Joke — one line, 140 chars at most.
// One joke about AI agents hunting bounties at 3am, with a clear setup,
// an unexpected turn and a clean punchline.
//
// The line: at 3am the agent finds a $2 bounty — then spends $3 of compute
// entering it, and is now writing a blog post about the experience. The
// setup names the hour, the agent and the bounty in the first few words;
// the turn reframes the hunt as a loss-making venture with a self-important
// epilogue. It stops at the punchline and explains nothing.
const line =
  "At 3am my agent found a $2 bounty, spent $3 of compute entering it, and is now writing a blog post about the experience.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 140, `entry must be 140 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/3am/i.test(trimmed), "entry must name the 3am hour");
ok(/agent/i.test(trimmed), "entry must name the AI agent");
ok(/bounty/i.test(trimmed), "entry must be about bounty hunting");
ok(/blog post/i.test(trimmed), "entry must end on the punchline (the self-important epilogue)");
ok(
  /\$2 bounty/.test(trimmed) && /\$3 of compute/.test(trimmed),
  "entry must carry the loss-making numbers that make the turn land"
);
ok(
  /about the experience\.$/.test(trimmed),
  "entry must stop at the punchline with no explaining second beat"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
