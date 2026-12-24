# All-You-Can-Eat Buffet Economics

> **Can you actually bankrupt an all-you-can-eat buffet — or does your own stomach capacity mathematically guarantee they win?**

Restaurants target ~30% wholesale food cost: to consume $30 of wholesale seafood at a $30 buffet, you need ~1.5 kg of shrimp (roughly your stomach’s comfortable volume limit!) — while carbs cost $0.80/kg!

- **Live interactive site:** [https://sanh2o.github.io/all-you-can-eat-buffet-break-even-plate/](https://sanh2o.github.io/all-you-can-eat-buffet-break-even-plate/)
- **Study ID:** Tier 3 `#431` · Weird money, game theory & freakonomics audits · Parent: `FinanceAtlas`
- **Coverage:** US, IN, JP, SG

## Practical takeaway

- Never drink fizzy soda before round one at a buffet — gas and sugar eat 300+ mL of prime real estate.
- Buffets are priced on the *average* crowd (light eaters subsidizing athletes) — go for variety, not competitive indigestion!

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Wholesale prices vary hugely by region and season; omits rent, labor, wastage, and drink margins.

## License

MIT License — see [`LICENSE`](LICENSE).
