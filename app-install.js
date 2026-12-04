/* Progressive enhancement only: the original offline guide remains independent. */
(()=>{
 'use strict';
 const status=document.getElementById('pwa-status'),install=document.getElementById('pwa-install'),update=document.getElementById('pwa-update');
 let promptEvent=null,registration=null,reloading=false;
 const controlledAtStart=Boolean(navigator.serviceWorker?.controller);
 const say=text=>{status.textContent=text};
 const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const check=document.getElementById('pwa-check');
 const checkNow=async()=>{if(!registration)return;if(!navigator.onLine){connection();return}try{if(check)check.disabled=true;say('Checking for updates…');await registration.update();if(registration.waiting)showUpdate();else if(!registration.installing)connection()}catch{say('Could not check for updates. Try again when online.')}finally{if(check)check.disabled=false}};
 if(check)check.onclick=checkNow;
 const showUpdate=()=>{if(registration?.waiting){update.hidden=false;say('An update is ready.')}};
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;if(!standalone())install.hidden=false});
 install.addEventListener('click',async()=>{
  if(!promptEvent)return;
  const event=promptEvent;promptEvent=null;install.hidden=true;
  try{await event.prompt();const result=await event.userChoice;if(result.outcome!=='accepted')say('You can install later from the Chrome menu.')}catch{say('Use Chrome menu → Install app.')}
 });
 window.addEventListener('appinstalled',()=>{promptEvent=null;install.hidden=true;say('App installed. Offline data stays on this device.')});
 update.addEventListener('click',()=>{if(registration?.waiting){update.disabled=true;say('Loading the new version…');registration.waiting.postMessage({type:'ACTIVATE_UPDATE'})}});
 if(!('serviceWorker' in navigator)||!window.isSecureContext){say('Installation needs HTTPS. Open the GitHub Pages address, not a local file.');return}
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlledAtStart&&!reloading){reloading=true;location.reload()}});
 const connection=()=>{if(registration?.waiting){showUpdate();return}if(navigator.serviceWorker.controller)say(navigator.onLine?'Offline ready · stored on this device':'Offline mode · using saved data')};
 window.addEventListener('online',connection);window.addEventListener('offline',connection);
 window.addEventListener('load',async()=>{
  try{
   registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
   if(navigator.serviceWorker.controller)connection();else say('Preparing offline data and artwork. Keep this page open…');
   showUpdate();
   registration.addEventListener('updatefound',()=>{
    const worker=registration.installing;if(!worker)return;
    worker.addEventListener('statechange',()=>{
     if(worker.state==='installed'){if(navigator.serviceWorker.controller)showUpdate();else say('Offline ready · stored on this device')}
     if(worker.state==='redundant'&&!navigator.serviceWorker.controller)say('Offline download is incomplete. Reload when online.');
    });
   });
   if(registration.active&&navigator.onLine)registration.update().catch(()=>{});
   await navigator.serviceWorker.ready;connection();
   // Check again on returning to a long-open installed app; failures are harmless offline.
   document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&navigator.onLine)registration.update().catch(()=>{})});
  }catch{if(navigator.serviceWorker.controller)connection();else say('Offline data not saved. Check your connection/storage and reload.')}
 },{once:true});
})();
