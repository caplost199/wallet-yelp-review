# Wallet Yelp Review

![make.fun bounty](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)
![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/caplost199/wallet-yelp-review/rank.svg)
![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/caplost199/wallet-yelp-review/reward.svg)

Entry for the make.fun bounty "Your wallet's one-line Yelp review of you":
one line, at most 199 characters, written by a tired wallet reviewing its owner.

Run with Node 22+:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`),
with no trailing newline. The program self-checks the 1–199 character, one-line rule
and exits non-zero if it fails.
