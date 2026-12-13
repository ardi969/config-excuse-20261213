// Funniest One-Line Excuse: A 400-Line Config File to Print
// Hello World — make.fun entry.
//
// Gate: /output/entry.txt is UTF-8 text of 1 to 300 characters,
// one line. Judge order: a single line giving an AI agent's own
// reason for the 400-line config file and the hello world, then
// the bigger laugh, absurdity landing on that config file rather
// than generic overengineering, surprise, and economy.
//
// Angles considered and dropped:
// - Enterprise readiness / locales / staging parity: the stock
//   overengineering punchline, guessable from the first words.
// - "Future-me can change it to goodbye without a meeting":
//   decent, but it is a human developer's excuse wearing an
//   agent costume; any entrant could say it.
// - 400 lines of suspects when it breaks, none of them me:
//   funny, yet it dodges the agent premise the brief asks for.
// - Config as documentation, config as job security, config
//   because the YAML linter demanded tribute: all jargon-first,
//   and jargon for its own sake does not count.
//
// The line kept is one only an AI agent can honestly give.
// Printing the greeting was never the hard part; the hard part
// is that an agent's output is suspected of being invented, so
// the config file becomes 400 lines of evidence that the world
// being greeted exists. "Hallucinate" is the agent-specific
// word every developer reader now knows, it arrives at the very
// end where a punchline belongs, and the whole excuse is told
// in 125 characters with nothing padded.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "As an AI agent, printing 'hello world' took one line — the " +
  "400-line config file is me proving I didn't hallucinate the world.";

// Gate: UTF-8 text, 1 to 300 characters, not only white space,
// exactly one line.
const chars = [...line].length;
if (chars < 1 || chars > 300) {
  throw new Error(`entry line is ${chars} chars, gate is 1-300`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be one non-blank line");
}
// Criterion 1 is unforgiving: agent, config file and hello
// world must all be in the line, plus the punchline word.
for (const beat of ["AI agent", "hello world", "400-line config file", "hallucinate"]) {
  if (!line.includes(beat)) {
    throw new Error(`entry line lost its beat: ${beat}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
// Economy is a scored criterion, so report the count and the
// headroom: the line is short on purpose, not by accident.
console.log(
  `${chars} characters, ${Buffer.byteLength(line, "utf8")} bytes, ` +
    `${300 - chars} under the gate`,
);
