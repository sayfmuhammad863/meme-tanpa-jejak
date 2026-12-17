# MemeTanpaJejak — Private Moves, Public Memes (simulator)

Interactive simulator of private memecoin launch and trading flows, built for the
Four.meme track of the BNB Chain Privacy Hackathon (HackQuest). The track brief
explicitly welcomes "a simulator that models private launch and trading flows".

> **Honest status: simulation only.** This is NOT integrated with Four.meme, uses
> no wallet, sends no transactions, and moves no funds. The privacy model is an
> educational simplification: a strict split between the public view (price,
> supply, aggregate volume, public trades) and the self view (own position,
> reputation tier). A production version would need shielded/ZK technology on
> BNB Chain; see Roadmap.

## What it models

1. **Anonymous launch** — creator launches token `KOPI` shielded; the public sees
   the token and its market, not who created it.
2. **Shielded trading** — a large buy/sell contributes only to aggregate volume
   and trade count publicly; trader identity and per-trade size stay hidden, so
   strategy/position cannot be copy-traded or front-run from the public trail.
3. **Public trades stay transparent** — the contrast is deliberate: privacy is a
   per-action choice, not a black box.
4. **Private reputation** — a trader can prove an "early supporter" tier
   (`supporter` / `early` / `whale-early`) without revealing the exact position.
5. **Rules stay verifiable** — bonding-curve price, supply, and aggregate volume
   are public, so anyone can check the market rules are being followed.

## Run

```bash
npm test          # 6 tests: creator anonymity, shielded aggregation,
                  # public-trade contrast, private reputation tier,
                  # oversell rejection, bonding-curve price movement
# demo: serve this folder statically and open index.html
python3 -m http.server 8000
```

## Roadmap (zero-capital, read-only first)

- Read-only public Four.meme/BSC data overlay: show a real token's public trail
  next to what a shielded flow would have hidden (no wallet, no transactions).
- Creator footprint checker: paste a public address, get a plain-language report
  of what is already visible onchain.
- Shielded/ZK implementation sketch for launch + reputation proofs on BNB Chain.

## Judging fit (Four.meme track, HackQuest)

Innovation & Originality 25% · Integration & Execution 25% · Ecosystem Fit 20% ·
Privacy Implementation 20% · Presentation & Documentation 10%.
Known weakness, stated plainly: no live Four.meme integration yet — the roadmap's
read-only data overlay is the next step to strengthen Integration & Execution.
