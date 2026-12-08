import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// A one-line memecoin pitch. The name and the pitch need each other:
// GASLIGHT is the coin that lies to you about your own portfolio,
// with a straight face, and you keep believing it. The joke is the
// name doing the work — gaslighting is exactly what a chart does
// while a wallet burns.
function pitch(ticker: string, claim: string, twist: string): string {
  // A memecoin ticker is shouted, never whispered.
  if (ticker !== ticker.toUpperCase()) {
    throw new Error("ticker must be uppercase");
  }
  return `Meet $${ticker}: ${claim}, ${twist}.`;
}

async function main(): Promise<void> {
  const text = pitch(
    "GASLIGHT",
    "the coin that tells you the chart is fine while your wallet is on fire",
    "and somehow you believe it every time",
  );
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();
