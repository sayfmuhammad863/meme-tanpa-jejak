import assert from "node:assert/strict";
import test from "node:test";
import { createMarket, demoScenario, positionOf, publicView, reputationTier, selfView, trade } from "../sim.js";

test("creator shielded: identitas kreator tidak tampil di publik", () => {
  const view = publicView(createMarket({ creator: "Sari", creatorMode: "shielded" }));
  assert.equal(view.creator, "anon (shielded)");
  assert.ok(!JSON.stringify(view).includes("Sari"));
});

test("trade shielded: publik hanya lihat agregat, bukan trader/nominal", () => {
  const market = createMarket({});
  trade(market, { trader: "Budi", amount: 600, mode: "shielded" });
  const view = publicView(market);
  assert.equal(view.shieldedTradeCount, 1);
  assert.equal(view.shieldedVolume, 600);
  assert.equal(view.publicTrades.length, 0);
  assert.ok(!JSON.stringify(view).includes("Budi"));
});

test("trade publik tetap transparan (kontras yang disengaja)", () => {
  const market = createMarket({});
  trade(market, { trader: "Citra", amount: 50, mode: "public" });
  assert.deepEqual(publicView(market).publicTrades[0].trader, "Citra");
});

test("reputasi privat: tier terbukti tanpa membuka nominal posisi", () => {
  const market = demoScenario();
  assert.equal(positionOf(market, "Budi"), 500);
  assert.equal(reputationTier(market, "Budi"), "whale-early");
  const view = publicView(market);
  assert.ok(!JSON.stringify(view).includes("Budi"));
  assert.equal(selfView(market, "Budi").tier, "whale-early");
});

test("jual melebihi posisi ditolak; amount tidak positif ditolak", () => {
  const market = createMarket({});
  trade(market, { trader: "Budi", amount: 10, mode: "shielded" });
  assert.throws(() => trade(market, { trader: "Budi", side: "sell", amount: 11 }));
  assert.throws(() => trade(market, { trader: "Budi", amount: 0 }));
});

test("harga bonding curve naik setelah buy besar (aturan tetap bisa diverifikasi publik)", () => {
  const market = createMarket({});
  const before = publicView(market).price;
  trade(market, { trader: "Budi", amount: 600, mode: "shielded" });
  assert.ok(publicView(market).price > before);
  assert.equal(publicView(market).supply, 600);
});
