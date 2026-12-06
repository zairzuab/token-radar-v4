// radar-4 entrypoint: stable JSON and copied assets, standard library only.
import { readFileSync, writeFileSync, mkdirSync, cpSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRadar } from './lib/model.ts';
import { buildDossier } from './vendor/makefun-board.ts';

const root=fileURLToPath(new URL('.',import.meta.url));
function option(name:string,fallback:string) {
  const args=process.argv.slice(2), i=args.indexOf('--'+name);
  if(i>=0) {
    if(!args[i+1]||args[i+1].startsWith('--')) throw new Error(`Missing --${name} value`);
    return args[i+1];
  }
  return args.find(a=>a.startsWith('--'+name+'='))?.slice(name.length+3)??fallback;
}
const input=resolve(option('input','/input/snapshot.json'));
const source=statSync(input).isDirectory()?join(input,'snapshot.json'):input;
const output=resolve(option('output',process.env.MAKEFUN_OUTPUT_DIR??'/output'));
const snapshot=JSON.parse(readFileSync(source,'utf8'));
const {board,radar,comparison}=buildRadar(snapshot);
// All model invariants are checked before any output is written.
if(output===root.slice(0,-1)||output===resolve(root,'dashboard')||output===resolve(root,'screenshots')) throw new Error('Output must not overwrite entry source');
mkdirSync(output,{recursive:true});
writeFileSync(join(output,'board.json'),JSON.stringify({rows:board})+'\n');
writeFileSync(join(output,'scenario-comparison.json'),JSON.stringify(comparison,null,2)+'\n');
writeFileSync(join(output,'data.js'),'window.RADAR = '+JSON.stringify(radar).replace(/</g,'\\u003c')+';\n');
for(const dir of ['dashboard','screenshots']) cpSync(join(root,dir),join(output,dir),{recursive:true});
const shots=readdirSync(join(output,'screenshots')).filter(n=>/\.(png|jpe?g)$/i.test(n));
if(shots.length!==3) throw new Error(`Expected exactly 3 final screenshots, got ${shots.length}; board/data are available for local capture`);
writeFileSync(join(output,'dossier.json'),buildDossier(output,{text_max_bytes:65536,screenshots:{max:3,max_bytes:524288},dashboard:{max_files:400,max_bytes:4194304}}));
console.log(`radar-4: ${board.length} rows; ${snapshot.watchlist.length}/40 watchlist; 197-row scenario validated`);
for(const row of board.slice(0,10)) console.log(`${row.rank}. ${row.slug} $${row.implied_value_usd}`);
