import { writeFileSync } from 'node:fs';
import { businessConfig } from '../src/config/business.js';
const paths=['/','/about','/services','/pricing','/gallery','/team','/locations','/contact','/mehendi-artist-in-moradabad','/mehendi-artist-in-bijnor','/mehendi-artist-in-seohara','/mehendi-artist-in-dhampur','/mehendi-artist-in-noorpur','/mehendi-artist-in-nagina'];
const base=businessConfig.websiteDomain.replace(/\/$/,'');
const urls=paths.map(path=>`  <url><loc>${base?base+path:path}</loc></url>`).join('\n');
writeFileSync('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
