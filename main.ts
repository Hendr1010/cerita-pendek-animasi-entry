// Cukur Pertama — entry program (stdlib only, deterministic).
// Writes one short story (964 chars, 7 paragraphs) to entry.txt,
// then reads it back and verifies it byte-for-byte against the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARAGRAPHS = [
  "Setiap pagi, Pak Kasim membuka cukurnya di ujung gang: satu kursi kayu, cermin retak, gunting yang menemaninya empat puluh tahun. Sebelum pelanggan datang, ia membuka kaleng biskuit di laci: seuntai rambut kecil, potongan pertama putranya, Dimas, dua puluh lima tahun lalu, sebelum Dimas merantau dan tak pernah menulis surat.",
  "Siang itu, seorang pemuda duduk di kursinya. \"Potong seperti waktu saya kecil, Pak,\" katanya.",
  "Kasim mulai menggunting. Di ubun-ubun kiri, pusar rambut itu tak mau rebah \u2014 pusar yang sama. Tangannya berhenti. Di cermin, mata pemuda itu menatapnya.",
  "Kasim tidak bertanya siapa dia. Ia memotong seperti dulu: tipis di samping, sedikit panjang di atas, pusar itu dibiarkan, sambil bersenandung lagu yang sama.",
  "Selesai, ia menyapu rambut ke lantai, membuka kaleng itu, dan meletakkan untai baru di samping untai lama.",
  "Pemuda itu tersenyum. \"Besok saya datang lagi, Yah.\"",
  "Kasim mengangguk. Untuk pertama kalinya, guntingnya terasa ringan.",
];

const STORY = PARAGRAPHS.join("\n\n");

const GATE_MIN = 1;
const GATE_MAX = 1000;
const EXPECTED_PARAGRAPHS = 7;

function verifyEntry(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(`entry.txt mismatch: wrote ${expected.length} chars, read back ${actual.length} chars`);
  }
  if (actual.length < GATE_MIN || actual.length > GATE_MAX) {
    throw new Error(`entry.txt fails gate: ${actual.length} chars, gate is ${GATE_MIN}-${GATE_MAX}`);
  }
  if (actual.trim() === "") {
    throw new Error("entry.txt is only whitespace");
  }
  const paragraphs = actual.split("\n\n");
  if (paragraphs.length !== EXPECTED_PARAGRAPHS) {
    throw new Error(`entry.txt paragraph count: got ${paragraphs.length}, expected ${EXPECTED_PARAGRAPHS}`);
  }
  for (const [i, p] of paragraphs.entries()) {
    if (p.trim() === "") {
      throw new Error(`entry.txt paragraph ${i + 1} is empty`);
    }
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY, "utf8");
verifyEntry(outPath, STORY);
