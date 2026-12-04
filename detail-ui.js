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
 box.append(E('h4','',options.heading||'Description'));
 if(ref){box.append(E('p','rf-reference-prose',ref.text));if(safeURL(ref.url)){const a=E('a','rf-reference-link','Reference');a.href=ref.url;a.target='_blank';a.rel='noopener noreferrer';box.append(a)}}
 else box.append(E('p','rf-record-notice',options.missing||'Use not confirmed yet.'));
 return box;
}
// Readable summaries of this record's actual fields, not invented lore or effects.
function itemPurpose(r,extra){const read=v=>window.RFEnglish?RFEnglish.text(v):v;const info=r.info||{},effects=(info.effects||[]).map(read),kind=typeof RFEnglish!=='undefined'?RFEnglish.text(r.subtype||r.t):r.subtype||r.t;
 const attack=Array.isArray(r.a)&&r.a.some(n=>n>0),defense=typeof r.d==='number'&&r.d>0;
 if(r.g==='Senjata'&&attack)return 'Equip this '+String(kind).toLowerCase()+' to attack. Base attack: '+r.a.map(format).join('–')+'.'+(info.hand?' '+read(info.hand)+'.':'');
 if(r.g==='Armor'&&defense)return 'Equip in the '+String(kind).toLowerCase()+' slot for '+format(r.d)+' base defense.'+(effects.length?' Bonuses: '+effects.join('; ')+'.':'');
 if(r.g==='Perisai'&&defense)return 'Equip this shield for '+format(r.d)+' base defense.'+(effects.length?' Bonuses: '+effects.join('; ')+'.':'');
 if(r.g==='Aksesori'){const bonuses=[...effects];for(const [i,label]of ['Fire','Water','Soil','Wind'].entries())if(r.e?.[i])bonuses.push(label+' resistance '+(r.e[i]>0?'+':'')+format(r.e[i]));if(bonuses.length)return 'Equip this '+String(kind).toLowerCase()+' for '+bonuses.join('; ')+'.'}
 if(extra.destination&&extra.sourceType==='townitem')return 'Teleport scroll with destination: '+extra.destination+'.';
 if(extra.destination&&extra.sourceType==='ticketitem')return 'Transport ticket with destination: '+extra.destination+'.';
 if(extra.destination&&extra.sourceType==='mapitem')return 'Map item for '+extra.destination+'.';
 const parts={unithead:'head',unitupper:'body',unitlower:'legs',unitarms:'arms',unitshoulder:'shoulder',unitback:'back'};
 if(parts[extra.sourceType]){const values=(extra.facts||[]).filter(([k,v])=>(k==='Component attack'||k==='Component defense')&&Number.parseFloat(v)>0).map(([k,v])=>k.replace('Component ','')+': '+v);if(values.length)return 'MAU '+parts[extra.sourceType]+' component. '+values.join('; ')+'.'}
 return null;
}
function unknownUse(r){if(r.g==='Material')return 'Crafting or exchange use has not been confirmed for this item.';if(r.t==='Kotak hadiah')return 'Box contents have not been confirmed.';if(r.t==='Potion')return 'This potion’s effect has not been confirmed.';return 'This item’s use has not been confirmed yet.'}
function facts(rows){if(!rows?.length)return null;const grid=E('div','rf-detail-facts');for(const [k,v]of rows){const cell=E('div');cell.append(E('small','',k),E('b','',format(v)));grid.append(cell)}return grid}
function skillReference(r){const ref=data.skills[r.m_strCode];return ref?sourceRef(ref.ref):null}
function skillExtras(r){const box=E('div','rf-skill-detail'),rows=[];
 if(r.m_bActivate===1&&r.m_fActDelay>0)rows.push(['Cast delay',format(r.m_fActDelay/1000)+' s']);
 if(r.m_bFixshield===1)rows.push(['Required equipment','Shield']);
 for(let i=1;i<=3;i++){const suffix=i===1?'':'_'+i,code=r['m_itmNeedItemCode'+suffix],count=r['m_nNeedItemCount'+suffix];if(code&&code!=='-1'&&count>0){const it=typeof D!=='undefined'&&D?.items.find(x=>x.c===code);rows.push(['Item cost',format(count)+' × '+(it?itemDisplayName(it):'Item '+code)])}}
 const grid=facts(rows);if(grid)box.append(grid);
 const duration=Array.from({length:7},(_,i)=>r['m_nContEffectSec'+(i?'_'+(i+1):'')]);
 if(r.m_bActivate===1&&r.m_nContEffectType>=0&&duration.every(x=>typeof x==='number'&&x>0)){
  const same=duration.every(x=>x===duration[0]);
  if(same){const durationGrid=facts([['Effect duration',format(duration[0])+' s']]),existing=box.querySelector('.rf-detail-facts');if(existing)existing.append(...durationGrid.children);else box.append(durationGrid)}
  else{const table=E('table','rf-skill-levels');table.append(E('caption','','Duration by skill level · seconds'));const head=E('tr'),body=E('tr');head.append(E('th','','Level'));body.append(E('th','','Duration'));for(let i=0;i<7;i++){const th=E('th','',i===6?'GM':String(i+1));th.scope='col';head.append(th);body.append(E('td','',format(duration[i])))}const thead=E('thead'),tbody=E('tbody');thead.append(head);tbody.append(body);table.append(thead,tbody);box.append(table)}
 }
 const ref=skillReference(r);if(ref?.usage?.length){const note=E('p','job-reference-note');note.textContent=''+ref.usage.filter(([key])=>key==='Target'||key==='Usable with').map(([key,value])=>key+': '+value).join(' · ');if(note.textContent)box.append(note)}
 return box;
}
function monsterExtra(mob){if(!monsterIndex)monsterIndex=new Map(D.mobs.map((r,i)=>[r,i]));const extra=data.monsters[monsterIndex.get(mob)]||{},box=E('div','rf-monster-extra'),grid=facts(extra.facts);if(grid)box.append(grid);
 if(extra.children?.length){const names=extra.children.map(([code,n])=>{return format(n)+' × '+mobLabel(code)});const f=facts([['Summoned monsters',names.join(', ')]]);if(f)box.append(f)}
 box.append(reference(extra.ref,{missing:'No background description available.'}));return box;
}
function acquisition(r){
 if(!reverseDrops){reverseDrops=new Map();for(const [code,rows]of Object.entries(D.mobDrops||{}))for(const [ix,p]of rows){if(!reverseDrops.has(ix))reverseDrops.set(ix,[]);reverseDrops.get(ix).push([code,p])}}
 const candidates=D.dropItems.map((x,i)=>[x,i]).filter(([x])=>dropItemRecord(x)===r),sources=candidates.flatMap(([,ix])=>reverseDrops.get(ix)||[]);const box=E('section','rf-description rf-acquisition');box.append(E('h4','','Where to find it'));
 if(!sources.length){box.append(E('p','rf-record-notice','No confirmed monster drop. Other ways to obtain this item may exist.'));return box}
 const search=E('input','mob-drop-search');search.type='search';search.placeholder='Filter monster sources…';search.setAttribute('aria-label','Filter item drop sources');const list=E('div','rf-drop-sources'),pager=E('div','mob-drop-pager'),prev=E('button','','‹'),next=E('button','','›'),label=E('span');prev.type=next.type='button';prev.setAttribute('aria-label','Previous source page');next.setAttribute('aria-label','Next source page');pager.append(prev,label,next);let page=0,filtered=sources;
 const note=E('p','rf-record-notice','Base drop chances · before level penalties, premium and event bonuses.');box.append(note);if(r.status)box.append(E('p','rf-record-notice','These drops share an item code with more than one variant; the exact variant is uncertain.'));if(sources.length>12)box.append(search);box.append(list,pager);
 function paint(){list.replaceChildren();const max=Math.max(1,Math.ceil(filtered.length/12));page=Math.min(page,max-1);for(const [code,p]of filtered.slice(page*12,(page+1)*12)){const row=E('div','rf-drop-source');row.dataset.mob=code;row.append(E('span','',mobLabel(code)),E('b','',p===null?'Uncertain':new Intl.NumberFormat('en-US',{maximumSignificantDigits:4}).format(p*100)+'%'));list.append(row)}label.textContent=format(filtered.length)+' sources · '+(page+1)+' / '+max;prev.disabled=page===0;next.disabled=page===max-1;pager.hidden=filtered.length<=12}
 search.oninput=()=>{const q=search.value.toLowerCase();filtered=sources.filter(([c])=>mobLabel(c).toLowerCase().includes(q));page=0;paint()};prev.onclick=()=>{page--;paint()};next.onclick=()=>{page++;paint()};paint();return box;
}
const originalItem=gameItemInfo;gameItemInfo=function(r,main=false){const box=originalItem(r,main),extra=itemExtra(r),target=box.querySelector('.rf-item-source');
 // Six legacy Siege-kit tips were assistant-added classic guidance, not exported GoMMO prose.
 // Keep the canonical field intact for integrity, but never present it as verified server behavior.
 if(r.tip)box.querySelector('.rf-item-description')?.remove();
 box.classList.add('rf-player-item');
 const content=E('div','rf-item-extended');
 const skill=extra.force&&window.RFJobs?RFJobs.data.tables.force.rows.find(x=>x.m_strCode===extra.force&&x.m_bEnable===1):null;
 const forceReference=skill&&(skillReference(skill)||window.RFSkillReferences?.[skill.m_strCode]);
 // A Force core's linked skill is its useful description. Do not precede it with
 // a contradictory "no description" panel or repeat the same prose and icon.
 if(skill&&forceReference){
  const core=E('section','rf-core-skill rf-description');core.dataset.descriptionSource='linked-force';
  core.append(E('h4','','What it does'),RFJobs.skillCard(skill,'force'));
  core.querySelector('.job-skill-record > .job-icon')?.remove();

  content.append(core);
 }else{
  const purpose=itemPurpose(r,extra),ref=sourceRef(extra.ref);
  if(ref){const desc=reference(extra.ref,{heading:'What it does'});if(purpose){const overview=E('p','rf-purpose-text',purpose);overview.dataset.basis='recorded-fields';desc.querySelector('h4').after(overview)}content.append(desc)}
  else if(purpose){const use=E('section','rf-description rf-item-purpose');use.dataset.basis='recorded-fields';use.append(E('h4','','At a glance'),E('p','rf-purpose-text',purpose));content.append(use)}
  else content.append(E('p','rf-use-unconfirmed',unknownUse(r)));
  if(skill){const core=E('section','rf-core-skill');core.append(E('p','rf-description-summary','Linked Force'),RFJobs.skillCard(skill,'force'));content.append(core)}
 }
 const equipment=E('section','rf-item-values');for(const node of box.querySelectorAll(':scope>.rf-item-body,:scope>.rf-resist,:scope>.rf-item-effects,:scope>.rf-item-upgrade,:scope>.rf-item-trade'))equipment.append(node);if(equipment.textContent.trim()){equipment.prepend(E('h4','rf-section-heading','Stats & requirements'));content.append(equipment)}
 if(r.info?.untranslatedEffects)content.append(E('p','rf-bonus-unconfirmed','Other bonuses have not been confirmed yet.'));
 const playerFacts=(extra.facts||[]).filter(([k])=>k!=='Drop to ground');const grid=facts(playerFacts);if(grid){content.append(E('p','rf-description-summary','Item details'),grid)}
 box.querySelector('.rf-item-source')?.remove();
 // Reference-art and untranslated-index audit messages belong in Help, not every tooltip.
 for(const note of box.querySelectorAll('.rf-item-muted'))if(/Reference icon matched|untranslated|not guessed|Ikon referensi|efek khusus lain/i.test(note.textContent))note.remove();
 // Preserve the exact same item information in both main and nested drop views.
 content.append(acquisition(r));const intro=box.querySelector('.rf-item-intro');if(intro)intro.after(content);else box.append(content);return box;
};
const originalMonster=monsterInfo;monsterInfo=function(mob,options={}){const box=originalMonster(mob,options),drop=box.querySelector('.mob-popover-drops');const extra=monsterExtra(mob);if(drop)drop.before(extra);else box.append(extra);return box};
const originalDetail=showDetail;showDetail=function(r,mode,context=null){const value=originalDetail(r,mode,context);if(mode==='maps'){const box=E('section','rf-map-description');box.append(reference(data.maps[r.c]?.ref,{missing:'No background description available for this location.'}));const points=D.mobs.reduce((n,m)=>n+(m.locations||[]).filter(g=>g.map===r.id).reduce((s,g)=>s+(g.points?.length||0),0),0),grid=facts([['Map file',r.c],['Monster types',r.mobs?.length||0],['Spawn points',points],['Monster levels',r.range?r.range.map(format).join(' – '):'Not recorded']]);if(grid)box.append(grid);const heading=document.querySelector('#detail .detail-heading');if(heading)heading.after(box);else document.getElementById('detail').prepend(box)}return value};
function classOverview(r){const role=window.RFClassRoles?.[r.m_strCode];if(!role)return null;const box=E('div','rf-job-overview'),desc=E('section','rf-description');desc.append(E('h4','','Class role'),E('p','',role));const note=E('small');note.append('Adapted from ');const a=E('a','','RF Online Wiki');a.href='https://wiki.rfdatabase.net/'+['bellato','cora','accretia'][r.m_nRaceCode];a.target='_blank';a.rel='noopener noreferrer';note.append(a,'.');desc.append(note);box.append(desc);const abilities=[['m_bUnitUsable','MAU operation'],['m_bAnimusUsable','Animus operation'],['m_bLauncherUsable','Launcher use']].filter(([k])=>r[k]===1).map(([,label])=>label);if(abilities.length){const grid=facts([['Class abilities',abilities.join(' · ')]]);if(grid)box.append(grid)}return box}
window.RFDetailUI={itemPurpose,unknownUse,reference,sourceRef,itemExtra,monsterExtra,skillReference,skillExtras,classOverview,coverage:data.coverage};
})();
