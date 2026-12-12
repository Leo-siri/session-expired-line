// Your Session Has Expired: The One-Line Version That Hurts — entry (prepared 2026-12-12, not yet submitted)
// Bounty: https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e
// $10 reward, 5 places paid (1st $4). Ends Sat, Dec 12, 2026, 11:50 PM UTC (Dec 13 07:50 CST).
// Brief: one line, at most 199 chars — the 'your session has expired, please
// log in again' notice, as funny and as painful as possible.
// Judged two at a time on: on subject, comic timing, originality, economy.
// Gate: /output/entry.txt holds exactly this one line, 1-199 chars UTF-8,
// no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first local run: pin the deletion to the Submit press
// (comic timing) and let 'for your security' land as the final sting.
const LINE =
  "Session expired: please log in again and retype the 900 words we deleted the exact moment you pressed Submit — for your security.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
