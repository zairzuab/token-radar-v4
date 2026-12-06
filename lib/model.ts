// radar-4: frozen snapshot valuation; no network, clock, breadth or name premium.
export const MODEL = {
  growth_weight:0.6, growth_floor:-50, growth_cap:150, growth_dampen_at:25,
  momentum_weight:0.3, momentum_floor:-30, momentum_cap:60,
  risk_threshold:-20, risk_per_point:0.005, risk_min:0.85,
  maturity_floor:0.6, maturity_range:0.4, maturity_halflife:730, unknown_age_days:365,
  shrink_k:5, cat_multiple_min:0.05, cat_multiple_max:1.00,
  global_multiple:0.2138, overall_growth_median:-6.8243
};
// [frozen multiple, positive-mcap category n, sector, sector median].
export const CALIBRATION = {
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
export const GROWTH_MEDIANS = {'Basis Trading':1.19,'Bridge':-10.51,'CDP':-8.68,'CEX':-9.17,'Canonical Bridge':-7.87,'Chain':-7.03,'Derivatives':-1.33,'Dexs':-3.94,'Farm':-3.13,'Lending':-4.92,'Liquid Restaking':-13.66,'Liquid Staking':-11.51,'Liquidity Manager':-7.72,'Onchain Capital Allocator':-4.68,'RWA':0.01,'Risk Curators':-6.16,'Staking Pool':-8.70,'Yield':-1.44,'Yield Aggregator':-3.49};
export const EXCLUDED = ['sentora-curator','polymarket-international','cian-yield-layer','defi-saver-asset-management','mellow-core','bitfi-basis','figure-markets-prime','theo-network-thusd','figure-markets-exchange','extended-perps','avant-avusd','stellar-defi-hub','loopscale-lending','ipor-fusion','arcus-perps','usdcx','solv-strategies','azverse-perps','nado-spot'];
export const DISCLAIMER = "These steps are suggested research and experimentation, not verified protocol features. Check the protocol's official documentation before acting. Capital figures are illustrative estimates for sizing a position, not the protocol's requirements. Farming does not guarantee an airdrop or any reward.";
export const cmp = (a:string,b:string) => a < b ? -1 : a > b ? 1 : 0;
const clamp = (x:number,a:number,b:number) => Math.max(a,Math.min(b,x));
export const preToken = (p:any) => p.mcap_usd === null && p.gecko_id === null && p.symbol === null;
export const versioned = (p:any) => /\s(V\d+(\.\d+)?|v\d+(\.\d+)?|\d+\.\d+)$/.test(p.name);
export function rankable(p:any) {
  return preToken(p) && !['Bridge','Canonical Bridge','Liquid Staking','Liquid Restaking','Restaked BTC','CEX'].includes(p.category)
    && !versioned(p) && !/\b(wrapped|staked|staking)\b/i.test(p.name)
    && !/^(Binance|Coinbase|Bybit|Kraken|Bitget|OKX|Bitfinex|Gemini)/i.test(p.name);
}
export function factors(p:any,asOf:string) {
  const m=MODEL, c=CALIBRATION[p.category] ?? [m.global_multiple,0,'unknown',m.global_multiple];
  const rawGrowth=p.change_7d ?? 0, growthPct=clamp(rawGrowth,m.growth_floor,m.growth_cap);
  const growthEff=growthPct<=m.growth_dampen_at ? growthPct : 25+25*Math.sqrt((growthPct-25)/(150-25));
  const catGrowthMed=GROWTH_MEDIANS[p.category] ?? m.overall_growth_median;
  const momPct=p.change_7d===null ? 0 : clamp(rawGrowth-catGrowthMed,m.momentum_floor,m.momentum_cap);
  const age=p.listed_at===null ? m.unknown_age_days : (Date.parse(asOf+'T00:00:00Z')-Date.parse(p.listed_at+'T00:00:00Z'))/86400000;
  return {catMultiple:Number(c[0]),n:Number(c[1]),sector:c[2],sectorMedian:c[3],rawGrowth,growthPct,growthEff,catGrowthMed,momPct,age,
    growthMult:1+(growthEff/100)*m.growth_weight,
    momentumMult:1+(momPct/100)*m.momentum_weight,
    riskMult:rawGrowth>=m.risk_threshold ? 1 : Math.max(m.risk_min,1-m.risk_per_point*(m.risk_threshold-rawGrowth)),
    maturityMult:m.maturity_floor+m.maturity_range*(1-Math.exp(-Math.max(age,0)/m.maturity_halflife))};
}
// Every board/scenario category is explicit; unknown branches fail closed.
export function categoryAction(p:any,capital:number) {
  const x='$'+capital, n=p.name, c=p.chains[0];
  switch(p.category) {
    case 'Lending': case 'CDP': case 'Collateral Markets': case 'Collateral Management': case 'Uncollateralized Lending': case 'Interest Rate Derivatives':
      return `Supply ${x} of USDC to ${n} on ${c} and keep the position open.`;
    case 'Dexs': return `Provide ${x} of liquidity to ${n}'s main pool on ${c} and keep the position open.`;
    case 'Derivatives': return `Deposit ${x} of USDC as margin on ${n} and open one small hedge.`;
    case 'Basis Trading': return `Deposit ${x} of USDC as margin on ${n} and open one small basis position.`;
    case 'Yield': case 'Yield Aggregator': case 'Leveraged Farming': case 'Liquidity Manager': case 'Farm':
      return `Deposit ${x} of USDC into ${n}'s main vault on ${c} and keep the shares.`;
    case 'RWA': return `Mint ${x} of the protocol's yield asset on ${c} and hold it.`;
    case 'Risk Curators': case 'Onchain Capital Allocator': case 'Indexes': return `Deposit ${x} into a ${n} vault on ${c} and keep the shares.`;
    case 'Chain': case 'Anchor BTC': case 'Decentralized BTC': return `Move ${x} of USDC onto ${c} and use it in ${n}'s main app.`;
    case 'Staking Pool': case 'Restaking': return `Stake ${x} of the chain's staking asset through ${n} and keep the receipt.`;
    case 'CeDeFi': return `Deposit ${x} of USDC into ${n}'s custodial vault on ${c} and keep the position open.`;
    case 'Dual-Token Stablecoin': case 'Stablecoin Wrapper': return `Mint or deposit ${x} of the stable asset through ${n} on ${c}.`;
    case 'Insurance': return `Buy ${x} of cover from ${n} on ${c} and keep the policy.`;
    case 'Payments': return `Send ${x} through ${n} on ${c} and keep a record of the payment.`;
    case 'Governance Incentives': return `Deposit ${x} of USDC into ${n} on ${c} and vote once on a governance proposal.`;
    case 'Crypto Card Issuer': return `Load ${x} onto a ${n} card on ${c} and spend once from it.`;
    case 'Prediction Market': return `Fund ${x} and place one market position on ${n}.`;
    case 'CDP Manager': case 'OTC Marketplace': return `Deposit ${x} of USDC into ${n} on ${c} and keep the position open.`;
    default: throw new Error(`No farm branch for ${p.category}`);
  }
}
export function farmPlan(p:any,age:number) {
  const capital=p.tvl_usd>=5e9 ? 250 : p.tvl_usd>=1e9 ? 150 : p.tvl_usd>=1e8 ? 100 : 50;
  const days=p.listed_at===null ? 30 : age<180 ? 60 : age<365 ? 45 : 30;
  const steps=[
    'Create a fresh wallet, record its seed offline and fund gas only. Cost: under $3 gas. Time: 5 min.',
    "VERIFY — read the protocol's official documentation to confirm the action in step 3 exists, what it requires, and whether any points or airdrop programme is live. This plan is a suggestion for research, not a verified feature. Cost: no fee to read. Time: 15 min.",
    categoryAction(p,capital)+` Cost: $${capital} of capital (illustrative estimate) and about $4-$8 of gas. Time: 15 min to set up. `+DISCLAIMER,
    'If official docs support it, perform one qualifying action each week; otherwise stop. Cost: about $2 gas/week. Time: 10 min/week.',
    `Hold at least ${days} days only if the verified action is suitable. Cost: the $${capital} stays in the position. Time: ${days} days. `+DISCLAIMER,
    "Check for claims only from the protocol's own published link, never pay to claim. Cost: no fee to check. Time: 10 min.",
    'Keep a farm log of dates, transaction IDs, fees and documentation checked. Cost: nothing but the log. Time: 5 min.'
  ];
  return {capital,hold_days:days,farm_steps:steps};
}
export function score(p:any,asOf:string,watch:Set<string>) {
  const f=factors(p,asOf), flags=[];
  if(p.change_7d===null) flags.push('growth unknown');
  if(p.listed_at===null) flags.push('age unknown');
  if(f.n<3) flags.push(`thin category (n=${f.n})`);
  if(p.category===null) flags.push('category unknown');
  const missing=Number(p.change_7d===null)+Number(p.listed_at===null)+Number(f.n<3);
  return {...p,watchlist:watch.has(p.slug),token_status:'records no token',factors:f,flags,
    confidence:f.n===0||missing>=2?'Low':missing===1?'Medium':'High',
    implied_value_usd:Math.max(1,Math.round(p.tvl_usd*f.catMultiple*f.growthMult*f.momentumMult*f.riskMult*f.maturityMult)),
    ...farmPlan(p,f.age)};
}
export function ranked(rows:any[]) {
  return rows.sort((a,b)=>b.implied_value_usd-a.implied_value_usd||cmp(a.slug,b.slug)).map((r,i)=>({...r,rank:i+1}));
}
export function validate(rows:any[],snapshot:any,count:number) {
  if(rows.length!==count) throw new Error(`Expected ${count} rows, got ${rows.length}`);
  const slugs=new Set(rows.map(r=>r.slug)), known=new Set(snapshot.protocols.map(p=>p.slug));
  if(slugs.size!==count||snapshot.watchlist.length!==40||snapshot.watchlist.some(s=>!slugs.has(s))) throw new Error('Slug/coverage invariant');
  rows.forEach((r,i)=>{
    if(!known.has(r.slug)||r.rank!==i+1||!Number.isSafeInteger(r.implied_value_usd)||r.implied_value_usd<1||r.implied_value_usd>1e14||i>0&&rows[i-1].implied_value_usd<r.implied_value_usd) throw new Error('Ranking invariant');
    if(r.farm_steps.length!==7||r.farm_steps.some(s=>typeof s!=='string'||s.trim().length<20||s.trim().length>600||!s.includes('Cost:')||!s.includes('Time:'))) throw new Error(`Farm invariant: ${r.slug}`);
  });
  if(new Set(rows.map(r=>r.implied_value_usd)).size<2) throw new Error('All equal');
}
export function buildRadar(snapshot:any) {
  const watch=new Set<string>(snapshot.watchlist);
  const early=snapshot.protocols.filter(p=>p.tvl_usd<snapshot.floor_usd&&rankable(p));
  if(early.length!==138) throw new Error(`Expected 138 early rows, got ${early.length}`);
  const board=ranked(snapshot.protocols.filter(p=>watch.has(p.slug)||early.some(e=>e.slug===p.slug)).map(p=>score(p,snapshot.as_of,watch)));
  validate(board,snapshot,178);
  const additions=EXCLUDED.map(slug=>{
    const p=snapshot.protocols.find(p=>p.slug===slug);
    if(!p||!preToken(p)||p.tvl_usd<snapshot.floor_usd||watch.has(slug)) throw new Error(`Scenario source invariant ${slug}`);
    return score(p,snapshot.as_of,watch);
  });
  const scenario=ranked([...board,...additions]);
  validate(scenario,snapshot,197);
  const summary=r=>({slug:r.slug,rank:r.rank,implied_value_usd:r.implied_value_usd});
  const excluded=scenario.filter(r=>EXCLUDED.includes(r.slug));
  const shifts=board.map(r=>scenario.find(s=>s.slug===r.slug).rank-r.rank).sort((a,b)=>a-b);
  const comparison={primary_rows:178,scenario_rows:197,primary_top10:board.slice(0,10).map(summary),scenario_top10:scenario.slice(0,10).map(summary),excluded:excluded.map(summary),
    watchlist_coverage:{primary:board.filter(r=>r.watchlist).length,scenario:scenario.filter(r=>r.watchlist).length,total:40},
    common_rank_shift:{median:(shifts[88]+shifts[89])/2,max:Math.max(...shifts)},
    watchlist_top40:{primary:board.slice(0,40).filter(r=>r.watchlist).length,scenario:scenario.slice(0,40).filter(r=>r.watchlist).length},
    added_in_top:{top10:excluded.filter(r=>r.rank<=10).length,top20:excluded.filter(r=>r.rank<=20).length,top40:excluded.filter(r=>r.rank<=40).length}};
  const live=snapshot.protocols.filter(p=>!preToken(p)&&p.mcap_usd>0).sort((a,b)=>b.mcap_usd-a.mcap_usd||cmp(a.slug,b.slug)).slice(0,24);
  const otherExclusions=snapshot.protocols.filter(p=>preToken(p)&&p.tvl_usd>=snapshot.floor_usd&&!watch.has(p.slug)&&!EXCLUDED.includes(p.slug)).map(p=>({...p,reason:versioned(p)?'Versioned name: existing protocol version':'Bridge / staking / CEX category: not treated as an independent launch'}));
  const comparables=snapshot.protocols.filter(p=>p.mcap_usd>0&&p.tvl_usd>0);
  if(comparables.length!==128||otherExclusions.length!==73) throw new Error('Calibration/exclusion accounting invariant');
  return {board,comparison,radar:{as_of:snapshot.as_of,rows:board,live,excluded,otherExclusions,comparables,comparison}};
}
