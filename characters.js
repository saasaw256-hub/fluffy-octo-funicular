/*
 * Grand Line Rollers character catalogue.
 * Starts with a curated offline starter roster, then expands from the public
 * One Piece API. API portraits are served by their source host (not bundled
 * locally); the game keeps working with the starter roster if the API is offline.
 */
window.CHARACTERS = [
['Monkey D. Luffy','Transcendent',310000000,680000,'luffy'],['Gol D. Roger','Transcendent',280000000,650000,'roger'],['Joy Boy','Transcendent',420000000,740000,'joyboy'],['Imu','Divine',98000000,290000,'imu'],['Shanks','Divine',82000000,270000,'shanks'],['Whitebeard','Divine',76000000,250000,'whitebeard'],['Rocks D. Xebec','Divine',90000000,280000,'rocks'],['Monkey D. Dragon','Divine',87000000,275000,'dragon'],['Kaido','Godly',24000000,145000,'kaido'],['Big Mom','Godly',22000000,140000,'bigmom'],['Blackbeard','Godly',21000000,138000,'blackbeard'],['Silvers Rayleigh','Godly',18000000,125000,'rayleigh'],['Monkey D. Garp','Godly',19000000,130000,'garp'],['Dracule Mihawk','Godly',17000000,120000,'mihawk'],['Sengoku','Godly',15000000,110000,'sengoku'],['Kozuki Oden','Godly',13000000,100000,'oden'],
['Roronoa Zoro','Secret',4200000,72000,'zoro'],['Sanji','Secret',3900000,70000,'sanji'],['Trafalgar D. Water Law','Secret',4500000,74000,'law'],['Eustass Kid','Secret',3600000,68000,'kid'],['Sabo','Secret',3400000,66000,'sabo'],['Yamato','Secret',3200000,64000,'yamato'],['Boa Hancock','Secret',2900000,61000,'hancock'],['Kuzan','Secret',4800000,75000,'kuzan'],['Borsalino','Secret',4700000,74500,'kizaru'],['Sakazuki','Secret',4900000,75000,'akainu'],['Issho','Secret',3300000,65000,'fujitora'],['Aramaki','Secret',3100000,63000,'ryokugyu'],['Charlotte Katakuri','Secret',2700000,59000,'katakuri'],['King','Secret',2500000,57000,'king'],['Marco','Secret',2300000,55000,'marco'],['Rob Lucci','Godly',6200000,90000,'lucci'],['Enel','Godly',7500000,98000,'enel'],['Doflamingo','Godly',8100000,105000,'doflamingo'],['Crocodile','Godly',5500000,82000,'crocodile'],
['Nico Robin','Mythical',620000,22000,'robin'],['Franky','Mythical',590000,21000,'franky'],['Brook','Mythical',560000,20000,'brook'],['Jinbe','Mythical',720000,24500,'jinbe'],['Nami','Mythical',480000,18000,'nami'],['Usopp','Mythical',390000,15000,'usopp'],['Tony Tony Chopper','Mythical',350000,13000,'chopper'],['Portgas D. Ace','Mythical',700000,24000,'ace'],['Perona','Legendary',210000,8500,'perona'],['Koby','Legendary',190000,7800,'koby'],['Buggy','Legendary',230000,9000,'buggy'],['Shirahoshi','Legendary',160000,6500,'shirahoshi'],['Vivi','Epic',88000,900,'vivi'],['Rebecca','Epic',75000,800,'rebecca'],['Carrot','Epic',92000,950,'carrot'],['Killer','Epic',98000,990,'killer'],['Bepo','Rare',42000,420,'bepo'],['Bon Clay','Rare',35000,350,'bonclay'],['Helmeppo','Rare',18000,180,'helmeppo'],['Kaya','Common',5000,35,'kaya']
].map((c,i)=>({id:'op-curated-'+i,name:c[0],rarity:c[1],power:c[2],income:c[3],portrait:'assets/characters/'+c[4]+'.jpg'}));

