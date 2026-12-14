// late-excuse-silverqueen-line
//
// One-line late excuse: autocorrect turns "on my way" into a resignation,
// and the speaker spends the commute un-quitting by phone. Picked after
// checking the full live field (437 submissions, 406 artifact texts),
// which was saturated with toddlers, keys, shoes, cats, buses, fridges
// and elevators; autocorrect appeared nowhere in it. The closing beat
// is a new event (the un-quitting call), and the victim is the speaker.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  apology: string;
  mishap: string;
  reversal: string;
}

const BEATS: Beats = {
  apology: "Sorry I'm late —",
  mishap: "I texted 'on my way' and autocorrect sent 'on my way to quit,'",
  reversal: "so I've been on the phone un-quitting.",
};

function buildLine(beats: Beats): string {
  return [beats.apology, beats.mishap, beats.reversal].join(" ");
}

const LINE = buildLine(BEATS);

const RULES: Array<{ ok: (line: string) => boolean; message: string }> = [
  {
    ok: (line) => line.length >= 1 && line.length <= 140,
    message: "entry length outside 1-140 chars",
  },
  { ok: (line) => line === line.trim(), message: "leading/trailing whitespace" },
  { ok: (line) => !/[\r\n]/.test(line), message: "entry contains a newline" },
];

function validate(line: string): void {
  for (const rule of RULES) {
    if (!rule.ok(line)) {
      throw new Error(rule.message);
    }
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
