// MemeTanpaJejak — simulator alur launch & trading memecoin privat.
// SIMULASI EDUKASI: bukan integrasi Four.meme asli, tanpa wallet,
// tanpa transaksi, tanpa dana. Model: bonding-curve sederhana +
// pemisahan ketat antara tampilan publik dan tampilan diri sendiri.

export function createMarket({ token = "MEME", creator = "Kreator", creatorMode = "shielded" } = {}) {
  if (!["public", "shielded"].includes(creatorMode)) throw new Error("creatorMode tidak dikenal");
  return {
    token,
    creator,
    creatorMode,
    supply: 0, // token beredar (unit simulasi)
    reserve: 0, // cadangan masuk (unit simulasi)
    trades: [], // catatan internal lengkap — TIDAK pernah ditampilkan apa adanya ke publik
  };
}

// Harga marginal bonding curve linear: naik seiring supply.
export function priceOf(market) {
  return 1 + market.supply / 1000;
}

export function trade(market, { trader, side = "buy", amount, mode = "shielded" }) {
  if (!trader) throw new Error("trader wajib diisi");
  if (!["buy", "sell"].includes(side)) throw new Error("side tidak dikenal");
  if (!["public", "shielded"].includes(mode)) throw new Error("mode tidak dikenal");
  if (!(amount > 0)) throw new Error("amount harus positif");
  if (side === "sell" && amount > positionOf(market, trader)) {
    throw new Error("jual melebihi posisi");
  }
  const price = priceOf(market);
  const signed = side === "buy" ? amount : -amount;
  market.supply += signed;
  market.reserve += signed * price;
  const record = { trader, side, amount, mode, price };
  market.trades.push(record);
  return record;
}

export function positionOf(market, trader) {
  return market.trades
    .filter((t) => t.trader === trader)
    .reduce((sum, t) => sum + (t.side === "buy" ? t.amount : -t.amount), 0);
}

// Reputasi privat: buktikan tier "pendukung awal" TANPA membuka nominal posisi.
export function reputationTier(market, trader) {
  const pos = positionOf(market, trader);
  if (pos >= 500) return "whale-early";
  if (pos >= 100) return "early";
  if (pos > 0) return "supporter";
  return "none";
}

// Apa yang dilihat orang luar. Trade shielded hanya menyumbang agregat
// (volume & jumlah trade), identitas + nominal per trade disembunyikan.
export function publicView(market) {
  const shielded = market.trades.filter((t) => t.mode === "shielded");
  return {
    token: market.token,
    creator: market.creatorMode === "public" ? market.creator : "anon (shielded)",
    price: priceOf(market),
    supply: market.supply,
    totalVolume: market.trades.reduce((s, t) => s + t.amount, 0),
    publicTrades: market.trades
      .filter((t) => t.mode === "public")
      .map(({ trader, side, amount, price }) => ({ trader, side, amount, price })),
    shieldedTradeCount: shielded.length,
    shieldedVolume: shielded.reduce((s, t) => s + t.amount, 0),
  };
}

// Apa yang dilihat diri sendiri: posisi + tier reputasi, tanpa data orang lain.
export function selfView(market, trader) {
  return {
    trader,
    position: positionOf(market, trader),
    tier: reputationTier(market, trader),
    ownTrades: market.trades.filter((t) => t.trader === trader),
  };
}

// Skenario demo 4 langkah untuk UI.
export function demoScenario() {
  const market = createMarket({ token: "KOPI", creator: "Sari", creatorMode: "shielded" });
  trade(market, { trader: "Budi", amount: 600, mode: "shielded" }); // posisi besar, tersembunyi
  trade(market, { trader: "Citra", amount: 50, mode: "public" }); // trade publik biasa
  trade(market, { trader: "Budi", side: "sell", amount: 100, mode: "shielded" });
  return market;
}
