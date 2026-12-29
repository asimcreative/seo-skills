#!/usr/bin/env node
// Lists queries whose CTR is low compared with the same site's other queries at a similar position.
// Usage: node ctr-opportunities.mjs Queries.csv [minImpressions=100] [ratio=0.5]
// Input: a Search Console Performance export (CSV) with query, clicks, impressions and position columns.
import { readFileSync } from 'node:fs';

const [file, minArg, ratioArg] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node ctr-opportunities.mjs Queries.csv [minImpressions=100] [ratio=0.5]');
  process.exit(1);
}
const minImpressions = Number(minArg ?? 100);
const ratio = Number(ratioArg ?? 0.5);

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

const rows = parseCsv(readFileSync(file, 'utf8').replace(/^﻿/, ''));
const header = rows.shift().map((h) => h.toLowerCase());
const col = (pattern) => header.findIndex((h) => pattern.test(h));
const idx = { query: Math.max(0, col(/quer/)), clicks: col(/click/), impressions: col(/impression/), position: col(/position/) };
for (const [key, value] of Object.entries(idx)) {
  if (value < 0) {
    console.error(`Could not find a ${key} column. Headers: ${header.join(', ')}`);
    process.exit(1);
  }
}

const num = (v) => Number(String(v).replace(/[,%\s]/g, ''));
const data = rows.map((r) => {
  const clicks = num(r[idx.clicks]);
  const impressions = num(r[idx.impressions]);
  return { query: r[idx.query], clicks, impressions, position: num(r[idx.position]), ctr: impressions ? clicks / impressions : 0 };
}).filter((d) => d.impressions > 0 && Number.isFinite(d.position));

const bands = [[1, 2], [2, 3], [3, 4], [4, 6], [6, 8], [8, 10.5]];
const bandOf = (p) => bands.findIndex(([lo, hi]) => p >= lo && p < hi);
const median = (values) => {
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

const baseline = bands.map((_, b) => {
  const inBand = data.filter((d) => bandOf(d.position) === b && d.impressions >= minImpressions);
  return inBand.length >= 5 ? median(inBand.map((d) => d.ctr)) : null;
});

const pct = (x) => `${(x * 100).toFixed(1)}%`;
const found = data
  .map((d) => ({ ...d, band: bandOf(d.position) }))
  .filter((d) => d.band >= 0 && baseline[d.band] !== null && d.impressions >= minImpressions && d.ctr < baseline[d.band] * ratio)
  .map((d) => ({ ...d, missed: Math.round((baseline[d.band] - d.ctr) * d.impressions) }))
  .sort((a, b) => b.missed - a.missed);

console.log('Site baseline (median CTR by position band, queries with enough impressions):');
bands.forEach(([lo, hi], b) => console.log(`  position ${lo} to ${hi}: ${baseline[b] === null ? 'too few queries' : pct(baseline[b])}`));
console.log(`\n${found.length} queries below ${ratio * 100}% of their band's median CTR, with at least ${minImpressions} impressions:\n`);
console.log('missed clicks | impressions | ctr | position | query');
for (const d of found) console.log(`${d.missed} | ${d.impressions} | ${pct(d.ctr)} | ${d.position.toFixed(1)} | ${d.query}`);
console.log('\nMissed clicks is a rough estimate against this site\'s own median, not a forecast.');
