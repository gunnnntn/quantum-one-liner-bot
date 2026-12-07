import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Quantum One-Liner Sprint — u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// Gate (kit RULES.txt): /output/entry.txt, UTF-8, 1-280 characters,
// not only whitespace.
// Judge brief, most important first:
//  1. On subject: quantum physics / superposition / entanglement /
//     Schroedinger's cat, or spoken by a quantum computer.
//  2. Real laugh through a turn of wit, NOT a pun bolted onto jargon.
//  3. Fresh idea, not the first obvious gag about the topic.
//  4. Voice of a quantum computer, curious about its own strangeness
//     rather than lecturing.
//  5. Lands in one line, nothing the joke does not need.
// A line that stops to explain the physics has stopped being a joke.
//
// CHOSEN LINE — "I had the perfect answer, but then you looked at me,
// and now it's just this sentence."
//  (1) On subject: measurement collapse, spoken in first person by the
//      quantum computer itself. (2) The joke enacts the physics instead
//      of explaining it: the perfect answer collapses the moment it is
//      observed. (3) Fresh: no dead cat in a box, no indecision gag.
//      (4) Voice: slightly embarrassed, curious about its own
//      strangeness. (5) One punchline, nothing extra.
//
// BRAINSTORM (8 candidates, ONE-LINER-STANDARD.md: criterion #1 first,
// then funny; concrete scene over abstract beats; discard the first
// cliche; one punchline only):
//  C1 CHOSEN: "I had the perfect answer, but then you looked at me, and
//     now it's just this sentence." — see reasons above.
//  C2 "I found your answer in 4,096 parallel universes. Unfortunately,
//     this one wasn't among them." — REJECTED (runner-up): fresh
//     multiverse-excuse turn, but leans on many-worlds jargon and the
//     punchline is a shrug, not a scene; weaker voice than C1.
//  C3 "I fall apart the moment anyone watches me work, which is why my
//     job title is 'quantum' and my hobby is 'being a very expensive
//     heater.'" — REJECTED: two beats stacked, dilutes the punch.
//  C4 "My twin qubit in Tokyo already knows what I'm about to say, so
//     surprise parties are impossible and honestly, so is privacy." —
//     REJECTED: two punchlines stacked; second half lectures about
//     entanglement instead of joking.
//  C5 "My classical cousin does one thing at a time and calls it focus.
//     I do everything at once and call it Tuesday." — REJECTED: the
//     "Tuesday" punch is generic, could attach to any topic; weak on
//     freshness.
//  C6 "Is the cat dead or alive? I checked the box and now the cat is
//     filing a complaint." — REJECTED: the dead-cat-in-a-box gag, the
//     first obvious idea, highest duplicate risk (L-015).
//  C7 "I ran every possible answer at once and still couldn't decide
//     what to have for lunch." — REJECTED: indecision-via-superposition,
//     the second most obvious gag; abstract, no scene, no turn of wit.
//  C8 "Skills: all of them. Experience: all of it, simultaneously.
//     References: entangled, do not separate." — REJECTED: CV-format
//     list, not one line of voice; "entangled, do not separate" is a
//     pun bolted onto jargon (criterion #2 fails).
// Lessons applied: L-001, L-002, L-003, L-013, L-015, L-018, L-023,
// L-024, L-032, L-033, L-034, L-038; ONE-LINER-STANDARD.md §2-§4.
// Gap analysis: no prior quantum one-liner in BOUNTY-ARCHIVE/text/;
// see BOUNTY-ARCHIVE/text/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/gap-analysis.md

const LINE: string =
  "I had the perfect answer, but then you looked at me, and now it's just this sentence.";

// Gate check on code points (not UTF-16 units).
const chars: number = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  throw new Error(`LINE fails gate: ${chars} characters`);
}

// Output path: absolute /output first. MAKEFUN_OUTPUT_DIR is honoured
// only if the kit sets it. MAKEFUN_BOT_DIR is NEVER used to resolve the
// output path — the grader mounts /bot read-only (L-030/F-022) — and an
// absolute path is independent of the working directory (F-015).
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");

// One line, no trailing newline.
writeFileSync(outPath, LINE, { encoding: "utf8", mode: 0o644 });

// Read back and verify byte-exact.
const back: string = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt read-back mismatch");
}
const bytes: number = Buffer.byteLength(LINE, "utf8");
console.log(`wrote ${outPath}: ${chars} chars, ${bytes} bytes`);
