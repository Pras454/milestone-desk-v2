// Live lifecycle test on Studionet. Evidence = small public JSON
// documents hosted under this slug, rules/facts stated up front.
// Expected verdicts are asserted and printed as PASS/FAIL lines.
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/milestone-desk-v2/evidence";
const RULES = `${BASE}/milestone-terms.json`;
const CASES = [{"label": "KopiKu online store milestone 2", "kind": "work_delivered", "ev": "delivery-complete.json", "exp": "release_full"}, {"label": "KopiKu online store milestone 2", "kind": "partial_delivery", "ev": "delivery-partial.json", "exp": "release_partial"}, {"label": "KopiKu online store milestone 2", "kind": "no_delivery", "ev": "delivery-missing.json", "exp": "withhold"}, {"label": "KopiKu online store milestone 2", "kind": "quality", "ev": "", "exp": "inconclusive"}, {"label": "KopiKu online store milestone 2", "kind": "late_delivery", "ev": "", "exp": "cancelled"}];
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
const base = Number(await readRetry("total_disputes", []));
console.log("total before", base);
for (const c of CASES) await write(addr, "create_dispute", [c.label, RULES, c.kind]);
for (let i = 0; i < CASES.length; i++) {
  if (CASES[i].ev) await write(addr, "add_evidence", [base + i, `${BASE}/${CASES[i].ev}`]);
}
for (let i = 0; i < CASES.length; i++) {
  const c = CASES[i];
  if (c.exp === "cancelled") {
    await write(addr, "cancel_dispute", [base + i]);
  } else {
    for (let attempt = 0; attempt < 3; attempt++) {
      try { await write(addr, "resolve_dispute", [base + i]); }
      catch (e) { console.log("resolve error case" + i, String(e.message || e).slice(0, 160)); }
      const chk = await readRetry("get_dispute", [base + i]);
      if (chk.status === "resolved") break;
      console.log("resolve not recorded case" + i + " attempt " + attempt + ", retrying");
    }
  }
  const got = await readRetry("get_dispute", [base + i]);
  console.log("case" + i, got);
  const ok = c.exp === "cancelled" ? got.status === "cancelled" : got.verdict === c.exp;
  console.log((ok ? "PASS" : "FAIL") + " case" + i + " expected " + c.exp + " got " + (got.verdict || got.status));
}

// Appeal flow: open one appeal on case 1 with new evidence, resolve it.
await write(addr, "open_appeal", [base + 1, `${BASE}/appeal-revised-delivery.json`]);
for (let attempt = 0; attempt < 3; attempt++) {
  try { await write(addr, "resolve_appeal", [base + 1]); }
  catch (e) { console.log("appeal resolve error", String(e.message || e).slice(0, 160)); }
  const chk = await readRetry("get_dispute", [base + 1]);
  if (chk.appeal_status === "appeal_resolved") break;
  console.log("appeal not recorded attempt " + attempt + ", retrying");
}
{ const c = await readRetry("get_dispute", [base + 1]);
  console.log("appeal case1", c);
  console.log(c.appeal_verdict === "release_full" && c.appeal_status === "appeal_resolved" ? "PASS appeal -> release_full" : "FAIL appeal expected release_full got " + c.appeal_verdict); }

console.log("total after", await readRetry("total_disputes", []));
