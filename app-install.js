/* Progressive enhancement only: the original offline guide remains independent. */
(()=>{
 'use strict';
 const status=document.getElementById('pwa-status'),install=document.getElementById('pwa-install'),update=document.getElementById('pwa-update');
 let promptEvent=null,registration=null,reloading=false;
 const controlledAtStart=Boolean(navigator.serviceWorker?.controller);
 const say=text=>{status.textContent=text};
 const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const showUpdate=()=>{if(registration?.waiting){update.hidden=false;say('Versi baru siap dipakai.')}};
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;if(!standalone())install.hidden=false});
 install.addEventListener('click',async()=>{
  if(!promptEvent)return;
  const event=promptEvent;promptEvent=null;install.hidden=true;
  try{await event.prompt();const result=await event.userChoice;if(result.outcome!=='accepted')say('Bisa dipasang nanti melalui menu Chrome.')}catch{say('Gunakan menu Chrome → Instal aplikasi.')}
 });
 window.addEventListener('appinstalled',()=>{promptEvent=null;install.hidden=true;say('Aplikasi terpasang. Data offline tetap di perangkat ini.')});
 update.addEventListener('click',()=>{if(registration?.waiting){update.disabled=true;say('Memuat versi baru…');registration.waiting.postMessage({type:'ACTIVATE_UPDATE'})}});
 if(!('serviceWorker' in navigator)||!window.isSecureContext){say('Instalasi perlu HTTPS. Buka alamat GitHub Pages, bukan file lokal.');return}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlledAtStart&&!reloading){reloading=true;location.reload()}});
 const connection=()=>{if(registration?.waiting){showUpdate();return}if(navigator.serviceWorker.controller)say(navigator.onLine?'Siap offline · data tersimpan di perangkat':'Mode offline · memakai data tersimpan')};
 window.addEventListener('online',connection);window.addEventListener('offline',connection);
 window.addEventListener('load',async()=>{
  try{
   registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
   if(navigator.serviceWorker.controller)connection();else say('Menyiapkan offline (~15 MB). Jangan tutup dulu…');
   showUpdate();
   registration.addEventListener('updatefound',()=>{
    const worker=registration.installing;if(!worker)return;
    worker.addEventListener('statechange',()=>{
     if(worker.state==='installed'){if(navigator.serviceWorker.controller)showUpdate();else say('Siap offline · data tersimpan di perangkat')}
     if(worker.state==='redundant'&&!navigator.serviceWorker.controller)say('Unduhan offline belum selesai. Coba muat ulang saat online.');
    });
   });
   await navigator.serviceWorker.ready;connection();
   // Check again on returning to a long-open installed app; failures are harmless offline.
   document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&navigator.onLine)registration.update().catch(()=>{})});
  }catch{if(navigator.serviceWorker.controller)connection();else say('Offline belum tersimpan. Periksa koneksi/ruang penyimpanan, lalu muat ulang.')}
 },{once:true});
})();
