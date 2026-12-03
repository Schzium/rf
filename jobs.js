(()=>{'use strict';
const data=window.RFJobsData;if(!data)return;
const rows=t=>data.tables[t].rows,classes=rows('class'),valid=v=>v!==undefined&&v!==null&&v!==''&&String(v)!=='-1',races=['Bellato','Cora','Accretia'],types=['Warrior','Ranger','Spiritualist','Specialist'];
const named=classes.filter(r=>valid(r.m_strEngName)),byCode=new Map(named.map(r=>[r.m_strCode,r]));
const strings={};for(const t of ['class','classskill','skill','force'])strings[t]=new Map(rows(t+'_str').map(r=>[r._rid,r]));
const links=new Map();for(const r of rows('class__m_strlinkclassskill')){if(!valid(r.m_strLinkClassSkill))continue;if(!links.has(r._rid))links.set(r._rid,[]);links.get(r._rid).push(r)}for(const a of links.values())a.sort((a,b)=>a._seq-b._seq);
const skillMap=new Map();for(const r of rows('classskill')){if(!skillMap.has(r.m_strCode))skillMap.set(r.m_strCode,[]);skillMap.get(r.m_strCode).push(r)}
const children=r=>Object.keys(r).filter(k=>/^m_strCh_Class(?:_\d+)?$/.test(k)).map(k=>r[k]).filter(c=>byCode.has(c));
const E=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text);return n};
const btn=(text,fn,cls='job-link')=>{const n=E('button',cls,text);n.type='button';n.onclick=fn;return n};
const name=r=>r.m_strEngName||r.m_strCode;
const section=E('section','jobs-section');section.id='jobs-section';section.setAttribute('aria-label','Classes and jobs');section.hidden=true;
document.querySelector('main .footnote').before(section);
const tab=btn('Classes & Jobs',()=>openJobs(),'tab');tab.id='jobs-tab';tab.dataset.tab='jobs';
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.5');svg.setAttribute('aria-hidden','true');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6zM12 8v4M5 16v-4h14v4');svg.append(path);tab.prepend(svg);document.querySelector('.tabs').append(tab);
for(const b of document.querySelectorAll('.tab:not(#jobs-tab)')){const old=b.onclick;b.onclick=e=>{document.body.classList.remove('jobs-view');section.hidden=true;old?.call(b,e)}}
let race='2',category='',query='',mode='tree',selected=null,libraryPage=0;
const tool=E('div','jobs-tools');
function select(label,options,fn){const wrap=E('label','job-field',label),s=E('select');for(const [v,n]of options){const o=E('option','',n);o.value=v;s.append(o)}s.onchange=()=>fn(s.value);wrap.append(s);tool.append(wrap);return s}
const rs=select('Race',[[2,'Accretia'],[0,'Bellato'],[1,'Cora']],v=>{race=v;selected=null;libraryPage=0;draw()});rs.value=race;
const cs=select('Base class',[['','All base classes'],...types.map((n,i)=>[i,n])],v=>{category=v;selected=null;draw()});
const ms=select('View',[['tree','Job branches'],['classskill','Class-skill records'],['skill','General skills'],['force','Force']],v=>{mode=v;libraryPage=0;draw()});
const searchWrap=E('label','job-field job-search','Search names or codes'),search=E('input');search.type='search';search.placeholder='Search jobs or linked skills…';search.oninput=()=>{query=search.value.trim().toLowerCase();libraryPage=0;draw()};searchWrap.append(search);tool.append(searchWrap);
tool.append(btn('Reset',()=>{race='2';category='';query='';mode='tree';selected=null;libraryPage=0;rs.value=race;cs.value='';ms.value=mode;search.value='';draw()},'btn'));
const head=E('div','jobs-heading');head.append(E('span','job-eyebrow','04 / CLASS ARCHIVE'),E('h2','','Classes & Jobs'),E('p','','Server-defined branches and directly linked class skills.'));
const notice=E('p','jobs-notice','GoMMO source: job and skill descriptions are not present in this export. This view explains recorded relationships and costs only; effect codes and eligibility masks are not guessed. Static data does not prove a job or skill is currently playable.');
const content=E('div','jobs-content'),detail=E('div','job-detail');detail.id='job-detail';section.append(head,tool,notice,content,detail);
function openJobs(){document.body.classList.add('jobs-view');document.body.dataset.view='jobs';document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b===tab));section.hidden=false;draw()}
function matches(r){return !query||JSON.stringify([r.m_strEngName,r.m_strCode,strings.class.get(r._rid),...(links.get(r._rid)||[]).map(l=>[l.m_strLinkClassSkill,...(skillMap.get(l.m_strLinkClassSkill)||[]).map(s=>name(s))])]).toLowerCase().includes(query)}
function jobButton(code){const r=byCode.get(code);return btn(name(r)+' · '+code,()=>{selected=code;showJob(r);detail.scrollIntoView({block:'start',behavior:'smooth'})})}
function draw(){content.replaceChildren();detail.replaceChildren();cs.disabled=mode!=='tree';rs.disabled=mode!=='tree';
 if(mode!=='tree'){drawLibrary();return}
 const filtered=named.filter(r=>String(r.m_nRaceCode)===race&&(category===''||String(r.m_nClass)===category));
 const count=E('p','job-count',`${races[Number(race)]} · ${filtered.length} named job records · ${named.length} total · ${classes.length-named.length} unnamed reserved records excluded`);count.setAttribute('role','status');content.append(count);
 let visible=0;
 for(const root of filtered.filter(r=>r.m_nGrade===0)){
  const first=children(root).filter(c=>byCode.get(c).m_nClass===root.m_nClass),codes=[root.m_strCode,...first,...first.flatMap(c=>children(byCode.get(c)))];
  if(query&&!codes.some(c=>matches(byCode.get(c))))continue;visible++;
  const block=E('article','job-tree');const heading=E('div','job-tree-head');heading.append(E('h3','',types[root.m_nClass]),jobButton(root.m_strCode));block.append(heading);
  for(const code of first){const r=byCode.get(code),branch=E('div','job-branch'),start=E('div','job-step');start.append(E('small','',`First promotion · source requires Lv ${root.m_nUpGradeLv}`),jobButton(code));const end=E('div','job-ends');for(const child of children(r)){const step=E('div','job-step');step.append(E('small','',`Next promotion · source requires Lv ${r.m_nUpGradeLv}`),jobButton(child));end.append(step)}branch.append(start,end);block.append(branch)}
  const cross=children(root).filter(c=>byCode.get(c).m_nClass!==root.m_nClass);if(cross.length){const d=E('details','job-cross');d.append(E('summary','',`Cross-class choices in server data (${cross.length})`),E('p','','These are also recorded promotion targets. This is not a promise of inherited class skills or live eligibility.'));const list=E('div','job-pills');cross.forEach(c=>list.append(jobButton(c)));d.append(list);block.append(d)}content.append(block)
 }
 if(!visible)content.append(E('p','jobs-notice','No matching jobs. Try another race, class, name or code.'));
 if(selected&&byCode.has(selected))showJob(byCode.get(selected));
}
function kv(parent,label,value){const row=E('div','job-kv');row.append(E('span','',label),E('b','',value));parent.append(row)}
function raw(parent,r,title='Raw server fields'){const d=E('details','job-raw');d.append(E('summary','',title));const pre=E('pre','',JSON.stringify(r,null,2));d.append(pre);parent.append(d)}
function aliases(parent,t,r){const s=strings[t].get(r._rid);if(s)raw(parent,s,'Source names / translations')}
function showJob(r){detail.replaceChildren();const top=E('div','job-detail-title');top.append(E('div','',races[r.m_nRaceCode]+' / '+types[r.m_nClass]),E('h3','',name(r)),E('code','',r.m_strCode));detail.append(top);
 const ls=links.get(r._rid)||[],next=children(r),parents=named.filter(p=>children(p).includes(r.m_strCode));
 detail.append(E('p','',`${name(r)} is a ${races[r.m_nRaceCode]} ${types[r.m_nClass]} record at server grade ${r.m_nGrade}. The server directly links ${ls.length} class-skill slots to this job.`));
 const facts=E('div','job-facts');kv(facts,'Server grade',r.m_nGrade);kv(facts,'Promotion threshold on this record',r.m_nUpGradeLv+(next.length?' (for next promotion)':' (raw; no named next branch)'));kv(facts,'Direct skill slots',ls.length);kv(facts,'Description','Not supplied in server export');detail.append(facts);
 if(parents.length){detail.append(E('h4','','Recorded incoming branches'));const list=E('div','job-pills');parents.forEach(p=>list.append(jobButton(p.m_strCode)));detail.append(list)}
 if(next.length){detail.append(E('h4','','Recorded next branches'));const list=E('div','job-pills');next.forEach(c=>list.append(jobButton(c)));detail.append(list)}
 const flags=[['m_bUnitUsable','MAU / unit flag'],['m_bAnimusUsable','Animus flag'],['m_bLauncherUsable','Launcher flag'],['m_bWMKToolUsable','WMK tool flag'],['m_bDMKToolUnitUsable','DMK tool flag'],['m_bBMKToolUnitUsable','BMK tool flag']];
 const caps=E('details','job-raw');caps.append(E('summary','','Recorded capability flags (not full eligibility)'));for(const [k,n]of flags)kv(caps,n,r[k]);detail.append(caps);
 detail.append(E('h4','','Directly linked class skills'),E('p','job-muted','Only direct links are listed here. Previous-job inheritance and cross-class restrictions are not inferred. Duplicate skill-code records remain separate.'));
 if(!ls.length)detail.append(E('p','jobs-notice','No direct class skills recorded for this job. General skills and Force are available in the View selector; no job-specific link is assumed.'));
 for(const l of ls){const variants=skillMap.get(l.m_strLinkClassSkill)||[];if(!variants.length){detail.append(E('p','jobs-notice','Unresolved class-skill code: '+l.m_strLinkClassSkill));continue}if(variants.length>1)detail.append(E('p','job-muted',`${l.m_strLinkClassSkill}: ${variants.length} source variants; no variant silently substituted.`));for(const s of variants)detail.append(skillCard(s,'classskill'))}
 aliases(detail,'class',r);raw(detail,r,'All job fields, bonuses and source rewards');
}
function skillCard(r,t){const card=E('details','job-skill'),sum=E('summary');sum.append(E('b','',name(r)),E('code','',`${r.m_strCode} · row ${r._rid}`),E('span','',r.m_bEnable===1?'Enabled flag: 1':'Enabled flag: '+r.m_bEnable));card.append(sum);
 const body=E('div','job-skill-body'),facts=E('div','job-facts');const cost=['HP','FP','SP'].map(k=>`${r['m_nNeed'+k]} ${k}`).join(' / ');kv(facts,'Recorded cost',cost);kv(facts,'Action delay (source units)',r.m_fActDelay);kv(facts,'Activation flag',r.m_bActivate);kv(facts,'Source skill level / tier',r.m_nLv);if(valid(r.m_strMastEngName))kv(facts,'Mastery name',r.m_strMastEngName);kv(facts,'Description','Not supplied in server export');body.append(facts,E('p','job-muted','Costs and fields below are from this exact source row. Action-delay units, effect parameters, masks and live usability are not interpreted without verified semantics.'));
 const durations=Array.from({length:7},(_,i)=>r['m_nContEffectSec'+(i?'_'+(i+1):'')]);if(durations.some(v=>v>0))kv(body,'Effect seconds · source slots 1–7',durations.join(' / '));aliases(body,t,r);raw(body,r);card.append(body);return card}
function drawLibrary(){const all=rows(mode),q=query;const filtered=all.filter(r=>!q||JSON.stringify([r.m_strCode,r.m_strEngName,r.m_strMastEngName,strings[mode].get(r._rid)]).toLowerCase().includes(q)),size=24;const start=libraryPage*size;
 content.append(E('p','jobs-notice','Static source catalogue: includes disabled, reserved and duplicate-code rows. Race and base-class filters do not apply here; the raw race masks are retained, not guessed. Only the Job branches view claims direct job links.'),E('p','job-count',`${filtered.length} / ${all.length} records · ${filtered.length?start+1:0}–${Math.min(start+size,filtered.length)}`));
 for(const r of filtered.slice(start,start+size))content.append(skillCard(r,mode));
 const pager=E('div','job-pills'),prev=btn('← Previous',()=>{libraryPage--;draw()},'btn'),next=btn('Next →',()=>{libraryPage++;draw()},'btn');prev.disabled=libraryPage===0;next.disabled=start+size>=filtered.length;pager.append(prev,next);content.append(pager)
}
window.RFJobs={data,named,byCode,children,links,skillMap,open:openJobs,showJob,skillCard};
})();
