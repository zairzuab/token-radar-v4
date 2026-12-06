'use strict';
// These literals are part of the dossier, not hidden in generated data.js.
const MODEL = {
  growth_weight:0.6, growth_floor:-50, growth_cap:150, growth_dampen_at:25,
  momentum_weight:0.3, momentum_floor:-30, momentum_cap:60,
  risk_threshold:-20, risk_per_point:0.005, risk_min:0.85,
  maturity_floor:0.6, maturity_range:0.4, maturity_halflife:730, unknown_age_days:365,
  shrink_k:5, cat_multiple_min:0.05, cat_multiple_max:1.00,
  global_multiple:0.2138, overall_growth_median:-6.8243
};
// [multiple, category n, sector, sector median] — 53 frozen categories.
const CALIBRATION = {
  'AI Agents':[0.9286,2,'infrastructure',0.9286],
  'Algo-Stables':[0.2398,0,'rwa-realworld',0.2398],
  'Anchor BTC':[0.9286,0,'infrastructure',0.9286],
  'Basis Trading':[0.8464,7,'trading-markets',1.1152],
  'Bridge':[0.6117,6,'bridges',0.6776],
  'CDP':[0.1686,3,'lending-credit',0.1686],
  'CDP Manager':[0.1686,0,'lending-credit',0.1686],
  'CEX':[0.0748,9,'centralized',0.0748],
  'Canonical Bridge':[0.7199,8,'bridges',0.6776],
  'CeDeFi':[0.0748,0,'centralized',0.0748],
  'Chain':[0.9286,1,'infrastructure',0.9286],
  'Collateral Management':[0.1686,1,'lending-credit',0.1686],
  'Collateral Markets':[0.1686,0,'lending-credit',0.1686],
  'Cross Chain Bridge':[0.9189,4,'bridges',0.6776],
  'Crypto Card Issuer':[0.9286,0,'infrastructure',0.9286],
  'DOR':[0.9286,1,'infrastructure',0.9286],
  'Decentralized AI':[0.9286,1,'infrastructure',0.9286],
  'Decentralized BTC':[0.9286,0,'infrastructure',0.9286],
  'Derivatives':[1.0000,2,'trading-markets',1.1152],
  'Dexs':[0.5839,11,'trading-markets',1.1152],
  'Dual-Token Stablecoin':[0.2398,1,'rwa-realworld',0.2398],
  'Farm':[0.1725,0,'yield',0.1725],
  'Governance Incentives':[0.1399,0,'other',0.1399],
  'Indexes':[0.1176,3,'capital-allocation',0.0996],
  'Insurance':[0.1399,0,'other',0.1399],
  'Interest Rate Derivatives':[0.1686,0,'lending-credit',0.1686],
  'Launchpad':[0.1399,1,'other',0.1399],
  'Lending':[0.1414,15,'lending-credit',0.1686],
  'Leveraged Farming':[0.1725,1,'yield',0.1725],
  'Liquid Restaking':[0.0500,2,'staking',0.0324],
  'Liquid Staking':[0.0500,9,'staking',0.0324],
  'Liquidity Manager':[0.1725,1,'yield',0.1725],
  'NFT Marketplace':[1.0000,1,'trading-markets',1.1152],
  'OTC Marketplace':[0.0748,0,'centralized',0.0748],
  'Onchain Capital Allocator':[0.0996,2,'capital-allocation',0.0996],
  'Options':[1.0000,1,'trading-markets',1.1152],
  'Options Vault':[1.0000,0,'trading-markets',1.1152],
  'Payments':[0.1399,2,'other',0.1399],
  'Prediction Market':[1.0000,1,'trading-markets',1.1152],
  'Privacy':[0.9438,3,'infrastructure',0.9286],
  'RWA':[0.2623,9,'rwa-realworld',0.2398],
  'Reserve Currency':[0.2398,0,'rwa-realworld',0.2398],
  'Restaked BTC':[0.9286,0,'infrastructure',0.9286],
  'Restaking':[0.0500,2,'staking',0.0324],
  'Risk Curators':[0.0996,1,'capital-allocation',0.0996],
  'Stablecoin Issuer':[0.2398,0,'rwa-realworld',0.2398],
  'Stablecoin Wrapper':[0.2398,0,'rwa-realworld',0.2398],
  'Staking Pool':[0.0500,2,'staking',0.0324],
  'Synthetics':[1.0000,0,'trading-markets',1.1152],
  'Token Locker':[0.2398,2,'rwa-realworld',0.2398],
  'Uncollateralized Lending':[0.1686,0,'lending-credit',0.1686],
  'Yield':[0.1846,9,'yield',0.1725],
  'Yield Aggregator':[0.1629,4,'yield',0.1725]
};
const GROWTH_MEDIANS = {'Basis Trading':1.19,'Bridge':-10.51,'CDP':-8.68,'CEX':-9.17,'Canonical Bridge':-7.87,'Chain':-7.03,'Derivatives':-1.33,'Dexs':-3.94,'Farm':-3.13,'Lending':-4.92,'Liquid Restaking':-13.66,'Liquid Staking':-11.51,'Liquidity Manager':-7.72,'Onchain Capital Allocator':-4.68,'RWA':0.01,'Risk Curators':-6.16,'Staking Pool':-8.70,'Yield':-1.44,'Yield Aggregator':-3.49};
const SECTORS = {
  'lending-credit':[19,0.1686,'Credit intermediation; fees on loans, not ownership of deposits.'],
  'trading-markets':[23,1.1152,'Trading fees depend on volume, not just deposited assets.'],
  'yield':[15,0.1725,'Management fees capture part of generated yield.'],
  'staking':[15,0.0324,'Staking/restaking fees and asset receipts; low observed ratio, floor binds.'],
  'bridges':[18,0.6776,'Cross-chain transfers and bridging fees.'],
  'capital-allocation':[6,0.0996,'Management/performance fees on allocated assets; thin but relevant prior.'],
  'rwa-realworld':[12,0.2398,'Asset-backed and stable-value claims; heterogeneous token rights.'],
  'infrastructure':[8,0.9286,'Native network/service assets. Least tight grouping: chains, AI, privacy and cards differ.'],
  'centralized':[9,0.0748,'Custodial operations; equity value is not necessarily captured by tokens.'],
  'other':[3,0.1399,'Residual, no shared economics; a weak prior, not a coherent industry.']
};
const DISCLAIMER = "These steps are suggested research and experimentation, not verified protocol features. Check the protocol's official documentation before acting. Capital figures are illustrative estimates for sizing a position, not the protocol's requirements. Farming does not guarantee an airdrop or any reward.";
const $=id=>document.getElementById(id);
const esc=v=>String(v??'unknown').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const money=n=>'$'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
const compact=n=>'$'+(n>=1e9?(n/1e9).toFixed(2)+'B':n>=1e6?(n/1e6).toFixed(2)+'M':(n/1e3).toFixed(0)+'K');
const pct=n=>n===null?'unknown':(n>0?'+':'')+n.toFixed(2)+'%';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const DATA=window.RADAR;
if(!DATA) throw new Error('Missing ../data.js: run main.ts before opening this page');
function calculate(p) {
  const m=MODEL,c=CALIBRATION[p.category]??[m.global_multiple,0,'unknown',m.global_multiple];
  const raw=p.change_7d??0,gp=clamp(raw,m.growth_floor,m.growth_cap);
  const eff=gp<=m.growth_dampen_at?gp:25+25*Math.sqrt((gp-25)/(150-25));
  const med=GROWTH_MEDIANS[p.category]??m.overall_growth_median;
  const mom=p.change_7d===null?0:clamp(raw-med,m.momentum_floor,m.momentum_cap);
  const age=p.listed_at===null?m.unknown_age_days:(Date.parse(DATA.as_of+'T00:00:00Z')-Date.parse(p.listed_at+'T00:00:00Z'))/86400000;
  const g=1+(eff/100)*m.growth_weight,mo=1+(mom/100)*m.momentum_weight;
  const risk=raw>=m.risk_threshold?1:Math.max(m.risk_min,1-m.risk_per_point*(m.risk_threshold-raw));
  const maturity=m.maturity_floor+m.maturity_range*(1-Math.exp(-Math.max(age,0)/m.maturity_halflife));
  return {cat:Number(c[0]),n:c[1],sector:c[2],prior:c[3],raw,gp,eff,med,mom,age,g,mo,risk,maturity,value:Math.max(1,Math.round(p.tvl_usd*Number(c[0])*g*mo*risk*maturity))};
}
function modelPanel() {
  $('model-summary').innerHTML='<div class="formula">Implied $ = max(1, round(TVL × category multiple × growth × momentum × risk × maturity))</div><p class="model-copy">Growth: 1 + 0.6 × effective 7d / 100 (−50…150; √ dampening above 25). Momentum: 1 + 0.3 × relative 7d / 100 (−30…60). Risk: below −20, −0.005/point, floor 0.85. Maturity: 0.6 + 0.4 × (1 − exp(−age/730)). No chain-breadth premium.</p><p class="model-copy">Category n ≥ 3: (n × category median + 5 × sector median) / (n + 5); otherwise sector median. Clamp 0.05…1.00, round 4 decimals. Global prior 0.2138 from 128 positive-cap comparables. Confidence describes data quality; it never changes the score.</p>';
  const catRows=Object.entries(CALIBRATION).map(([k,c])=>`<tr><td>${esc(k)}</td><td class="num">${c[0].toFixed(4)}</td><td class="num">${c[1]}</td><td>${esc(c[2])}</td><td class="num">${c[3].toFixed(4)}</td></tr>`).join('');
  $('model-tables').innerHTML=`<p>Missing growth → 0 and neutral momentum. Missing age → 365 days. Thin category → sector prior. Growth peers need n ≥ 3; fallback −6.8243% (340 reported pre-token observations). Tracking date is not verified launch age. 144 caps reported = 128 positive + 15 zero + 1 negative; only positive ratios used.</p><div class="constant-grid">${Object.entries(MODEL).map(([k,v])=>`<div>${esc(k)} = ${v}</div>`).join('')}</div><div class="model-grid"><div><h3>Frozen category calibration</h3><table><thead><tr><th>Category</th><th>Multiple</th><th>n</th><th>Sector</th><th>Prior</th></tr></thead><tbody>${catRows}</tbody></table></div><div><h3>Sector evidence &amp; rationale</h3>${Object.entries(SECTORS).map(([k,s])=>`<p><b>${esc(k)} · n=${s[0]} · median ${s[1]}</b><br>${esc(s[2])}<br><small>${esc(Object.keys(CALIBRATION).filter(c=>CALIBRATION[c][2]===k).join(', '))}</small></p>`).join('')}<h3>Pre-token growth medians</h3>${Object.entries(GROWTH_MEDIANS).map(([k,v])=>`<div>${esc(k)}: ${v}%</div>`).join('')}</div></div>`;
}
const defaults={q:'',category:'',chain:'',sort:'value',tab:'pre',watch:false,excluded:false,detail:''};
let state={...defaults};
function readHash() {
  const p=new URLSearchParams(location.hash.slice(1));
  state={...defaults,q:p.get('q')??'',category:p.get('category')??'',chain:p.get('chain')??'',sort:p.get('sort')??'value',tab:p.get('tab')==='live'?'live':'pre',watch:p.get('watch')==='1',excluded:p.get('excluded')==='1',detail:p.get('detail')??''};
}
function saveHash() {
  const p=new URLSearchParams();
  Object.entries(state).forEach(([k,v])=>{if(v!==defaults[k])p.set(k,typeof v==='boolean'?'1':v);});
  history.replaceState(null,'','#'+p.toString());
}
function syncControls() {
  $('search').value=state.q;['category','chain','sort'].forEach(k=>$(k).value=state[k]);
  $('watch').checked=state.watch;$('excluded').checked=state.excluded;
  $('pre').classList.toggle('active',state.tab==='pre');$('live').classList.toggle('active',state.tab==='live');
  $('pre').setAttribute('aria-pressed',String(state.tab==='pre'));$('live').setAttribute('aria-pressed',String(state.tab==='live'));
}
function filteredRows() {
  const live=state.tab==='live';
  const rows=(live?DATA.live:DATA.rows).filter(r=>(!state.watch||r.watchlist)&&(!state.category||r.category===state.category)&&(!state.chain||r.chains.includes(state.chain))&&[r.name,r.slug,r.category,...r.chains].join(' ').toLowerCase().includes(state.q.toLowerCase()));
  return rows.sort((a,b)=>{
    let d=0;
    if(state.sort==='name') d=cmp(a.name,b.name);
    else if(state.sort==='tvl') d=b.tvl_usd-a.tvl_usd;
    else if(state.sort==='growth') d=(b.change_7d??-Infinity)-(a.change_7d??-Infinity);
    else if(state.sort==='age') d=calculate(b).age-calculate(a).age;
    else d=live?b.mcap_usd-a.mcap_usd:b.implied_value_usd-a.implied_value_usd;
    return d||cmp(a.slug,b.slug);
  });
}
function render() {
  syncControls();
  const rows=filteredRows(),live=state.tab==='live';
  $('count').textContent=`${rows.length} / ${live?24:178} protocols`;
  $('columns').innerHTML=`<tr><th>Rank</th><th>Protocol / category / chains</th><th class="num">TVL</th><th class="num">7d growth</th><th class="num">Age</th><th class="num">${live?'Market cap':'Implied value'}</th><th>${live?'Mcap / TVL':'Confidence'}</th><th>Token status</th></tr>`;
  $('rows').innerHTML=rows.map(r=>{
    const value=live?r.mcap_usd:r.implied_value_usd,age=r.listed_at===null?'unknown':calculate(r).age+'d';
    const rank=live?DATA.live.findIndex(p=>p.slug===r.slug)+1:r.rank;
    return `<tr data-slug="${esc(r.slug)}"><td>${String(rank).padStart(2,'0')}</td><td><button class="protocol" data-open="${esc(r.slug)}">${esc(r.name)}</button>${r.watchlist?'<span class="watch-star" title="House watchlist">◇</span>':''}<span class="sub">${esc(r.category)} · ${esc(r.chains.slice(0,3).join(', '))}${r.chains.length>3?' +'+(r.chains.length-3):''}</span></td><td class="num">${compact(r.tvl_usd)}</td><td class="num">${pct(r.change_7d)}</td><td class="num">${age}</td><td class="num value" title="${money(value)}">${money(value)}${live?'':`<div class="bar"><i style="width:${Math.max(1,value/DATA.rows[0].implied_value_usd*100)}%"></i></div>`}</td><td>${live?(r.mcap_usd/r.tvl_usd).toFixed(4)+'×':`<span class="pill">${r.confidence}</span>`}</td><td>${live?'token recorded':'records no token'}</td></tr>`;
  }).join('');
  $('empty').hidden=rows.length!==0;
  $('exclusions').hidden=!state.excluded;
  document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{state.detail=b.dataset.open;saveHash();showDetail();});
  showDetail();
}
function showDetail() {
  const row=[...DATA.rows,...DATA.live].find(r=>r.slug===state.detail),dialog=$('detail');
  if(!row) {if(dialog.open)dialog.close();return;}
  if(!dialog.open)dialog.showModal();
  const r=row,f=calculate(r),live=r.mcap_usd!==null;
  if(live) {
    $('detail-body').innerHTML=`<h2 id="detail-title">${esc(r.name)}</h2><p>Live-token calibration evidence, not a pre-token farm recommendation.</p><div class="formula">${money(r.mcap_usd)} market cap / ${money(r.tvl_usd)} TVL = ${(r.mcap_usd/r.tvl_usd).toFixed(4)}×</div><p>${esc(r.category)} · ${esc(r.chains.join(', '))}</p>`;return;
  }
  const matches=f.value===r.implied_value_usd;
  const peers=DATA.comparables.filter(p=>p.category===r.category);
  $('detail-body').innerHTML=`<h2 id="detail-title">${esc(r.name)}</h2><div class="detail-meta">RANK ${r.rank} / 178 · ${esc(r.category)} · ${esc(r.chains.join(', '))}<br>records no token · ${esc(r.confidence)} confidence · ${r.watchlist?'house watchlist':'below-floor candidate'}</div><div class="detail-numbers"><div><span>IMPLIED VALUE</span><b>${compact(r.implied_value_usd)}</b></div><div><span>TVL</span><b>${compact(r.tvl_usd)}</b></div><div><span>7D GROWTH</span><b>${pct(r.change_7d)}</b></div><div><span>TRACKING AGE</span><b>${r.listed_at===null?'unknown':f.age+' days'}</b></div></div><h3>The full equation · recomputed in your browser</h3><div class="formula equation" id="row-equation">max(1, round(${r.tvl_usd} × ${f.cat.toFixed(4)} × ${f.g.toPrecision(12)} × ${f.mo.toPrecision(12)} × ${f.risk.toPrecision(12)} × ${f.maturity.toPrecision(12)}))<br>= <b>${money(f.value)}</b></div><p class="status-match" id="match" data-match="${matches}">${matches?'MATCH':'MISMATCH'} · board.json ${money(r.implied_value_usd)} · full-precision calculation, displayed factors rounded</p><div class="factor-grid"><div class="factor"><b>Category × ${f.cat.toFixed(4)}</b><span>n=${f.n}; ${esc(f.sector)} median ${f.prior}; ${f.n>=3?'shrunk k=5':'sector fallback, n < 3'}</span></div><div class="factor"><b>Growth × ${f.g.toFixed(8)}</b><span>Raw ${f.raw}%; clamp ${f.gp}%; effective ${f.eff.toFixed(6)}%; weight 0.6</span></div><div class="factor"><b>Momentum × ${f.mo.toFixed(8)}</b><span>Category median ${f.med}%; excess ${f.mom.toFixed(6)}pp; weight 0.3</span></div><div class="factor"><b>Risk × ${f.risk.toFixed(8)}</b><span>Unclamped growth ${f.raw}%; threshold −20; haircut 0.005/point; floor 0.85</span></div><div class="factor"><b>Maturity × ${f.maturity.toFixed(8)}</b><span>0.6 + 0.4 × (1 − exp(−${f.age}/730)); listed ${esc(r.listed_at)}</span></div><div class="factor"><b>Data quality · ${esc(r.confidence)}</b><span>${esc(r.flags.join('; ')||'Growth and tracking date reported; category n ≥ 3')}. Badge is never a multiplier.</span></div></div><h3>Category comparables · ${peers.length} positive-cap observations</h3><div class="comparables">${peers.length?`<table><thead><tr><th>Protocol</th><th>Market cap</th><th>TVL</th><th>Ratio</th></tr></thead><tbody>${peers.map(p=>`<tr><td>${esc(p.name)}</td><td>${compact(p.mcap_usd)}</td><td>${compact(p.tvl_usd)}</td><td class="num">${(p.mcap_usd/p.tvl_usd).toFixed(4)}×</td></tr>`).join('')}</tbody></table>`:'No category observations. Sector prior is used.'}</div><p class="muted">${f.n<3?'Category ratios above are evidence only: n < 3, so their median is NOT used. ':''}Sector pool: n=${SECTORS[f.sector]?.[0]??0}; median ${f.prior}. ${esc(SECTORS[f.sector]?.[2]??'Unknown sector')}</p><h3>Seven-step research plan</h3><p class="model-copy">Illustrative budget: $${r.capital} capital at risk, about $4–$8 setup gas + under $3 wallet gas + $2/week. Active time: 50 min + 10 min/week. Hold: ≥ ${r.hold_days} days. Over ${Math.ceil(r.hold_days/7)} weekly actions: about $${4+2*Math.ceil(r.hold_days/7)}–under $${11+2*Math.ceil(r.hold_days/7)} gas and ${50+10*Math.ceil(r.hold_days/7)} min active; capital is not a fee. Losses, spreads and exit gas are extra.</p><ol class="plans">${r.farm_steps.map((s,i)=>`<li>${i===2?'<span class="suggested">suggested — verify against official docs before acting</span>':''}${esc(s.replace(DISCLAIMER,'').trim())}${s.includes(DISCLAIMER)?`<span class="plan-disclaimer">${esc(DISCLAIMER)}</span>`:''}</li>`).join('')}</ol><p class="disclaimer">${esc(DISCLAIMER)}</p>`;
}
function excludedPanel() {
  const c=DATA.comparison;
  $('scenario-stats').innerHTML=`<p class="formula">19 additions → ${c.added_in_top.top10} in top 10 / ${c.added_in_top.top20} in top 20 / ${c.added_in_top.top40} in top 40. Watchlist top-40: ${c.watchlist_top40.primary} → ${c.watchlist_top40.scenario}. Median / max common-row shift: ${c.common_rank_shift.median} / ${c.common_rank_shift.max} places.</p>`;
  $('excluded-rows').innerHTML=DATA.excluded.map(r=>`<tr data-excluded="${esc(r.slug)}"><td>${esc(r.name)}<span class="sub">${esc(r.slug)} · above floor, absent from house watchlist; independence unverified</span></td><td>${esc(r.category)}</td><td class="num">${money(r.tvl_usd)}</td><td class="num">${r.rank}</td><td class="num">${money(r.implied_value_usd)}</td></tr>`).join('');
  $('other-exclusions').innerHTML='<ul class="other-list">'+DATA.otherExclusions.map(r=>`<li>${esc(r.slug)} · ${esc(r.category)} · ${esc(r.reason)}</li>`).join('')+'</ul><p>Below the floor, 72 more are non-rankable: 58 excluded-category, 9 versioned, 5 staking-name products. Total accounting: 178 ranked + 416 token + 71 category/bridge + 19 documented + 2 versioned + 72 below-floor rejected = 758.</p>';
}
modelPanel();excludedPanel();
$('answer').textContent=`${DATA.rows[0].name} leads at ${compact(DATA.rows[0].implied_value_usd)} implied. Research the action before risking capital.`;
$('disclaimer').textContent=DISCLAIMER;
$('method-notes').innerHTML='<div class="notes-grid"><p><b>Measured vs assumed.</b> TVL, weekly growth, category, chains and tracking date come from the file. Comparables transfer traded-token pricing to pre-token candidates: an assumption, not a tested forecast. Sector grouping, k=5, minimum n=3, caps and weights are chosen priors, not fitted outcomes.</p><p><b>Missingness &amp; confidence.</b> Unknown growth = 0; unknown age = 365. High: both reported and category n ≥ 3. Medium: one missingness/thin-category flag. Low: two flags or n=0. Tracking start proxies age; no token record proves neither a future launch nor token absence.</p><p><b>Sensitivity (pre-build audit, same snapshot).</b> Removing category calibration: Spearman 0.7499, 129/178 move >10 ranks. Removing growth 0.9978; momentum 0.9992; risk 0.9998; maturity 0.9946. Calibration dominates; the other factors are modest adjustments.</p><p><b>Sector choices matter.</b> No sectors: Spearman 0.8138; weak infrastructure/other → global: 0.9749 (Hive and Noble leave top 10); split trading: 0.9994; capital-allocation → credit: 0.9904. Infrastructure is the loosest economic grouping; other is residual. These are sensitivities, not alternative fitted weights.</p></div>';
const all=[...DATA.rows,...DATA.live];
[...new Set(all.map(r=>r.category))].sort(cmp).forEach(v=>$('category').add(new Option(v,v)));
[...new Set(all.flatMap(r=>r.chains))].sort(cmp).forEach(v=>$('chain').add(new Option(v,v)));
$('search').oninput=()=>{state.q=$('search').value;saveHash();render();};
['category','chain','sort'].forEach(k=>$(k).onchange=()=>{state[k]=$(k).value;saveHash();render();});
['watch','excluded'].forEach(k=>$(k).onchange=()=>{state[k]=$(k).checked;saveHash();render();});
['pre','live'].forEach(k=>$(k).onclick=()=>{state.tab=k;state.detail='';state.category='';state.chain='';state.watch=false;saveHash();render();});
$('reset').onclick=()=>{state={...defaults};saveHash();render();};
function closeDetail(){state.detail='';saveHash();if($('detail').open)$('detail').close();}
$('close').onclick=closeDetail;
$('detail').addEventListener('cancel',e=>{e.preventDefault();closeDetail();});
window.addEventListener('hashchange',()=>{readHash();render();});
readHash();render();
// Read-only diagnostics for verifying screenshots and every in-page equation.
window.radarAudit=()=>({visible:filteredRows().length,matches:DATA.rows.every(r=>calculate(r).value===r.implied_value_usd),calibration:CALIBRATION,model:MODEL,top:DATA.rows[0].slug,value:DATA.rows[0].implied_value_usd,state:{...state}});
