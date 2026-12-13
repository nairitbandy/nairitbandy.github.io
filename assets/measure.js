// No Google code or network requests until consent. Keep all identifiers out of event labels.
;(()=>{
 const id='G-D26NRY1YZ4',key='portfolio.analytics.v1',ttl=90*86400000;
 const byId=id=>document.getElementById(id);
 const film=byId('film'),panel=byId('consent'),settings=byId('privacy'),deny=byId('decline');
 let enabled=false,loaded=false;
 function choice(){
  try{
   const saved=JSON.parse(localStorage.getItem(key));
   if(saved?.expires>Date.now())return saved.allow;
  }catch{}
 }
 function tag(){window.dataLayer.push(arguments)}
 function start(){
  if(loaded)return;
  loaded=enabled=true;
  window.dataLayer=window.dataLayer||[];
  tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_personalization:'denied',ad_user_data:'denied'});
  tag('js',new Date());
  tag('config',id,{
   allow_google_signals:false,allow_ad_personalization_signals:false,
   cookie_prefix:'nbsite',cookie_domain:'none',cookie_expires:ttl/1000,cookie_update:false,
   page_location:location.origin+location.pathname,page_referrer:'',language:document.documentElement.lang
  });
  const script=document.createElement('script');
  script.async=true;script.referrerPolicy='no-referrer';
  script.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(script);
 }
 function stop(){
  enabled=false;window['ga-disable-'+id]=true;
  for(const entry of document.cookie.split(';')){
   const name=entry.trim().split('=')[0];
   if(name.startsWith('nbsite'))document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
  }
  if(loaded)location.reload()
 }
 let opener;
 function hide(){
  const restore=panel.contains(document.activeElement);panel.hidden=true;
  if(restore)(opener||document.querySelector('.skip-link')||settings).focus({preventScroll:true})
 }
 function save(allow){
  try{localStorage.setItem(key,JSON.stringify({allow,expires:Date.now()+ttl}))}catch{}
  hide();
  if(allow){window['ga-disable-'+id]=false;start()}else stop()
 }
 settings.hidden=false;
 settings.onclick=()=>{opener=settings;panel.hidden=false;deny.focus({preventScroll:true})};
 byId('dismiss').onclick=hide;
 panel.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 deny.onclick=()=>save(false);byId('allow').onclick=()=>save(true);
 function sync(){
  const allowed=choice();
  if(allowed===true){panel.hidden=true;window['ga-disable-'+id]=false;start()}
  else{if(enabled)stop();panel.hidden=allowed===false||navigator.globalPrivacyControl===true}
 }
 window.addEventListener('storage',e=>{if(!e.key||e.key===key)sync()});
 window.addEventListener('pageshow',e=>{if(e.persisted)sync()});
 sync();
 const seen=new Set();
 if(!document.getElementById('about')){
  document.querySelectorAll('.timed button').forEach(button=>button.onclick=()=>{
   film.currentTime=Number(button.dataset.start);film.focus();film.play().catch(()=>{})
  })
 }
 function send(name,once=false){
  if(!enabled||seen.has(name))return;
  tag('event',name);if(once)seen.add(name)
 }
 document.querySelectorAll('a.linkedin').forEach(el=>el.addEventListener('click',()=>send('linkedin_click')));
 film?.addEventListener('playing',()=>send('vera_start',true));
 film?.addEventListener('timeupdate',()=>{if(!film.paused&&film.duration>0&&film.currentTime>=film.duration/2)send('vera_halfway',true)});
 film?.addEventListener('ended',()=>send('vera_complete',true));
 let began=false;
 window.addEventListener('storyChapter',e=>{
  if(!enabled)return;
  if(e.detail===0){began=true;send('story_start',true)}
  if(began&&e.detail===6)send('story_complete',true)
 });
})();
