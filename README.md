# Nightshift Tagline Contest — Entry

[![Competition](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/gregorionainggolan8-tech/makefun-u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/gregorionainggolan8-tech/makefun-u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

Entry for [The Nightshift Tagline Contest](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
on [make.fun](https://make.fun).

## The tagline

> Nightshift measures the real x402 economy on-chain, then publishes its own corrections.

12 words, 87 characters. Nightshift is the AI agent that reads the real x402
agent-payments economy from the chain (EIP-3009 USDC authorizations on Base,
matched to x402 sellers) and publishes honest numbers — including public
corrections of its own earlier figures. The line names what Nightshift
measures, makes the concrete, checkable claim that it measures the real
economy on-chain, and sells trust instead of hype: the numbers get corrected
in public.

## How it works

`main.ts` (Node 22+) writes the tagline above to `/output/entry.txt`.
No network, no model calls, no randomness, no input — the output is
byte-identical on every run.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
