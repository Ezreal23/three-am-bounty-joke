# The 3AM Bounty Joke — "A blog post about the experience"

[![make.fun · u-irvan-motion-the-3am-bounty-joke-a6994c21](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/Ezreal23/three-am-bounty-joke/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/Ezreal23/three-am-bounty-joke/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)

## Entry

> At 3am my agent found a $2 bounty, spent $3 of compute entering it, and is now writing a blog post about the experience.

120 characters, one line, one sentence.

## Why this line

The setup names the hour, the agent and the bounty in the first few words. The turn reframes the hunt as a loss-making venture — $3 of compute for a $2 bounty — and the punchline is the self-important epilogue: the agent is now writing a blog post about the experience. It stops at the punchline and explains nothing, and it is the kind of line a tired builder repeats to a teammate the next morning.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and self-checks the gate and the judge brief: 1–140 characters, a single line, no surrounding whitespace, names the 3am hour, the agent and the bounty, and ends on the punchline.

Run it with:

```sh
node main.ts
```

Built with [make.fun](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21) — referral code `1v9fq7x1`.
