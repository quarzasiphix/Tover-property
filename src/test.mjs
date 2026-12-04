import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {brands,services} from './brands.mjs';
let count=0;
for(const [key,b] of Object.entries(brands)){
 const root=new URL(`../dist/${key}/`,import.meta.url);const html=await readFile(new URL('index.html',root),'utf8');
 assert(html.includes(b.name));assert(html.includes('lang="pl"'));assert(html.includes('name="robots" content="noindex,follow"')===!b.domain);
 for(const k of b.services){const s=services[k];assert(html.includes(`href="${s.slug}/"`));const detail=await readFile(new URL(`${s.slug}/index.html`,root),'utf8');assert(detail.includes(s.name));count++;}
 for(const k of b.proposed){assert(!html.includes(`href="${services[k].slug}/"`));}
 for(const p of ['dla-administracji/index.html','index.md','index.json','robots.txt'])await access(new URL(p,root));
 if(b.email)assert(html.includes(`mailto:${b.email}`));if(b.phone)assert(html.includes(`tel:${b.phone}`));
 const data=JSON.parse(await readFile(new URL('index.json',root),'utf8'));assert.equal(data.services.length,b.services.length);
}
assert(!brands['aldek-budowlane'].phone||brands['aldek-budowlane'].phone!==brands['servis-kamienica'].phone);
console.log(`Passed checks for both brands and ${count} service pages.`);

const {aldekCatalogue}=await import('./aldek-catalogue.mjs');
const aldekRoot=new URL('../dist/aldek-budowlane/',import.meta.url);
const homepage=await readFile(new URL('index.html',aldekRoot),'utf8');
assert.equal(new Set(aldekCatalogue.map(s=>s.slug)).size,aldekCatalogue.length);
for(const s of aldekCatalogue){assert(homepage.includes('uslugi/'+s.slug+'/'));await access(new URL('uslugi/'+s.slug+'/index.html',aldekRoot));}
const idx=JSON.parse(await readFile(new URL('index.json',aldekRoot),'utf8'));assert.equal(idx.catalogue.length,aldekCatalogue.length);
console.log('Verified '+aldekCatalogue.length+' individual Aldek pages.');
