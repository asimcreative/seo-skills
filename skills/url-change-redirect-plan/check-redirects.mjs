#!/usr/bin/env node
// Tests a redirect map. Each row: old_url,new_url[,type]. type is 301 (default), 308, 302, 307, 404 or 410.
// Reports status, hop count and the final URL.
// Usage: node check-redirects.mjs redirect-map.csv [delayMs=500]
// Plain CSV: keep commas out of the notes column. Only run this against sites you own or manage.
import { readFileSync } from 'node:fs';

const [file, delayArg] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node check-redirects.mjs redirect-map.csv [delayMs=500]');
  process.exit(1);
}
const delay = Number(delayArg ?? 500);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const lines = readFileSync(file, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim());
const rows = lines
  .map((l) => l.split(',').map((v) => v.trim()))
  .filter(([oldUrl]) => /^https?:\/\//.test(oldUrl));

async function follow(url, maxHops = 10) {
  const hops = [];
  let current = url;
  for (let i = 0; i <= maxHops; i++) {
    const res = await fetch(current, { method: 'GET', redirect: 'manual', headers: { 'user-agent': 'redirect-map-check' } });
    hops.push({ url: current, status: res.status });
    const location = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && location) current = new URL(location, current).href;
    else return hops;
  }
  hops.push({ url: current, status: 'too many redirects' });
  return hops;
}

const strip = (u) => (u ? u.replace(/#.*$/, '') : u);
let problems = 0;
for (const [oldUrl, newUrl, type = ''] of rows) {
  let hops;
  try {
    hops = await follow(oldUrl);
  } catch (e) {
    problems++;
    console.log(`FAIL  ${oldUrl}  request error: ${e.message}`);
    continue;
  }
  const first = hops[0].status;
  const last = hops.at(-1);
  const redirects = hops.length - 1;
  const issues = [];
  const wantsGone = ['404', '410'].includes(type);
  if (wantsGone) {
    if (![404, 410].includes(first)) issues.push(`expected ${type} (or another gone status), got ${first}`);
  } else {
    const temporary = ['302', '307'].includes(type);
    const allowed = temporary ? [302, 307] : [301, 308];
    if (!allowed.includes(first)) issues.push(`first response ${first}, expected ${allowed.join(' or ')}`);
    if (redirects > 1) issues.push(`${redirects} hops, expected 1`);
    if (newUrl && strip(last.url) !== strip(newUrl)) issues.push(`ends at ${last.url}, expected ${newUrl}`);
    if (last.status !== 200) issues.push(`final status ${last.status}`);
  }
  if (issues.length) problems++;
  console.log(`${issues.length ? 'FAIL' : 'ok  '}  ${oldUrl}  ${hops.map((h) => h.status).join(' > ')}${issues.length ? `  (${issues.join('; ')})` : ''}`);
  await sleep(delay);
}
console.log(`\n${rows.length} rows checked, ${problems} with problems.`);
process.exit(problems ? 1 : 0);
