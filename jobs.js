(()=>{'use strict';
const data=window.RFJobsData;if(!data)return;
const rows=t=>data.tables[t].rows,classes=rows('class'),valid=v=>v!==undefined&&v!==null&&v!==''&&String(v)!=='-1',races=['Bellato','Cora','Accretia'],types=['Warrior','Ranger','Spiritualist','Specialist'];
const named=classes.filter(r=>valid(r.m_strEngName)),byCode=new Map(named.map(r=>[r.m_strCode,r])),strings={};for(const t of ['class','classskill','skill','force'])strings[t]=new Map(rows(t+'_str').map(r=>[r._rid,r]));
const links=new Map();for(const r of rows('class__m_strlinkclassskill')){if(!valid(r.m_strLinkClassSkill))continue;if(!links.has(r._rid))links.set(r._rid,[]);links.get(r._rid).push(r)}for(const a of links.values())a.sort((a,b)=>a._seq-b._seq);
const skillMap=new Map();for(const r of rows('classskill')){if(!skillMap.has(r.m_strCode))skillMap.set(r.m_strCode,[]);skillMap.get(r.m_strCode).push(r)}
const children=r=>Object.keys(r).filter(k=>/^m_strCh_Class(?:_\d+)?$/.test(k)).map(k=>r[k]).filter(c=>byCode.has(c));
const E=(t,c,text)=>{const n=document.createElement(t);if(c)n.className=c;if(text!==undefined)n.textContent=String(text);return n};
const button=(text,fn,c='job-tab')=>{const n=E('button',c,text);n.type='button';n.onclick=fn;return n};
const normalize=s=>String(s||'').replace(/[^a-z0-9]/gi,'').toLowerCase();
function name(r,t='class'){let n=r.m_strEngName||r.m_strCode;const v=strings[t]?.get(r._rid)?.m_NameTag_5;if(v&&normalize(v)===normalize(n))n=v;return n.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/\b[A-Z]{3,}\b/g,s=>s[0]+s.slice(1).toLowerCase())}
function icon(r,t='class'){
 const src=window.RFJobArt?.[t]?.[String(r.m_nIconIDX)];if(!src)return null;
 const wrap=E('span','job-icon'),img=E('img');img.src=src;img.alt=name(r,t)+' icon';img.width=45;img.height=45;wrap.dataset.actual='true';wrap.append(img);return wrap;
}
function usefulSkill(r,t){return r.m_bEnable===1&&valid(r.m_strEngName)&&/[A-Za-z]{2}/.test(r.m_strEngName)&&!/[?]|^[A-Z]{1,3}\d+\s+\d/.test(r.m_strEngName)&&!!window.RFJobArt?.[t]?.[String(r.m_nIconIDX)]}
function playerSkills(t){const map=new Map();for(const r of rows(t))if(usefulSkill(r,t)&&!map.has(r.m_strCode))map.set(r.m_strCode,r);return [...map.values()]}
function jobSkills(r){const result=[],seen=new Set();for(const l of links.get(r._rid)||[]){if(seen.has(l.m_strLinkClassSkill))continue;const row=(skillMap.get(l.m_strLinkClassSkill)||[]).find(r=>usefulSkill(r,'classskill'));if(row){seen.add(row.m_strCode);result.push(row)}}return result}
const section=E('section','jobs-section');section.id='jobs-section';section.hidden=true;section.setAttribute('aria-label','Classes and jobs');document.querySelector('main .footnote').before(section);
const tab=button('Classes & Jobs',()=>openJobs(),'tab');tab.id='jobs-tab';tab.dataset.tab='jobs';const navIcon=document.createElementNS('http://www.w3.org/2000/svg','svg');navIcon.setAttribute('viewBox','0 0 24 24');navIcon.setAttribute('fill','none');navIcon.setAttribute('stroke','currentColor');navIcon.setAttribute('stroke-width','1.5');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6zM12 8v4M5 16v-4h14v4');navIcon.append(path);tab.prepend(navIcon);document.querySelector('.tabs').append(tab);
for(const b of document.querySelectorAll('.tab:not(#jobs-tab)')){const old=b.onclick;b.onclick=e=>{document.body.classList.remove('jobs-view');section.hidden=true;old?.call(b,e)}}
let race=2,category=0,selected='AWF1',mode='tree',query='',libraryPage=0;
const heading=E('div','jobs-heading');heading.append(E('span','job-eyebrow','CLASSES & JOBS'),E('h2','','Choose your path'));
const raceNav=E('div','job-race-tabs');raceNav.setAttribute('role','tablist');raceNav.setAttribute('aria-label','Race');
const classNav=E('div','job-class-tabs');classNav.setAttribute('role','tablist');classNav.setAttribute('aria-label','Base class');
const tools=E('div','jobs-tools'),modeField=E('label','job-field','Browse'),modeSelect=E('select');modeSelect.id='job-view';for(const [v,n]of [['tree','Jobs & branches'],['classskill','Job skills'],['skill','General skills'],['force','Force']]){const o=E('option','',n);o.value=v;modeSelect.append(o)}modeSelect.onchange=()=>{mode=modeSelect.value;libraryPage=0;query='';search.value='';draw()};modeField.append(modeSelect);
const searchField=E('label','job-field job-search','Search'),search=E('input');search.type='search';search.id='job-search';search.placeholder='Search names…';search.oninput=()=>{query=search.value.trim().toLowerCase();libraryPage=0;draw()};searchField.append(search);tools.append(modeField,searchField);
const content=E('div','jobs-content'),detail=E('div','job-detail');detail.id='job-detail';
section.append(heading,raceNav,classNav,tools,content,detail);
function roots(){return named.filter(r=>r.m_nRaceCode===race&&r.m_nGrade===0)}
function currentJobs(){return named.filter(r=>r.m_nRaceCode===race&&r.m_nClass===category&&r.m_nGrade>0)}
function chooseDefault(){const rr=currentJobs();selected=(rr.find(r=>r.m_nGrade===1)||rr[0])?.m_strCode}
function openJobs(){document.body.classList.add('jobs-view');document.body.dataset.view='jobs';document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b===tab));section.hidden=false;draw()}
function navButton(text,value,active,fn){const b=button(text,fn,'job-segment'+(active?' active':''));b.dataset.value=value;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(active));return b}
function drawNav(){raceNav.replaceChildren();classNav.replaceChildren();for(const i of [2,0,1])raceNav.append(navButton(races[i],i,race===i,()=>{race=i;if(!roots().some(r=>r.m_nClass===category))category=roots()[0].m_nClass;query='';search.value='';chooseDefault();draw()}));
 classNav.style.setProperty('--class-count',roots().length);
 for(const r of roots()){
  const b=navButton('',r.m_nClass,category===r.m_nClass,()=>{category=r.m_nClass;query='';search.value='';chooseDefault();draw()});b.className='job-class-photo'+(category===r.m_nClass?' active':'');b.setAttribute('aria-label',types[r.m_nClass]);
  const image=E('img');image.src=window.RFJobArt.baseClass[race+'/'+r.m_nClass];image.alt=races[race]+' '+types[r.m_nClass];image.width=161;image.height=277;b.append(image);classNav.append(b);
 }
 raceNav.hidden=classNav.hidden=mode!=='tree';
}
function matches(r){return !query||JSON.stringify([r.m_strEngName,r.m_strCode,strings.class.get(r._rid),...(links.get(r._rid)||[]).map(l=>[l.m_strLinkClassSkill,...(skillMap.get(l.m_strLinkClassSkill)||[]).map(s=>s.m_strEngName)])]).toLowerCase().includes(query)}
function draw(){drawNav();content.replaceChildren();detail.replaceChildren();if(mode!=='tree'){drawLibrary();return}
 const rr=currentJobs(),shown=rr.filter(matches);const path=E('div','job-path-heading');path.append(E('h3','',types[category]),E('small','',races[race]));content.append(path);
 if(!shown.length){content.append(E('p','jobs-notice','No matching jobs in this tab. Try another class or clear the search.'));return}
 if(!shown.some(r=>r.m_strCode===selected))selected=shown.find(r=>r.m_nGrade===1)?.m_strCode||shown[0].m_strCode;
 const jobsNav=E('div','job-picker');jobsNav.setAttribute('role','tablist');jobsNav.setAttribute('aria-label','Job');
 for(const r of shown){const b=button('',()=>{selected=r.m_strCode;draw()},'job-choice'+(selected===r.m_strCode?' active':''));b.dataset.code=r.m_strCode;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(selected===r.m_strCode));const text=E('span','job-choice-text');text.append(E('b','',name(r)),E('small','',r.m_nGrade===1?'First advancement':'Second advancement'));b.append(icon(r),text);jobsNav.append(b)}content.append(jobsNav);showJob(byCode.get(selected));
}
function jump(c){const r=byCode.get(c);race=r.m_nRaceCode;category=r.m_nClass;selected=r.m_nGrade===0?null:c;query='';search.value='';mode='tree';modeSelect.value=mode;draw()}
function pathButton(c){return button(name(byCode.get(c)),()=>jump(c),'job-path-link')}
function showJob(r){
 if(!r||r.m_nGrade===0){if(r)jump(r.m_strCode);return}
 detail.replaceChildren();const top=E('div','job-detail-title'),text=E('div','job-title-text');text.append(E('small','',races[r.m_nRaceCode]+' · '+types[r.m_nClass]),E('h3','',name(r)),E('span','job-stage',r.m_nGrade===1?'First advancement':'Second advancement'));top.append(icon(r),text);detail.append(top);
 const parents=named.filter(p=>children(p).includes(r.m_strCode)&&p.m_nClass===r.m_nClass),next=children(r).filter(c=>byCode.get(c).m_nClass===r.m_nClass);
 const path=E('div','job-route');if(parents.length){path.append(E('small','','From'));for(const p of parents){if(p.m_nGrade===0)path.append(E('span','job-parent-name',types[p.m_nClass]));else path.append(pathButton(p.m_strCode))}path.append(E('span','job-level','Lv '+[...new Set(parents.map(p=>p.m_nUpGradeLv))].join(' / ')))}
 if(next.length){path.append(E('small','','Next · Lv '+r.m_nUpGradeLv));next.forEach(c=>path.append(pathButton(c)))}if(path.childElementCount)detail.append(path);
 const skills=jobSkills(r);if(skills.length){const head=E('div','job-skills-title');head.append(E('h4','','Job skills'));detail.append(head);for(const skill of skills)detail.append(skillCard(skill,'classskill'))}
}
function skillCard(r,t){
 const outer=E('article','job-skill-record');outer.dataset.row=r._rid;const labels=E('div','job-skill-label');labels.append(E('h5','',name(r,t)));
 const cost=['HP','FP','SP'].filter(k=>r['m_nNeed'+k]>0).map(k=>k+' '+r['m_nNeed'+k]);if(cost.length)labels.append(E('p','job-skill-cost',cost.join(' · ')));
 outer.append(icon(r,t),labels);return outer;
}
function drawLibrary(){
 const all=playerSkills(mode),filtered=all.filter(r=>!query||JSON.stringify([r.m_strCode,r.m_strEngName,r.m_strMastEngName,strings[mode].get(r._rid)]).toLowerCase().includes(query)),size=24,start=libraryPage*size;
 content.append(E('p','job-count',`${filtered.length} skills · ${filtered.length?start+1:0}–${Math.min(start+size,filtered.length)}`));
 for(const r of filtered.slice(start,start+size))content.append(skillCard(r,mode));
 if(!filtered.length)content.append(E('p','jobs-notice','No matching skills.'));
 if(filtered.length>size){const pager=E('div','job-pager'),prev=button('← Previous',()=>{libraryPage--;draw()},'btn'),next=button('Next →',()=>{libraryPage++;draw()},'btn');prev.disabled=libraryPage===0;next.disabled=start+size>=filtered.length;pager.append(prev,next);content.append(pager)}
}
window.RFJobs={data,named,byCode,children,links,skillMap,open:openJobs,showJob,skillCard,jump,name,jobSkills,playerSkills,usefulSkill};
})();
