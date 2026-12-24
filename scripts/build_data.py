#!/usr/bin/env python3
"""Generate web/data/study.json for all-you-can-eat-buffet-break-even-plate."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 431,
    "slug": "all-you-can-eat-buffet-break-even-plate",
    "title": "All-You-Can-Eat Buffet Economics",
    "question": "Can you actually bankrupt an all-you-can-eat buffet — or does your own stomach capacity mathematically guarantee they win?",
    "parent": "FinanceAtlas",
    "section": "X",
    "section_name": "Weird money, game theory & freakonomics audits",
    "places": [
      "US",
      "IN",
      "JP",
      "SG"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "ticket": 30,
  "stomach_kg": 1.2,
  "plates": [
    {
      "name": "Pasta / rice / bread",
      "cost_kg": 2.2
    },
    {
      "name": "Standard mixed plates",
      "cost_kg": 7.5
    },
    {
      "name": "Chicken / paneer focus",
      "cost_kg": 11.0
    },
    {
      "name": "Pure salmon / steak",
      "cost_kg": 19.0
    },
    {
      "name": "Crab / jumbo shrimp",
      "cost_kg": 26.0
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
