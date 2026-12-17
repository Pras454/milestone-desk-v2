# GenLayer Portal — Builder > Milestones: MilestoneDesk v2 — one-time appeal with revised delivery report (BERSYARAT)

GERBANG KERAS: submit HANYA bila MilestoneDesk sudah ACCEPTED di My submissions (Milestones butuh Linked Project diterima) DAN slot Milestone minggu itu tersedia. Cek form live untuk rentang PTS + evidence yang diminta (contoh peserta lain +300 PTS; rentang resmi belum terverifikasi publik). Poin bukan tunai, penerimaan tidak terjamin. Cek My submissions anti-duplikat; jangan submit dua kali.

## LANGKAH PARENT SEBELUM SUBMIT (repo unik — PAT tidak bisa buat repo)
1. Buat repo GitHub BARU via browser: `Pras454/milestone-desk-v2` (publik, kosong, tanpa README awal).
2. Jalankan `cd ~/workspace/genlayer/milestones/milestone-desk-v2 && python3 push-to-github.py`.
3. Verifikasi https://github.com/Pras454/milestone-desk-v2 HTTP 200.
Bila form Milestone menerima repo project asal + explorer v2 sebagai evidence unik, repo v2 tetap bukti terkuat; jangan pakai URL evidence yang persis sama dengan submission project asal.

## Field siap salin (sesuaikan urutan form live)
- Linked Project: MilestoneDesk (hanya yang ACCEPTED)
- Milestone title:
```
MilestoneDesk v2 — one-time appeal with revised delivery report
```
- Description (852 karakter):
```
Since the original MilestoneDesk submission, we shipped a real v2: a one-time appeal flow. After a dispute is resolved, its creator can open exactly one appeal with a new public https evidence page; GenLayer validators re-judge rules, original evidence and appeal evidence under consensus and record the appeal verdict separately — the original verdict is never erased and a second appeal is rejected on-chain. New contract MilestoneDisputeJudgeV2 on Studionet 61999 at 0xD15Aeeb2952f5D29FEB0b0ab80E1452C5966Db84 (original v1: 0xC59df3c5A6551DdC4f4283f6C8cdE8034DE73Ce6), with an updated live app at https://pras454.github.io/milestone-desk-v2/ showing disputes, verdicts and appeal state read from chain. Verified live with 6 asserted PASS cases including an appeal that changed the outcome on new evidence (repo test output). AI assistance disclosed.
```
- Evidence (tambahkan semua, unik):
```
https://github.com/Pras454/milestone-desk-v2
https://explorer-studio.genlayer.com/address/0xD15Aeeb2952f5D29FEB0b0ab80E1452C5966Db84
https://pras454.github.io/milestone-desk-v2/
https://studio.genlayer.com/?import-contract=0xD15Aeeb2952f5D29FEB0b0ab80E1452C5966Db84
```
- Expected verification outcome:
```
The steward opens the v2 app, sees resolved disputes plus the appeal verdict recorded separately from the original, and matches the deploy, resolve and resolve_appeal transactions on the Explorer contract 0xD15Aeeb2952f5D29FEB0b0ab80E1452C5966Db84.
```

## Detail pendukung
Contract v2 (Studionet 61999): 0xD15Aeeb2952f5D29FEB0b0ab80E1452C5966Db84
Contract v1 asal: 0xC59df3c5A6551DdC4f4283f6C8cdE8034DE73Ce6
Deploy tx v2: 0x21659690eb8d63869cacb37ff19e9c1d01467778c48b84b9dca01ba3da49f7d4
create_dispute tx: 0xadf2ecdeb174e89b339436dc5f172b54d2b191071511678a87b42a61cf9d3e1e
create_dispute tx: 0xfa9cc84f5fb5021c75ddec0656f3893260532718e3794c051dbce0e45e72593e
create_dispute tx: 0x4f2ea33870db72cf0e9fbe094eb43ea2a61e120a6db5fb84dcf32908f26c6206
create_dispute tx: 0x708551285d374c24b8200661c9db99d2c730542e2fe14f3116076fb2c2bb58ec
create_dispute tx: 0x00de2df13d3b40a5993309624f3e430e5e317e816cf8126a882105870e108d94
add_evidence tx: 0x8b9e2d457cfb5736bf8b08f385eeafa331ad2120d6b96e82a53e3506fb77ce08
add_evidence tx: 0x25f1a86281994fa1340894b60bdaed663068bf22e4d985dc9f766ec77e64576f
add_evidence tx: 0xc6afbbdf35cb63edb9314cdc19d5306a51095af0ead5519d13a0abcc0ec51876
resolve_dispute tx: 0x0df5e1237cf793933da03dd473137f54e3e95b1be8e979cecc2146daf8d2e1f3
resolve_dispute tx: 0x13a7c37638d1c771d39cd5c4553836c7543d73e7e82aa35c5480c8233c93e559
resolve_dispute tx: 0xbd5f07f7d2cf6c8f11b822786999137f05c58a052661132918ea96cc48391fe8
resolve_dispute tx: 0x6ba7a6da9bb69ba4bc2933e9173eb3b4225a6650481bd5a0dc7cb926ae89bda7
cancel_dispute tx: 0x11ed35441449e2c480eecefb74eda2b3e03572eb364c68ab7378e370cce9128e
open_appeal tx: 0xb80f7667ed634b4bd2990bf62afcf82d8c385ce1385879ac4f793111f15589d8
resolve_appeal tx: 0xb1c3a1a69836c7471fa82c1fd990ca0b822d36d445a6e0ee4e8cd3e0399979a6
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6
Hasil uji v2: PASS case0 expected release_full got release_full; PASS case1 expected release_partial got release_partial; PASS case2 expected withhold got withhold; PASS case3 expected inconclusive got inconclusive; PASS case4 expected cancelled got cancelled; PASS appeal -> release_full

Kejujuran karya: fitur v2 nyata (appeal sekali dengan bukti baru, vonis banding terpisah, banding kedua ditolak di kontrak), dibangun+dideploy+diuji live 15 Dec 2026 sebelum project diterima supaya siap submit minggu yang sama saat diterima. Bukti uji JSON contoh di repo sendiri. AI assistance disclosed.
