import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { wholesaleEaten, breakEvenKg, houseMarginPct } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.plates.map(p => ({ ...p, spent: wholesaleEaten(data.stomach_kg, p.cost_kg), be: breakEvenKg(data.ticket, p.cost_kg), mg: houseMarginPct(data.ticket, data.stomach_kg, p.cost_kg) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['strategy,cost_per_kg,cost_1_2kg,breakeven_kg,house_margin_pct', ...rows.map(r => `"${r.name}",${r.cost_kg},${r.spent.toFixed(2)},${r.be.toFixed(2)},${r.mg.toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — All-You-Can-Eat Buffet Economics', '',
  `At a $30 buffet, 1.2 kg of mixed food costs **$${rows[1].spent.toFixed(2)}** (${rows[1].mg.toFixed(0)}% gross margin); pure pasta would require **${rows[0].be.toFixed(1)} kg** to break even.`, '',
  '## What This Calculation Cannot Say',
  '- Wholesale food costs vary widely by region; omits labor, rent, and food-waste shrinkage.', ''
].join('\n'));
console.log('Wrote buffet results');
