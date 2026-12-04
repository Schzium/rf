/* Detailed descriptions, strictly separated from immutable gameplay records. */
(()=>{'use strict';
const data=window.RFDetailData;if(!data)return;
const E=(t,c,text)=>{const n=document.createElement(t);if(c)n.className=c;if(text!==undefined)n.textContent=String(text);return n};
const format=v=>typeof v==='number'?new Intl.NumberFormat('en-US',{maximumFractionDigits:4}).format(v):String(v);
const safeURL=url=>/^https:\/\/(?:wiki\.)?rfdatabase\.net\//.test(url);
let itemIndex=null,monsterIndex=null,reverseDrops=null,mobLabels=null;
function mobLabel(code){if(!mobLabels){mobLabels=new Map();for(const m of D.mobs){if(!mobLabels.has(m.c))mobLabels.set(m.c,new Set());mobLabels.get(m.c).add(m.n)}}return mobLabels.has(code)?[...mobLabels.get(code)].join(' / '):code}
function itemExtra(r){if(!itemIndex)itemIndex=new Map(D.items.map((r,i)=>[r,i]));const ix=itemIndex.get(r);return ix===undefined?{}:data.itemFacts[data.items[ix]]||{}}
function sourceRef(id){return Number.isInteger(id)?data.references[id]:null}
function reference(id,options={}){const ref=sourceRef(id),box=E('section','rf-description');box.dataset.reference=String(id??'missing');
 box.append(E('h4','',options.heading||'Description · public reference'));
 if(ref){box.append(E('p','rf-reference-prose',ref.text));const note=E('small');note.append(ref.excerpt?'Reference excerpt: ':'Reference: ');if(safeURL(ref.url)){const a=E('a','',ref.name||'RFDatabase');a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';note.append(a)}else note.append(ref.name||'RFDatabase');note.append('. Public reference, not GoMMO-specific balance or availability. Gameplay values on this page remain GoMMO.');box.append(note)}
 else box.append(E('p','rf-record-notice',options.missing||'No narrative description was supplied in the GoMMO export, and no exact public description has been matched. The recorded gameplay details are shown here; missing effects are not invented.'));
 return box;
}
function facts(rows){if(!rows?.length)return null;const grid=E('div','rf-detail-facts');for(const [k,v]of rows){const cell=E('div');cell.append(E('small','',k),E('b','',format(v)));grid.append(cell)}return grid}
function skillReference(r){const ref=data.skills[r.m_strCode];return ref?sourceRef(ref.ref):null}
function skillExtras(r){const box=E('div','rf-skill-detail'),rows=[];
 if(r.m_bActivate===1&&r.m_fActDelay>0)rows.push(['Cast delay (GoMMO)',format(r.m_fActDelay/1000)+' s']);
 if(r.m_bFixshield===1)rows.push(['Required equipment (GoMMO)','Shield']);
 for(let i=1;i<=3;i++){const suffix=i===1?'':'_'+i,code=r['m_itmNeedItemCode'+suffix],count=r['m_nNeedItemCount'+suffix];if(code&&code!=='-1'&&count>0){const it=typeof D!=='undefined'&&D?.items.find(x=>x.c===code);rows.push(['Item cost (GoMMO)',format(count)+' × '+(it?itemDisplayName(it):'Item '+code)])}}
 const grid=facts(rows);if(grid)box.append(grid);
 const duration=Array.from({length:7},(_,i)=>r['m_nContEffectSec'+(i?'_'+(i+1):'')]);
 if(r.m_bActivate===1&&r.m_nContEffectType>=0&&duration.every(x=>typeof x==='number'&&x>0)){
  const same=duration.every(x=>x===duration[0]);
  if(same){const durationGrid=facts([['Effect duration (GoMMO)',format(duration[0])+' s']]),existing=box.querySelector('.rf-detail-facts');if(existing)existing.append(...durationGrid.children);else box.append(durationGrid)}
  else{const table=E('table','rf-skill-levels');table.append(E('caption','','Effect duration by skill level · GoMMO, in seconds'));const head=E('tr'),body=E('tr');head.append(E('th','','Level'));body.append(E('th','','Duration'));for(let i=0;i<7;i++){const th=E('th','',i===6?'GM':String(i+1));th.scope='col';head.append(th);body.append(E('td','',format(duration[i])))}const thead=E('thead'),tbody=E('tbody');thead.append(head);tbody.append(body);table.append(thead,tbody);box.append(table)}
 }
 const ref=skillReference(r);if(ref?.usage?.length){const note=E('p','job-reference-note');note.textContent='Public usage notes: '+ref.usage.filter(([key])=>key==='Target'||key==='Usable with').map(([key,value])=>key+': '+value).join(' · ');if(note.textContent!=='Public usage notes: ')box.append(note)}
 return box;
}
function monsterExtra(mob){if(!monsterIndex)monsterIndex=new Map(D.mobs.map((r,i)=>[r,i]));const extra=data.monsters[monsterIndex.get(mob)]||{},box=E('div','rf-monster-extra'),grid=facts(extra.facts);if(grid)box.append(grid);
 if(extra.children?.length){const names=extra.children.map(([code,n])=>{return format(n)+' × '+mobLabel(code)});const f=facts([['Summoned / child monsters (GoMMO)',names.join(', ')]]);if(f)box.append(f)}
 box.append(reference(extra.ref,{missing:'No separate lore description is recorded for this exact monster. Combat values, locations and drops shown here come from GoMMO.'}));return box;
}
function acquisition(r){
 if(!reverseDrops){reverseDrops=new Map();for(const [code,rows]of Object.entries(D.mobDrops||{}))for(const [ix,p]of rows){if(!reverseDrops.has(ix))reverseDrops.set(ix,[]);reverseDrops.get(ix).push([code,p])}}
 const candidates=D.dropItems.map((x,i)=>[x,i]).filter(([x])=>dropItemRecord(x)===r),sources=candidates.flatMap(([,ix])=>reverseDrops.get(ix)||[]);const box=E('section','rf-description rf-acquisition');box.append(E('h4','','Recorded monster drops · GoMMO'));
 if(!sources.length){box.append(E('p','rf-record-notice','No normal monster drop is linked unambiguously to this exact item record in the supplied export. This does not rule out NPCs, crafting, quests, events or another variant.'));return box}
 const search=E('input','mob-drop-search');search.type='search';search.placeholder='Filter monster sources…';search.setAttribute('aria-label','Filter item drop sources');const list=E('div','rf-drop-sources'),pager=E('div','mob-drop-pager'),prev=E('button','','‹'),next=E('button','','›'),label=E('span');prev.type=next.type='button';prev.setAttribute('aria-label','Previous source page');next.setAttribute('aria-label','Next source page');pager.append(prev,label,next);let page=0,filtered=sources;
 const note=E('p','rf-record-notice','Chance of at least one item per kill at base 1×; before level penalties, premiums, events and rate changes. Exact linked item record only.');box.append(note);if(r.status)box.append(E('p','rf-record-notice','This drop entry has an unresolved or non-unique definition. These sources are code-level links, not confirmation of one equipment variant.'));if(sources.length>12)box.append(search);box.append(list,pager);
 function paint(){list.replaceChildren();const max=Math.max(1,Math.ceil(filtered.length/12));page=Math.min(page,max-1);for(const [code,p]of filtered.slice(page*12,(page+1)*12)){const row=E('div','rf-drop-source');row.dataset.mob=code;row.append(E('span','',mobLabel(code)),E('b','',p===null?'Uncertain':new Intl.NumberFormat('en-US',{maximumSignificantDigits:4}).format(p*100)+'%'));list.append(row)}label.textContent=format(filtered.length)+' sources · '+(page+1)+' / '+max;prev.disabled=page===0;next.disabled=page===max-1;pager.hidden=filtered.length<=12}
 search.oninput=()=>{const q=search.value.toLowerCase();filtered=sources.filter(([c])=>mobLabel(c).toLowerCase().includes(q));page=0;paint()};prev.onclick=()=>{page--;paint()};next.onclick=()=>{page++;paint()};paint();return box;
}
const originalItem=gameItemInfo;gameItemInfo=function(r,main=false){const box=originalItem(r,main),extra=itemExtra(r),target=box.querySelector('.rf-item-source');
 // Six legacy Siege-kit tips were assistant-added classic guidance, not exported GoMMO prose.
 // Keep the canonical field intact for integrity, but never present it as verified server behavior.
 if(r.tip)box.querySelector('.rf-item-description')?.remove();
 const content=E('div','rf-item-extended');
 const skill=extra.force&&window.RFJobs?RFJobs.data.tables.force.rows.find(x=>x.m_strCode===extra.force&&x.m_bEnable===1):null;
 const forceReference=skill&&(skillReference(skill)||window.RFSkillReferences?.[skill.m_strCode]);
 // A Force core's linked skill is its useful description. Do not precede it with
 // a contradictory "no description" panel or repeat the same prose and icon.
 if(skill&&forceReference){
  const core=E('section','rf-core-skill rf-description');core.dataset.descriptionSource='linked-force';
  core.append(E('h4','','Description · linked Force'),RFJobs.skillCard(skill,'force'));
  core.querySelector('.job-skill-record > .job-icon')?.remove();
  core.append(E('small','rf-force-provenance','Linked Force from GoMMO. Description is a public reference; costs and recorded gameplay values remain GoMMO.'));
  content.append(core);
 }else{
  content.append(reference(extra.ref));
  if(skill){const core=E('section','rf-core-skill');core.append(E('p','rf-description-summary','Linked Force · GoMMO'),RFJobs.skillCard(skill,'force'));content.append(core)}
 }
 const grid=facts(extra.facts);if(grid){content.append(E('p','rf-description-summary','Additional recorded details · GoMMO'),grid)}
 // Preserve the exact same item information in both main and nested drop views.
 content.append(acquisition(r));if(target)target.before(content);else box.append(content);return box;
};
const originalMonster=monsterInfo;monsterInfo=function(mob,options={}){const box=originalMonster(mob,options),drop=box.querySelector('.mob-popover-drops');const extra=monsterExtra(mob);if(drop)drop.before(extra);else box.append(extra);return box};
const originalDetail=showDetail;showDetail=function(r,mode,context=null){const value=originalDetail(r,mode,context);if(mode==='maps'){const box=E('section','rf-map-description');box.append(reference(data.maps[r.c]?.ref,{missing:'No verified narrative is mapped to this exact map file. The atlas retains GoMMO locations and spawn records without borrowing entry requirements or spawns from another server.'}));const points=D.mobs.reduce((n,m)=>n+(m.locations||[]).filter(g=>g.map===r.id).reduce((s,g)=>s+(g.points?.length||0),0),0),grid=facts([['Map file',r.c],['Recorded monster types',r.mobs?.length||0],['Recorded spawn points',points],['Observed monster levels',r.range?r.range.map(format).join(' – '):'Not recorded']]);if(grid)box.append(grid);const heading=document.querySelector('#detail .detail-heading');if(heading)heading.after(box);else document.getElementById('detail').prepend(box)}return value};
function classOverview(r){const role=window.RFClassRoles?.[r.m_strCode];if(!role)return null;const box=E('div','rf-job-overview'),desc=E('section','rf-description');desc.append(E('h4','','Class role · public reference'),E('p','',role));const note=E('small');note.append('Adapted from ');const a=E('a','','RF Online Wiki');a.href='https://wiki.rfdatabase.net/'+['bellato','cora','accretia'][r.m_nRaceCode];a.target='_blank';a.rel='noopener noreferrer';note.append(a,'. Role reference only; promotion links and skill costs follow GoMMO.');desc.append(note);box.append(desc);const abilities=[['m_bUnitUsable','MAU operation'],['m_bAnimusUsable','Animus operation'],['m_bLauncherUsable','Launcher use']].filter(([k])=>r[k]===1).map(([,label])=>label);if(abilities.length){const grid=facts([['Recorded class abilities · GoMMO',abilities.join(' · ')]]);if(grid)box.append(grid)}return box}
window.RFDetailUI={reference,sourceRef,itemExtra,monsterExtra,skillReference,skillExtras,classOverview,coverage:data.coverage};
})();
