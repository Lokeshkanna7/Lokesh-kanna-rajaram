import { mkdirSync, writeFileSync } from 'node:fs';
import { buildPage, routes } from '../src/render.js';
import { profile } from '../src/profile.js';

const previewBase = process.argv.includes('--dev') ? '/' : '/Lokesh-kanna-rajaram/';
for (const {path,...page} of routes()) {
  if (!path) continue;
  mkdirSync(path,{recursive:true});
  writeFileSync(path+'index.html',buildPage({...page,base:previewBase}));
}
writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes().map(({path})=>`<url><loc>${profile.site+path}</loc></url>`).join('')+'</urlset>\n');
writeFileSync('public/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${profile.site}sitemap.xml\n`);