(function loadCurated958Catalogue(){
  const API='https://www.onepieceapi.com/api/characters';
  const starter=window.CHARACTERS;
  const key=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  const tiers=[
    {name:'Common',p:[0,10000],i:[0,50]}, {name:'Rare',p:[10000,50000],i:[50,500]},
    {name:'Epic',p:[50000,100000],i:[500,1000]}, {name:'Legendary',p:[100000,250000],i:[1000,10000]},
    {name:'Mythical',p:[250000,750000],i:[10000,25000]}, {name:'Ultra Rare',p:[750000,1000000],i:[25000,50000]},
    {name:'Secret',p:[1000000,5000000],i:[50000,75000]}, {name:'Godly',p:[5000000,25000000],i:[75000,150000]},
    {name:'Divine',p:[25000000,100000000],i:[150000,300000]}, {name:'Transcendent',p:[100000000,500000000],i:[300000,750000]}
  ];
  const featuredNames=[
    'Monkey D. Luffy','Roronoa Zoro','Nami','Usopp','Sanji','Tony Tony Chopper','Nico Robin','Franky','Brook','Jinbe',
    'Gol D. Roger','Portgas D. Ace','Sabo','Monkey D. Dragon','Monkey D. Garp','Joy Boy','Imu','Rocks D. Xebec',
    'Shanks','Edward Newgate','Whitebeard','Kaido','Charlotte Linlin','Big Mom','Marshall D. Teach','Blackbeard',
    'Silvers Rayleigh','Kozuki Oden','Dracule Mihawk','Buggy','Crocodile','Donquixote Doflamingo','Trafalgar D. Water Law',
    'Eustass Kid','Boa Hancock','Yamato','Koby','Sengoku','Sakazuki','Kuzan','Borsalino','Issho','Aramaki',
    'Shiki','Uta','Zephyr','Z','Gild Tesoro','Douglas Bullet','Ain','Binz','Byrnndi World','Gasparde','El Drago',
    'Bear King','Saga','Don Accino','Apoo','Killer','Marco','Katakuri','King','Queen','Jack','Perospero','Dorry','Brogy'
  ].map(key);
  const featuredMovieNames=['Shiki','Uta','Zephyr','Z','Gild Tesoro','Douglas Bullet','Ain','Binz','Byrnndi World','Gasparde','El Drago','Bear King','Saga','Don Accino','Puzzle','Breed','Ganzack','Wapol'];
  const featuredMovie=featuredMovieNames.map(key);
  const generic=/^(marine|navy|pirate|soldier|guard|bandit|citizen|villager|zombie|animal|monkey|crowd|fighter|warrior)\s*(#|\d|[0-9])/i;
  const label=n=>typeof n==='string'?n:(n?.en||n?.romaji||n?.jp||'');
  const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
  const val=(seed,min,max)=>Math.floor(min+(seed%(Math.max(1,max-min+1))));
  const bounty=x=>Math.max(0,...(x.bounties||[]).map(z=>Number(z.amount)||0));
  function score(x){
    const n=key(label(x.name)); let s=0;
    if(featuredNames.includes(n))s+=1000000;
    if(featuredMovie.includes(n))s+=900000;
    const b=bounty(x); if(b)s+=Math.log10(b+1)*12000;
    if((x.haki||[]).length)s+=(x.haki.length*4500);
    if((x.devil_fruits||[]).length)s+=2200;
    if((x.affiliations||[]).length)s+=Math.min(5,x.affiliations.length)*1800;
    const extra=x.extra_data||{};
    if(extra.epithet)s+=900; if(extra.occupation)s+=700; if(extra.affiliation)s+=500;
    if(x.first_chapter)s+=Math.max(0,2000-Math.floor(x.first_chapter/2));
    if(generic.test(label(x.name)))s-=100000;
    return s;
  }
  async function page(params){
    const u=new URL(API); Object.entries(params).forEach(([k,v])=>u.searchParams.set(k,String(v)));
    const r=await fetch(u.toString(),{mode:'cors'}); if(!r.ok)throw new Error('Catalogue API returned '+r.status);
    const data=await r.json(); return Array.isArray(data)?data:[];
  }
  function makeRecord(raw,rank,total){
    const name=label(raw.name).trim(); if(!name)return null;
    const h=hash(raw.id||name); const pct=(rank+1)/Math.max(1,total);
    // The game's tier is a balancing score, not an official One Piece power ranking.
    let tierIndex=pct<=.002?9:pct<=.012?8:pct<=.045?7:pct<=.12?6:pct<=.25?5:pct<=.43?4:pct<=.62?3:pct<=.80?2:pct<=.93?1:0;
    if(featuredNames.includes(key(name)))tierIndex=Math.max(tierIndex,8);
    const t=tiers[tierIndex];
    const activeBounty=Math.max(0,...(raw.bounties||[]).filter(b=>b.is_active!==false).map(b=>Number(b.amount)||0));
    const pSeed=activeBounty||h;
    return {id:'op958-'+String(raw.id||h),name,rarity:t.name,power:val(pSeed,t.p[0],t.p[1]),income:val(Math.floor(h/17),t.i[0],t.i[1]),portrait:raw.image_url||'',source:raw.source||'canon',bounty:activeBounty||null,curationScore:score(raw)};
  }
  async function load(){
    const status=document.getElementById('catalogStatus');
    if(status)status.textContent='Building the 958-character curated roster…';
    try{
      // Fetch every canon page, plus every movie-character page. API page size is capped at 100.
      const [canonPages,moviePages]=await Promise.all([
        Promise.all(Array.from({length:16},(_,i)=>page({canon:'true',page:i+1,limit:100}))),
        Promise.all(Array.from({length:5},(_,i)=>page({source:'movie',page:i+1,limit:100})))
      ]);
      const all=[...canonPages.flat(),...moviePages.flat()];
      const unique=new Map();
      all.forEach(raw=>{const n=label(raw.name).trim();if(n&&!unique.has(key(n)))unique.set(key(n),raw)});
      // Keep the pre-curated starter entries, then rank source records by a transparent
      // relevance score: featured story/movie characters, bounty, Haki, fruit and affiliations.
      starter.forEach(c=>{if(!unique.has(key(c.name)))unique.set(key(c.name),{id:c.id,name:{en:c.name},image_url:c.portrait,canon:true,bounties:[],haki:[],devil_fruits:[],affiliations:[],extra_data:{}})});
      const raw=[...unique.values()].sort((a,b)=>score(b)-score(a)||label(a.name).localeCompare(label(b.name)));
      const selected=raw.slice(0,958);
      // Retain all named movie antagonists found in the source, swapping out the lowest-ranked
      // non-featured entries if necessary so movie villains are not lost to bounty sorting.
      const chosen=new Map(selected.map(x=>[key(label(x.name)),x]));
      const movie=raw.filter(x=>x.source==='movie'&&featuredMovie.includes(key(label(x.name))));
      movie.forEach(x=>{if(!chosen.has(key(label(x.name)))){const removable=[...chosen.values()].reverse().find(y=>!featuredNames.includes(key(label(y.name)))&&!featuredMovie.includes(key(label(y.name))));if(removable)chosen.delete(key(label(removable.name)));chosen.set(key(label(x.name)),x)}});
      let finalRaw=[...chosen.values()].sort((a,b)=>score(b)-score(a)||label(a.name).localeCompare(label(b.name))).slice(0,958);
      // Ensure every offline curated starter (including Joy Boy, Imu and Rocks) is present.
      const protectedNames=new Set(starter.map(c=>key(c.name)));
      starter.forEach(c=>{
        const k=key(c.name);
        if(!finalRaw.some(x=>key(label(x.name))===k)){
          const removableIndex=finalRaw.map((x,i)=>({x,i})).reverse().find(v=>!protectedNames.has(key(label(v.x.name))))?.i;
          if(removableIndex!==undefined)finalRaw.splice(removableIndex,1);
          finalRaw.push({id:c.id,name:{en:c.name},image_url:c.portrait,canon:true,bounties:[],haki:[],devil_fruits:[],affiliations:[],extra_data:{}});
        }
      });
      finalRaw=finalRaw.slice(0,958);
      const total=finalRaw.length;
      const records=finalRaw.map((x,i)=>makeRecord(x,i,total)).filter(Boolean);
      window.CHARACTERS=records;
      window.dispatchEvent(new CustomEvent('opcatalogready',{detail:{count:records.length,added:records.length,curated:true}}));
      if(status)status.textContent=`${records.length} roster entries loaded · canon and movie characters · portraits supplied by the catalogue`;
    }catch(err){
      console.warn('Could not load the full roster; retaining offline starter entries.',err);
      if(status)status.textContent=`Offline mode · ${starter.length} starter characters loaded. The full 958 roster needs an internet connection.`;
    }
  }
  load();
})();
