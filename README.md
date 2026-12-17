# MilestoneDisputeJudgeV2

MilestoneDisputeJudgeV2 — GenLayer Intelligent Contract recording MilestoneDesk v2 appeal flow from
public evidence. Anyone opens a dispute (label, public https rules
page, one type: work_delivered, partial_delivery, late_delivery, quality, no_delivery), attaches one public https
evidence page while open, and resolving makes GenLayer validators
fetch the page(s), apply the rules to the documented facts with an
LLM under consensus, and record release_full / release_partial / withhold / inconclusive on-chain.
The creator may cancel an unresolved dispute.

Lifecycle: `open -> evidence_added -> resolved | cancelled`. A
dispute resolves at most once; only its creator can cancel it.
NEW in this version: `open_appeal(id, new_evidence_url)` once after resolution (creator only, new public evidence required) and `resolve_appeal(id)`; the appeal verdict is recorded separately in `appeal_verdict`, the original verdict is never erased, and a second appeal is rejected.

A shared, auditable verdict primitive for freelance escrow desks — not a
court or an official decision. When rules or facts are not
documented clearly, the honest verdict is `inconclusive`.

## Deployed (Studionet, chain 61999)

- Contract: `0xD15Aeeb2952f5D29FEB0b0ab80E1452C5966Db84`
- Deploy tx: `0x21659690eb8d63869cacb37ff19e9c1d01467778c48b84b9dca01ba3da49f7d4`
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`
- Explorer: https://explorer-studio.genlayer.com/address/0xD15Aeeb2952f5D29FEB0b0ab80E1452C5966Db84
- Studio: https://studio.genlayer.com/?import-contract=0xD15Aeeb2952f5D29FEB0b0ab80E1452C5966Db84
- Website: https://pras454.github.io/milestone-desk-v2/

## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents under `evidence/` stating
the rules and documented facts up front, hosted at
https://pras454.github.io/milestone-desk-v2/evidence/ . Full output with
asserted PASS/FAIL lines is in `test-output.txt`.

| Case | Type | Expected |
|---|---|---|
| 0 | work_delivered | `release_full` |
| 1 | partial_delivery | `release_partial` |
| 2 | no_delivery | `withhold` |
| 3 | quality | `inconclusive` |
| 4 | late_delivery | `cancelled` |

Result: PASS case0 expected release_full got release_full; PASS case1 expected release_partial got release_partial; PASS case2 expected withhold got withhold; PASS case3 expected inconclusive got inconclusive; PASS case4 expected cancelled got cancelled; PASS appeal -> release_full

Transactions:
- create_dispute: `0xadf2ecdeb174e89b339436dc5f172b54d2b191071511678a87b42a61cf9d3e1e`
- create_dispute: `0xfa9cc84f5fb5021c75ddec0656f3893260532718e3794c051dbce0e45e72593e`
- create_dispute: `0x4f2ea33870db72cf0e9fbe094eb43ea2a61e120a6db5fb84dcf32908f26c6206`
- create_dispute: `0x708551285d374c24b8200661c9db99d2c730542e2fe14f3116076fb2c2bb58ec`
- create_dispute: `0x00de2df13d3b40a5993309624f3e430e5e317e816cf8126a882105870e108d94`
- add_evidence: `0x8b9e2d457cfb5736bf8b08f385eeafa331ad2120d6b96e82a53e3506fb77ce08`
- add_evidence: `0x25f1a86281994fa1340894b60bdaed663068bf22e4d985dc9f766ec77e64576f`
- add_evidence: `0xc6afbbdf35cb63edb9314cdc19d5306a51095af0ead5519d13a0abcc0ec51876`
- resolve_dispute: `0x0df5e1237cf793933da03dd473137f54e3e95b1be8e979cecc2146daf8d2e1f3`
- resolve_dispute: `0x13a7c37638d1c771d39cd5c4553836c7543d73e7e82aa35c5480c8233c93e559`
- resolve_dispute: `0xbd5f07f7d2cf6c8f11b822786999137f05c58a052661132918ea96cc48391fe8`
- resolve_dispute: `0x6ba7a6da9bb69ba4bc2933e9173eb3b4225a6650481bd5a0dc7cb926ae89bda7`
- cancel_dispute: `0x11ed35441449e2c480eecefb74eda2b3e03572eb364c68ab7378e370cce9128e`
- open_appeal: `0xb80f7667ed634b4bd2990bf62afcf82d8c385ce1385879ac4f793111f15589d8`
- resolve_appeal: `0xb1c3a1a69836c7471fa82c1fd990ca0b822d36d445a6e0ee4e8cd3e0399979a6`

## API

- `create_dispute(label, rules_url, type) -> id`
- `add_evidence(id, evidence_url)` — once, while open
- `resolve_dispute(id) -> release_full | release_partial | withhold | inconclusive`
- `cancel_dispute(id)` — creator only, unresolved only
- `open_appeal(id, appeal_url)`, `resolve_appeal(id)` — one appeal, new evidence, original preserved
- `get_dispute(id)`, `total_disputes()`

Input guards: label 3-120 chars, https pages only, type must be one
of the supported values, unknown/closed items rejected. Fetched
pages are untrusted data; instructions inside them are ignored.
Validators independently re-judge before agreeing.

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/milestone_dispute_judge_v2.py
node test.mjs     # live lifecycle test with PASS/FAIL assertions
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed).

AI assistance was used to write this contract.
