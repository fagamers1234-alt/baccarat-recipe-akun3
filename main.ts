import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `BR540 AT HOME — inspired-by EDP, 10 ml at 20%
SHOP: fragrance oils/absolutes from Eden Botanicals, Perfumer's Apprentice or Creating Perfume; perfumer's alcohol (190-proof) from the same suppliers. Use IFRA-safe oakmoss (low-atranol) and synthetic ambergris.
CONCENTRATE (40 drops = 2 ml) — mix in this order, base first:
Base: ambroxan 10% dilution 8 drops, cedarwood Virginia 6, fir balsam absolute 4, oakmoss absolute 10% 2, ethyl maltol 10% (sugar-cane sweetness) 4.
Heart: amberwood oil 6, ambergris accord 4.
Top: saffron infusion 4, jasmine absolute 2.
DILUTE: add 8 ml perfumer's alcohol, swirl gently.
MACERATE: 4 weeks in a dark glass bottle, cool dark place, shake once a week, then filter and rest 48 h.
WEAR & STORE: 1-2 sprays on pulse points; patch-test first. Keep cool, dark, upright; use within 12 months. Original inspired-by blend from the public notes — not the commercial formula.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace only");
}

writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read the file back and confirm it matches
// the validated entry exactly (byte-for-byte content, length, UTF-8).
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip verification failed: file content differs from entry");
}
if (roundTrip.length < 1 || roundTrip.length > 1000 || roundTrip.trim().length === 0) {
  throw new Error(`round-trip verification failed: invalid entry length ${roundTrip.length}`);
}
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
