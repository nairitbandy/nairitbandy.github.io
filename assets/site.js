// Refresh the landing page at the top. Leave Back/Forward restoration to the browser.
const isRefresh=performance.getEntriesByType('navigation')[0]?.type==='reload';
function clearSection(){
 if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
}
if(isRefresh){
 history.scrollRestoration='manual';
 clearSection();
}

const languages=['en','fr','de'],picker=document.getElementById('language');
const words=new Map([["Language","Langue","Sprache"],["Work","Projets","Projekte"],["About me","À propos","Über mich"],["Experience","Expérience","Erfahrung"],["Menu","Menu","Menü"],["Close","Fermer","Schließen"],["Profile","Profil","Profil"],["Luxembourg time","Heure de Luxembourg","Uhrzeit in Luxemburg"],["AI engineer","Ingénieur IA","KI-Ingenieur"],["& consultant","et consultant","& Berater"],["I’m Nairit Bandyopadhyay. At PwC Luxembourg, I help clients decide where AI is worth the investment and build prototypes to test it on real tasks.","Je m’appelle Nairit Bandyopadhyay. Chez PwC Luxembourg, j’aide mes clients à déterminer où investir dans l’IA. Je crée des prototypes pour tester leurs idées en conditions réelles.","Ich bin Nairit Bandyopadhyay. Bei PwC Luxemburg helfe ich Kunden zu entscheiden, wo sich KI lohnt. Mit Prototypen testen wir die Ideen an konkreten Aufgaben."],["Say hello to Nairit","Saluer Nairit","Nairit begrüßen"],["Say hello","Dire bonjour","Hallo sagen"],["ASCII portrait of Nairit wearing glasses, from the shoulders up","Portrait ASCII de Nairit portant des lunettes, cadré aux épaules","ASCII-Porträt von Nairit mit Brille, ab den Schultern"],["Role","Poste","Position"],["Languages","Langues","Sprachen"],["English · Bengali · Hindi","Anglais · Bengali · Hindi","Englisch · Bengalisch · Hindi"],["Education","Formation","Studium"],["Location","Lieu","Standort"],["Luxembourg","Luxembourg","Luxemburg"],["France","France","Frankreich"],["India","Inde","Indien"],["Selected work / Vera","Projet à la une / Vera","Ausgewähltes Projekt / Vera"],["Vera helps teams search case files, transcribe interviews and check an answer against the exact page it cites.","Avec Vera, les équipes peuvent rechercher des documents dans un dossier, transcrire des entretiens et vérifier une réponse en consultant la page citée.","Mit Vera können Teams Fallakten durchsuchen, Interviews transkribieren und Antworten direkt auf der zitierten Seite überprüfen."],["Vera walkthrough showing case analytics, transcription, search and chat with on-screen captions","Démonstration de Vera en anglais avec analyse des dossiers, transcription, recherche et dialogue","Englische Vera-Demo mit Fallanalyse, Transkription, Suche und Chat"],["View Vera video","Voir la vidéo de Vera","Vera-Video ansehen"],["I worked on Vera’s document search and interview transcription features. Reviewers can see who said what in an interview and check those statements against the case files. In the walkthrough, a reviewer compares a contract with its amendment and opens the cited pages to confirm that the delivery window changed from 30 to 45 days.","J’ai travaillé sur la recherche documentaire et la transcription des entretiens dans Vera. On peut ainsi retrouver qui a dit quoi et comparer les déclarations aux pièces du dossier. Dans la vidéo, une personne compare un contrat à son avenant et vérifie sur les pages citées que le délai de livraison est passé de 30 à 45 jours.","Ich habe an der Dokumentensuche und der Transkription von Interviews in Vera mitgearbeitet. Damit lässt sich nachvollziehen, wer was gesagt hat und ob die Aussagen mit den Fallakten übereinstimmen. In der Demo zeigt der Vergleich eines Vertrags mit seinem Nachtrag auf den zitierten Seiten, dass sich die Lieferfrist von 30 auf 45 Tage verlängert hat."],["Vera interface · Sample data and simulated responses","Interface de Vera · Données fictives et réponses simulées","Vera-Oberfläche · Beispieldaten und simulierte Antworten"],["View walkthrough transcript","Lire la transcription","Transkript anzeigen"],["Case analytics shows six cases and 247 documents, with charts for status and case type.","Le tableau de bord présente six dossiers et 247 documents, avec des graphiques par statut et par type de dossier.","Die Fallanalyse zeigt sechs Fälle und 247 Dokumente mit Diagrammen zu Status und Falltyp."],["In Transcription, the reviewer selects two interview recordings in order and combines them. The finished transcript includes downloads for the text, lines by speaker and speaker turns.","Dans l’onglet de transcription, on sélectionne deux enregistrements dans l’ordre voulu, puis on les regroupe. On peut télécharger le texte complet, les propos de chaque personne et les tours de parole.","Im Bereich Transkription werden zwei Aufnahmen in der gewünschten Reihenfolge ausgewählt und zusammengefügt. Der vollständige Text, die Aussagen pro Person und die Sprecherwechsel stehen zum Download bereit."],["A search for “calendar days” highlights the phrase in three documents in the Harbor Library case.","La recherche de « calendar days » (jours calendaires) met en évidence cette expression dans trois documents du dossier Harbor Library.","Die Suche nach „calendar days“ (Kalendertage) markiert den Ausdruck in drei Dokumenten im Fall Harbor Library."],["The reviewer asks what changed in the delivery terms. Vera compares the original 30-day window with the amended 45-day window and cites both files.","À la question sur les changements des conditions de livraison, Vera compare le délai initial de 30 jours au nouveau délai de 45 jours et cite les deux documents.","Auf die Frage nach den geänderten Lieferbedingungen vergleicht Vera die ursprüngliche Frist von 30 Tagen mit der neuen Frist von 45 Tagen und verweist auf beide Dokumente."],["The reviewer opens the first citation and checks the passage on page three. The new deadline applies to orders placed from 1 April.","La première référence renvoie à la page trois. On y vérifie que le nouveau délai concerne les commandes passées à partir du 1er avril.","Die erste Quellenangabe führt zu Seite drei. Dort steht, dass die neue Frist für Bestellungen ab dem 1. April gilt."],["About me. Use left and right arrows to change chapters.","À propos. Utilisez les flèches gauche et droite pour changer de chapitre.","Über mich. Mit den Pfeiltasten nach links und rechts wechseln Sie das Kapitel."],["Go to chapter","Aller au chapitre","Zum Kapitel"],["Tap or scroll ↓","Touchez ou défilez ↓","Tippen oder scrollen ↓"],["Previous chapter","Chapitre précédent","Vorheriges Kapitel"],["Next chapter","Chapitre suivant","Nächstes Kapitel"],["Continue to selected work","Voir les projets","Weiter zu den Projekten"],["Career timeline","Mon parcours","Mein Werdegang"],["Professional Experience","Expérience professionnelle","Berufserfahrung"],["Senior Associate, Data Analytics & AI","Senior Associate, analyse de données et IA","Senior Associate, Datenanalyse und KI"],["2023 – Present","2023 – aujourd’hui","2023 – heute"],["Systems Engineer","Ingénieur systèmes","Systemingenieur"],["Research Associate Intern","Stagiaire en recherche","Forschungspraktikant"],["Assistant Systems Engineer","Ingénieur systèmes junior","Junior-Systemingenieur"],["Technologies","Technologies","Technologien"],["Google APIs","API Google","Google-APIs"],["Camera ISP","Traitement d’image (ISP)","Kamera-ISP"],["Image denoising","Débruitage d’images","Bildentrauschung"],["MSc in Computer Science, Artificial Intelligence","Master en informatique, spécialité intelligence artificielle","Master in Informatik mit Schwerpunkt Künstliche Intelligenz"],["BTech in Computer Science and Engineering","BTech en informatique et ingénierie","BTech in Informatik und Computertechnik"],["Master’s thesis · PDF","Mémoire de master · PDF","Masterarbeit · PDF"],["How camera processing affects computer vision in autonomous vehicles","L’effet du traitement des images par les caméras sur la vision des véhicules autonomes","Wie die Bildverarbeitung in Kameras das maschinelle Sehen autonomer Fahrzeuge beeinflusst"],["AI Engineer & Consultant · Luxembourg","Ingénieur et consultant en IA · Luxembourg","KI-Ingenieur und Berater · Luxemburg"],["Home","Origines","Heimat"],["Curiosity","Curiosité","Neugier"],["Building","Création","Praxis"],["Leaving","Départ","Aufbruch"],["Exploring","Découverte","Entdecken"],["A new home","Un nouveau départ","Neu in Luxemburg"],["Today","Aujourd’hui","Heute"],["India to France","De l’Inde à la France","Von Indien nach Frankreich"],["Where I grew up","Là où j’ai grandi","Wo ich aufwuchs"],["Hi, I’m Nairit. I grew up in a small town in India.","Bonjour, je m’appelle Nairit. J’ai grandi dans une petite ville en Inde.","Hallo, ich bin Nairit. Ich bin in einer Kleinstadt in Indien aufgewachsen."],["One more question","Encore une question","Noch eine Frage"],["As a kid, I always wanted to know how things worked. I was especially curious about computers.","Enfant, je voulais toujours savoir comment les choses fonctionnaient. Les ordinateurs m’intriguaient particulièrement.","Als Kind wollte ich immer wissen, wie die Dinge funktionieren. Besonders neugierig war ich auf Computer."],["Learning by doing","Apprendre en faisant","Einfach ausprobieren"],["I studied computer science and engineering. When I had an idea, I’d build a small version of it to see if it worked.","J’ai étudié l’informatique et l’ingénierie. Quand j’avais une idée, je créais un petit prototype pour voir si elle fonctionnait.","Ich habe Informatik und Computertechnik studiert. Wenn ich eine Idee hatte, baute ich einen kleinen Prototyp, um sie auszuprobieren."],["Leaving home","Le grand départ","Auf nach Frankreich"],["I worked in India for two years before moving to France for my master’s.","J’ai travaillé deux ans en Inde avant de partir en France pour mon master.","Ich habe zwei Jahre in Indien gearbeitet, bevor ich für mein Masterstudium nach Frankreich zog."],["Life in the Alps","La vie dans les Alpes","Leben in den Alpen"],["For the next two years, Grenoble was home. That’s where I studied artificial intelligence.","J’ai vécu deux ans à Grenoble, où j’ai étudié l’intelligence artificielle.","Die nächsten zwei Jahre lebte ich in Grenoble. Dort studierte ich Künstliche Intelligenz."],["I moved to Luxembourg in 2023. Here, I started working more closely with the people who use the software I build.","Je me suis installé au Luxembourg en 2023. Ici, j’ai commencé à travailler davantage avec les utilisateurs de mes logiciels.","2023 bin ich nach Luxemburg gezogen. Hier arbeite ich enger mit den Menschen zusammen, die meine Software nutzen."],["Still curious","Toujours curieux","Immer noch neugierig"],["I’m an AI engineer and consultant. I’m still curious about how things work. Now I ask people to show me how they do their jobs so I can see where AI might help.","Je suis ingénieur et consultant en IA. Je suis toujours aussi curieux. Je demande aux gens de me montrer leur travail pour voir où l’IA pourrait les aider.","Heute bin ich KI-Ingenieur und Berater. Ich bin immer noch neugierig. Ich lasse mir zeigen, wie Menschen arbeiten, um zu sehen, wo KI helfen kann."],["A child flies a kite at sunset over an Indian riverside town","Un enfant fait voler un cerf-volant au bord d’une rivière en Inde au coucher du soleil","Ein Kind lässt bei Sonnenuntergang in einer indischen Stadt am Fluss einen Drachen steigen"],["A student examines a circuit board by lamplight","Un étudiant examine un circuit imprimé sous une lampe","Ein Student betrachtet eine Platine im Lampenlicht"],["A student looks across the pond toward the Academy of Technology campus at sunset","Un étudiant regarde le campus de l’Academy of Technology de l’autre côté de l’étang au soleil couchant","Ein Student blickt bei Sonnenuntergang über den Teich zum Campus der Academy of Technology"],["A traveller watches a plane take off","Un voyageur regarde un avion décoller","Ein Reisender beobachtet den Start eines Flugzeugs"],["Cable cars and the city of Grenoble beneath snowy peaks","Les télécabines et Grenoble au pied des sommets enneigés","Seilbahngondeln über Grenoble vor schneebedeckten Gipfeln"],["A tram on the Adolphe Bridge in Luxembourg","Un tram traverse le pont Adolphe à Luxembourg","Eine Straßenbahn auf der Adolphe-Brücke in Luxemburg"],["A desk overlooking the city at dusk","Un bureau avec vue sur la ville au crépuscule","Ein Schreibtisch mit Blick auf die Stadt in der Dämmerung"],["ChatGPT tokens at work","Utilisation professionnelle de ChatGPT en jetons","ChatGPT-Token bei der Arbeit"],["Each bar shows the total since the start of that period. The periods overlap. Weeks start on Monday.","Chaque barre indique le total depuis le début de la période. Les périodes se chevauchent. La semaine commence le lundi.","Jeder Balken zeigt die Summe seit Beginn des Zeitraums. Die Zeiträume überschneiden sich. Die Woche beginnt am Montag."],["Local preview","Aperçu local","Lokale Vorschau"],["Enter work totals below or load a daily CSV with two columns,","Saisissez vos totaux professionnels ou importez un fichier CSV quotidien avec deux colonnes,","Geben Sie Ihre Werte ein oder laden Sie eine CSV-Datei mit den beiden Spalten"],[". Use YYYY-MM-DD and include zero-use days. Your entries stay in this tab.",". Utilisez le format AAAA-MM-JJ et incluez les jours sans utilisation. Les données restent dans cet onglet."," hoch. Verwenden Sie JJJJ-MM-TT und erfassen Sie auch Tage ohne Nutzung. Die Daten bleiben in diesem Tab."],["Daily totals (CSV)","Totaux quotidiens (CSV)","Tageswerte (CSV)"],["Professional use","Usage professionnel","Berufliche Nutzung"],["Preview · Unpublished totals","Aperçu · Totaux non publiés","Vorschau · Unveröffentlichte Werte"],["Through","Jusqu’au","Bis zum"],["This week","Cette semaine","Diese Woche"],["This month","Ce mois-ci","Dieser Monat"],["This year","Cette année","Dieses Jahr"],["Tokens","Jetons","Token"],["Use date,tokens as the header.","Utilisez date,tokens comme en-tête.","Verwenden Sie date,tokens als Kopfzeile."],["Check for invalid dates, duplicate dates or invalid counts.","Vérifiez les dates, les doublons et les valeurs.","Prüfen Sie die Datumsangaben auf Fehler und Duplikate sowie die Werte auf Gültigkeit."],["Use a daily totals CSV under 1 MB.","Utilisez un fichier CSV de moins de 1 Mo.","Verwenden Sie eine CSV-Datei unter 1 MB."],["A dash means one or more days are missing for that period.","Un tiret indique qu’il manque au moins un jour dans cette période.","Ein Strich bedeutet, dass mindestens ein Tag in diesem Zeitraum fehlt."],["Check the counts. Longer periods must include the totals of any shorter periods they contain.","Vérifiez les valeurs. Chaque période doit inclure les totaux des périodes qu’elle contient.","Prüfen Sie die Werte. Längere Zeiträume müssen die Summen der darin enthaltenen kürzeren Zeiträume einschließen."]].map(row=>[row[0],row]));
const language=document.documentElement.lang;
const tr=key=>words.get(key)?.[languages.indexOf(language)]??key;
picker.value=language;
picker.addEventListener('change',()=>{
 const path=picker.value==='en'?'/':'/'+picker.value+'/';
 const section=['usage','contact','notes','education','experience','engineering','about'].map(id=>document.getElementById(id)).find(el=>!el.hidden&&el.getBoundingClientRect().top<=innerHeight*.35);
 const hash=section?'#'+section.id:'';
 if(section){
  const pos=section.getBoundingClientRect();
  try{sessionStorage.setItem('langMove',JSON.stringify([path,hash,(document.querySelector('header').offsetHeight-pos.top)/pos.height]))}catch{}
 }
 location.assign(path+location.search+hash)
});
window.addEventListener('pageshow',event=>{
 picker.value=language;
 if(event.persisted)return;
 if(isRefresh){
  scrollTo(0,0);
  requestAnimationFrame(()=>{
   scrollTo(0,0);
   history.scrollRestoration='auto';
  });
  return;
 }
 try{
  const move=JSON.parse(sessionStorage.getItem('langMove'));
  sessionStorage.removeItem('langMove');
  if(!move||move[0]!==location.pathname||move[1]!==location.hash)return;
  const box=document.querySelector(move[1]).getBoundingClientRect();
  scrollBy({top:box.top+move[2]*box.height-document.querySelector('header').offsetHeight,behavior:'instant'})
 }catch{}
});
;
(()=>{
 const frame=document.querySelector('.portrait'),btn=frame.querySelector('button'),label=frame.querySelector('.hello');
 const greetings=[['Moien!','lb'],['Bonjour !','fr'],['Namaste!','hi-Latn'],['Hello!','en']];
 let i=0,clear;
 // Move only nearby glyphs in the original portrait, preserving their colour and weight.
 const portrait=btn.querySelector('svg'),quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const rows=Array.from(portrait.querySelectorAll('text[textLength]'),el=>({
  el,x:el.getAttribute('x'),y:el.getAttribute('y'),width:el.getAttribute('textLength'),cells:[],shifted:false
 }));
 let pointer=null,dragged=false,latest=null,request=0,previous=null;
 function restore(row){
  row.el.setAttribute('x',row.x);row.el.setAttribute('y',row.y);
  row.el.setAttribute('textLength',row.width);row.shifted=false
 }
 function disturb(x,y,now){
  for(const row of rows){
   const dy=Number(row.y)-4-y;if(Math.abs(dy)>134)continue;
   const start=Number(row.x)+3,count=row.width/6;
   for(let j=Math.max(0,Math.floor((x-start-134)/6));j<count&&start+j*6<x+134;j++){
    const dx=start+6*j-x,dist=Math.hypot(dx,dy);
    if(dist>=134)continue;
    const strength=(1-dist/134)**2,angle=Math.atan2(dy,dx)+.36*Math.sin(j*31+dy);
    const amplitude=(61+22*Math.sin(j*17+Number(row.y)))*strength;
    const cell=row.cells[j];
    if(cell&&now-cell.time<110&&cell.amplitude>amplitude)continue;
    row.cells[j]={time:now,amplitude,dx:Math.cos(angle)*amplitude,dy:Math.sin(angle)*amplitude};
    row.shifted=true
   }
  }
 }
 function paintRipple(now){
  request=0;
  if(latest){
   const point=latest;latest=null;
   if(previous&&now-previous.time<115){
    const dx=point.x-previous.x,dy=point.y-previous.y;
    const steps=Math.min(8,Math.ceil(Math.hypot(dx,dy)/24));
    for(let i=1;i<steps;i++)disturb(previous.x+dx*i/steps,previous.y+dy*i/steps,now)
   }
   disturb(point.x,point.y,now);previous={...point,time:now}
  }
  let moving=false;
  for(const row of rows){
   if(!row.shifted)continue;
   const xs=[],ys=[];let alive=false;
   for(let j=0;j<row.width/6;j++){
    const cell=row.cells[j];let x=Number(row.x)+j*6,y=Number(row.y);
    if(cell){
     const u=(now-cell.time)/780;
     if(u>=1)row.cells[j]=null;
     else{
      const k=Math.sin(u*9)*Math.exp(-4.3*u)*2*(1-u*u);
      x+=cell.dx*k;y+=cell.dy*k;alive=true
     }
    }
    xs.push(x.toFixed(1));ys.push(y.toFixed(1))
   }
   if(!alive){restore(row);continue}
   moving=true;
   row.el.removeAttribute('textLength');
   row.el.setAttribute('x',xs.join(' '));row.el.setAttribute('y',ys.join(' '))
  }
  if(moving)request=requestAnimationFrame(paintRipple)
 }
 function resetRipple(){
  cancelAnimationFrame(request);request=0;previous=latest=pointer=null;
  for(const row of rows){row.cells=[];if(row.shifted)restore(row)}
 }
 quiet.addEventListener('change',resetRipple);
 document.addEventListener('visibilitychange',resetRipple);
 function ripple(e){
  if(quiet.matches||!e.isPrimary)return;
  const r=portrait.getBoundingClientRect();
  latest={x:(e.clientX-r.left)*864/r.width,y:(e.clientY-r.top)*779.6/r.height};
  if(!request)request=requestAnimationFrame(paintRipple)
 }
 btn.addEventListener('pointerdown',e=>{
  if(!e.isPrimary)return;
  dragged=false;pointer={id:e.pointerId,x:e.clientX,y:e.clientY};ripple(e)
 });
 btn.addEventListener('pointermove',e=>{
  if(pointer&&pointer.id===e.pointerId&&Math.hypot(pointer.x-e.clientX,pointer.y-e.clientY)>9)dragged=true;
  ripple(e)
 });
 btn.addEventListener('pointerup',()=>{pointer=null});
 btn.addEventListener('pointercancel',()=>{dragged=true;pointer=null});
 btn.addEventListener('pointerleave',()=>{previous=null});
 btn.addEventListener('click',e=>{
  if(e.detail&&dragged){dragged=false;return}
  clearTimeout(clear);
  frame.classList.remove('greet');
  const [word,lang]=greetings[i++%greetings.length];
  label.lang=lang;label.textContent=word;
  void frame.offsetWidth;
  frame.classList.add('greet');
  clear=setTimeout(()=>{label.textContent='';frame.classList.remove('greet')},2450)
 })
})();
const menu=document.querySelector('nav'),toggle=document.querySelector('#toggle');
function openNav(state){menu.classList.toggle('visible',state);toggle.setAttribute('aria-expanded',state);toggle.textContent=tr(state?'Close':'Menu')}
toggle.onclick=()=>{
 const show=!menu.classList.contains('visible');
 openNav(show);
 if(show)menu.querySelector('a').focus()
};
menu.addEventListener('focusout',e=>{if(!menu.contains(e.relatedTarget)&&e.relatedTarget!==toggle)openNav(false)});

// Preserve real anchors for keyboard users, new tabs and browsers without JS.
for(const link of document.querySelectorAll('#menu a[href^="#"],#footer a[href="#home"],.skip-link')){
 link.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const dest=document.getElementById(link.hash.slice(1));
  if(!dest)return;
  e.preventDefault();
  openNav(false);
  clearSection();
  dest.tabIndex=-1;
  dest.focus({preventScroll:true});
  dest.scrollIntoView({block:'start'});
 });
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('visible')){openNav(false);toggle.focus()}});
const film=document.getElementById('film');
const showPoster=()=>{if(!film.poster&&film.paused&&film.dataset.poster)film.poster=film.dataset.poster};
if('IntersectionObserver' in window){
 const loader=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){loader.disconnect();showPoster()}
 },{rootMargin:'320px'});
 loader.observe(film)
}else showPoster();
;(()=>{
const chapters=[
 ['Home','India','Where I grew up','Hi, I’m Nairit. I grew up in a small town in India.'],
 ['Curiosity','India','One more question','As a kid, I always wanted to know how things worked. I was especially curious about computers.'],
 ['Building','India','Learning by doing','I studied computer science and engineering. When I had an idea, I’d build a small version of it to see if it worked.'],
 ['Leaving','India to France','Leaving home','I worked in India for two years before moving to France for my master’s.'],
 ['Exploring','France','Life in the Alps','For the next two years, Grenoble was home. That’s where I studied artificial intelligence.'],
 ['A new home','Luxembourg','A new home','I moved to Luxembourg in 2023. Here, I started working more closely with the people who use the software I build.'],
 ['Today','Luxembourg','Still curious','I’m an AI engineer and consultant. I’m still curious about how things work. Now I ask people to show me how they do their jobs so I can see where AI might help.']
];
const root=document.querySelector('#about'),find=s=>root.querySelector(s),stage=find('.jstage'),rail=find('.jrail'),copy=find('.jcopy'),canvas=find('canvas'),ctx=canvas.getContext('2d');
if(!ctx)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),{sin,cos,PI}=Math,tau=2*PI,
 clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),mix=(a,b,t)=>a+(b-a)*t;
let w,h,unit,travel,offset,frame=0,last=-1,active=-1;
const c=ctx;
const routeTime=[0,0,0,0,0,0,0];let clockTime=0,wall=0,timer=0;
const art=["/assets/story-1.webp", "/assets/story-2.webp"].map(src=>{
 const im=new Image();im.decoding="async";im.onload=()=>{last=-1;queue()};im.dataset.src=src;return im
});
function loadArt(){for(const im of art)im.src=im.dataset.src}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();loadArt()}
 },{rootMargin:'800px'});
 observer.observe(root)
}else loadArt();
const captions=['A child flies a kite at sunset over an Indian riverside town','A student examines a circuit board by lamplight','A student looks across the pond toward the Academy of Technology campus at sunset','A traveller watches a plane take off','Cable cars and the city of Grenoble beneath snowy peaks','A tram on the Adolphe Bridge in Luxembourg','A desk overlooking the city at dusk'];
const frac=x=>x-Math.floor(x);
function glow(x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function light(n,t){
 const [x,y]=[[620,230],[595,263],[178,245],[661,300],[560,139],[424,124],[249,173],[116,250]][n];
 c.save();c.globalCompositeOperation='screen';
 glow(x,y,105+15*sin(t*.71),'#ff95232a');
 if(n===0||n===2||n===3){
  for(let i=0;i<32;i++){
   const k=frac(i*.383),dx=22*sin(i*8.15);
   c.fillStyle='rgba(255,230,145,'+(.34+.32*cos(t*2.7+i*47))+')';
   c.fillRect(x+dx+(n===0?8:-6),y+(n===2?87:n===0?54:39)+k*(n===2?68:n===0?79:31),2+7*k,.96)
  }
 }
 if(n===4||n===6){
  const snow=n===4,leaves=n===6;
  if(leaves)c.globalCompositeOperation='source-over';
  for(let i=1;i<=(leaves?12:snow?72:43);i++){
   const a=frac(i*.7459),f=frac(i*.618034+t*(.034+a*.038)),dx=frac(i*.41421)*760+sin(i+f*7)*(leaves?58:14);
   c.save();c.translate(dx,f*515);c.globalAlpha*=sin(f*PI)*(.17+.62*a);
   c.fillStyle=leaves?(i%2?'#ee932d':'#bb541f'):snow?'#d8eaff':'#ffc35c';
   c.rotate(f*10+i);c.beginPath();c.ellipse(0,0,(leaves?6:1.75)*a+.45,(leaves?2:1.55)*a+.45,0,0,tau);c.fill();c.restore()
  }
 }
 if(n===1||n===7||n===4){
  for(let i=1;i<48;i++){
   const a=frac(i*.431),b=frac(i*.732);
   const dx=n===1?305+a*326:n===7?423+a*284:187+257*a;
   const dy=n===1?15+b*120:n===7?193+b*109:294+b*96;
   glow(dx,dy,1.3+1.6*cos(i+t)**2,n===1?'#ffebc68a':'#ffb43899')
  }
 }
 c.restore();
 if(n===0||n===6){
  for(let i=0;i<5;i++){
   const p=frac(t*.032+.35),x=263+340*p-i*14,y=155-55*p+sin(i*4)*12+8*cos(p*6);
   c.save();c.globalAlpha*=.78*sin(p*PI);c.strokeStyle='#371e20';c.lineWidth=1.5;
   const a=3.5*sin(t*4+i*.7);c.beginPath();c.moveTo(x-6,y-a);c.quadraticCurveTo(x-2,y-2,x,y+1);c.quadraticCurveTo(x+2,y-3,x+6,y-a);c.stroke();c.restore()
  }
 }
}
// Coordinates are in the 760 by 504 painted frame. Keep static terrain cached.
const sets=new Map();
function surface(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')
}
function stroke(g,x,y,X,Y,color,width){
 g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=color;g.lineWidth=width;g.stroke()
}
function cable(x){return 60+(x-231)*.326}
function scenery(n,im){
 if(sets.has(n))return sets.get(n);
 const back=surface(760,504);
 back.drawImage(im,4,4+(n===6?512:0),760,504,0,0,760,504);
 const set={base:back.canvas};
 if(n===4){
  stroke(back,121,cable(121),760,cable(760),'#2b1d21',1.45);
  stroke(back,121,cable(121)+9,760,cable(760)+4,'#402427',.8);
  const gondola=surface(54,50);
  gondola.beginPath();gondola.ellipse(27,25,25.4,22.9,0,0,tau);gondola.clip();
  gondola.drawImage(im,800,32,54,50,0,0,54,50);set.car=gondola.canvas
 }else{
  const tram=surface(180,32);
  tram.clip(new Path2D('M1 30 Q7 9 20 4 L161 8 Q174 8 178 28 L1 31 Z'));
  tram.drawImage(im,800,128,180,32,0,0,180,32);set.car=tram.canvas
 }
 sets.set(n,set);return set
}
function vehicles(n,t,set){
 if(n===4){
  for(let j=0;j<4;j++){
   const u=frac(.43+t/26-j*.089);
   const x=130+610*(1.47*u-.47*u*u),y=cable(x),k=1.15-.78*u;
   c.save();c.globalAlpha*=smooth(u*14)*smooth((1-u)*7);
   c.translate(x,y);c.scale(k,k);c.rotate(.027*sin(1.33*t+j*.68));
   stroke(c,-8,-2,7,3,'#211922',4);stroke(c,1,1,-4,19,'#2b1721',4);
   stroke(c,-4,19,0,43,'#5c3228',4);stroke(c,-8,42,9,42,'#321a19',4);
   c.drawImage(set.car,-27,42);glint(14,61,8,(.5+.5*sin(t*2.3+j*1.9))**3);glow(11,70,6,'#ffb95679');c.restore()
  }
 }else{
  const x=605-745*frac(t/24+.35),y=237-(x-204)*.009;
  c.save();
  c.clip(new Path2D('M51 211 L51 244 L72 243 L85 252 L125 258 L113 273 L565 273 L560 254 L567 247 L579 241 L630 236 L657 250 L664 233 L680 211 Z'));
  c.drawImage(set.car,x,y);for(let z=0;z<12;z++)glow(x+28+z*12,y+17,5+2*cos(t*1.4+z*.5),"#ffbc5f86");glow(x+7,y+26,24,'#ffcb71e0');
  c.restore();
  for(const a of [144,302,391,449,496]){
   c.drawImage(set.base,a-1,228,3,44,a-1,228,3,44)
  }
 }
}
function atmosphere(n,t){
 const sky=[[260,63,425,135],[305,16,317,119],[230,10,475,140],[300,75,370,158],[432,9,273,58],null,[287,44,274,97],[292,33,318,114]][n];
 const [x,y,W,H]=sky;
 c.save();c.globalCompositeOperation='screen';
 c.beginPath();c.rect(x,y,W,H);c.clip();
 for(let i=0;i<4;i++){
  const p=frac(t*.017+i*.253+.09);
  c.save();c.translate(x+p*W,y+H*(.36+.28*frac(i*.62)));
  c.scale(1,.26);c.globalAlpha*=sin(p*PI)**2*.63;
  for(let j=0;j<5;j++)glow(j*18-36,16*sin(j*4),32+13*sin(j*2.35+2),'#ffd8b42d');
  c.restore()
 }
 c.restore();
 if(n===2){
  c.save();c.globalCompositeOperation='screen';
  const opacity=c.globalAlpha;for(let j=0;j<124;j++){
   const f=frac(.618*j),x=138+616*frac(j*.3863)+5*sin(t*.71+j),y=330+f*113+1.6*sin(j*t*.03);
   if(x>350&&x<511)continue;
   c.globalAlpha=opacity*clamp(.24+.27*sin(t*2.7+j))*clamp(1.3-f);
   c.fillStyle='#ffbb69';c.fillRect(x,y,3+f*13,1.1)
  }
  c.restore()
 }
}
// Separate the moving silhouettes from the still sky once per illustration.
function flightLayers(n,im){
 if(sets.has(n))return sets.get(n);
 const back=surface(760,504),kite=n===0;
 back.drawImage(im,kite?4:772,kite?4:516,760,504,0,0,760,504);
 const tex=back.getImageData(0,0,760,504),src=tex.data.slice();
 const bounds=kite?[465,11,673,246]:[569,84,673,134];
 for(let y=bounds[1];y<bounds[3];y++)for(let x=bounds[0];x<bounds[2];x++){
  const line=Math.abs(x-(471+(246-y)*.58));
  let mask=0,dx=0,dy=0;
  if(kite){
   if(y>53&&line<8){mask=smooth((8-line)/4);dx=-10}
   const face=Math.hypot((x-586)/28,(y-44)/33);
   if(face<1){mask=Math.max(mask,smooth((1-face)*4));dx=88}
   if(x>590&&y>53&&y<105){
    const tail=smooth((x-590)/6)*smooth((669-x)/10)*smooth((y-53)/10)*smooth((105-y)/8);
    if(tail>mask){mask=tail;dx=86;dy=0}
   }
  }else{
   const dist=Math.abs(y-(110-(x-620)*.255));
   mask=smooth((x-571)/11)*smooth((672-x)/12)*smooth((19-dist)/8);
   dx=x<618?-59:0;dy=x<618?17:34
  }
  if(!mask)continue;
  const to=4*(760*y+x),from=to+4*(760*dy+dx);
  for(let k=0;k<3;k++)tex.data[to+k]=mix(src[to+k],src[from+k],mask)
 }
 back.putImageData(tex,0,0);
 const set={base:back.canvas};
 if(!kite){
  const jet=surface(84,32);
  jet.clip(new Path2D('M2 14 L7 14 L18 19 L36 14 L24 8 L25 7 L43 12 Q77 -3 80 1 Q83 6 56 13 L55 17 L51 19 L49 17 L44 23 L42 23 L44 17 L20 25 L6 26 L9 23 Z'));
  jet.drawImage(im,1352,610,84,32,0,0,84,32);set.jet=jet.canvas
 }
 sets.set(n,set);return set
}
function fly(n,t,im){
 const set=flightLayers(n,im);c.drawImage(set.base,0,0);
 if(!n){
  const a=.52+.134*sin(t*.85)+.03*sin(t*2.35);
  const x=471+219*sin(a),y=246-219*cos(a)+6*sin(t*1.7);
  c.save();c.lineWidth=.9;c.strokeStyle='#6b331dab';c.beginPath();c.moveTo(471,246);
  c.quadraticCurveTo(455+(x-471)*.49+5*sin(t),134,x,y);c.stroke();
  c.translate(x,y);c.rotate(-.27+.16*sin(1.71*t)+.06*cos(3.2*t));
  c.fillStyle='#cc2711';c.strokeStyle='#771e16';
  const face=new Path2D('M0 -21 L19 -3 L0 24 L-19 -3Z');c.fill(face);c.stroke(face);
  c.fillStyle='#9f1d0a';c.fill(new Path2D('M0 -21 L0 24 L-19 -3Z'));
  stroke(c,0,-21,0,24,'#691610',.85);
  c.beginPath();c.moveTo(-19,-3);c.quadraticCurveTo(0,-10,19,-3);c.stroke();
  c.rotate(.58);c.translate(13,20);
  for(let i=0;i<35;i++){
   const u=i/35,v=(i+1)/35;
   const lift=f=>f*(39+13*sin(3.3*t-9*f))+6*sin(f*PI);
   stroke(c,u*70,lift(u),v*70,lift(v),'#a6240c',2.8-2*u)
  }
  c.restore()
 }else{
  const f=frac(.38+t/14),x=404+420*f,y=178-145*f;
  c.save();c.clip(new Path2D('M452 27 L704 16 L710 177 L453 207 Z M712 14 L760 12 L760 179 L717 181 Z'));
  c.translate(x,y);c.scale(1.18-.37*f,1.18-.37*f);c.drawImage(set.jet,-40,-12);
  glow(-8,2,2+6*Math.pow(.5+.5*cos(t*3),5),'#ffbd77dc');c.restore()
 }
}
function glint(x,y,r,alpha){
 c.save();c.globalAlpha*=alpha;glow(x,y,r*1.9,'#ffb047cf');
 stroke(c,x-r,y,x+r,y,'#fff2bfc7',1.25);stroke(c,x,y-r*.63,x,y+r*.63,'#fff8cbce',.9);
 glow(x,y,3,'#ffffefff');c.restore()
}
function accents(n,t){
 c.save();c.globalCompositeOperation='screen';
 if(n===0||n===2){
  for(let i=0;i<9;i++){
   const a=frac(t*.32+i*.382);
   glint((n===0?622:181)+33*sin(i*7.26), (n===0?284:340)+i*7,4+4*a,sin(a*PI)**6)
  }
 }
 if(n===1){
  const q=frac(t/6.7+.065)*4.2;
  if(q<1){
   c.save();c.globalAlpha*=sin(q*PI);const x=602-236*q,y=17+107*q;
   const g=c.createLinearGradient(x,y,x+87,y-39);g.addColorStop(0,'#fff9d8');g.addColorStop(1,'#a2d0ff00');
   stroke(c,x,y,x+87,y-39,g,1.6);glow(x,y,9,'#bde7ffed');c.restore()
  }
  for(const [x,y,k] of [[525,304,0],[552,309,1],[532,324,2]]){
   const f=(.5+.5*cos(t*3.1-k*2.1))**3;
   glow(x,y,4+f*10,k===1?'#ffc248bf':'#7efadac9');glow(x,y,1+f*3,'#ffffffea')
  }
 }
 if(n===2){
  for(const [x,y,d] of [[288,375,0],[583,414,.35],[674,355,.7]]){
   for(let j=0;j<3;j++){
    const u=frac(t*.255+d-j*.095);
    c.save();c.globalAlpha*=.78*(1-smooth(u))*smooth(10*u);c.beginPath();
    c.ellipse(x,y,1+59*u,1+9*u,0,0,tau);c.lineWidth=1.3-u;c.strokeStyle='#ffd992';c.stroke();c.restore()
   }
  }
  glint(441,174,13,Math.pow(.5+.5*cos(1.7*t),6))
 }
 if(n===3){
  // Fixed airfield lamps, clipped to clear glass in the painted frame.
  c.save();
  c.clip(new Path2D('M212 324H434V350H212Z M443 324H486V350H443Z M584 324H713V350H584Z M727 324H760V350H727Z'));
  for(const [x,y] of [[229,336],[246,338],[294,340],[351,338],[397,337],[424,337],[455,337],[474,337],[598,337],[624,337],[656,336],[686,335],[704,335],[742,335]]){
   glow(x,y,4.2,'#ffd39294');
   glow(x,y,1.65,'#fff4ccea')
  }
  c.restore()
 }
 if(n===4||n===6||n===7){
  const lamps=n===4?[[311,309],[419,296],[590,317],[674,343],[387,353]]:n===6?[[537,213],[392,222],[302,218],[519,181],[666,199]]:[[568,204],[718,195],[643,185],[265,180],[505,263]];
  lamps.forEach(([x,y],i)=>glint(x,y,6+i%3,.12+.85*(.5+.5*sin(t*1.76+i*2.1))**4))
 }
 if(n===7){
  for(let i=0;i<3;i++){
   const u=frac(.27*t+i/3),x=574+i*3+sin(t*1.5+i)*5,y=364-u*66;
   c.save();c.globalAlpha*=sin(PI*u)*.46;c.beginPath();c.moveTo(x,y);
   c.bezierCurveTo(x-15,y-16,x+18,y-23,x-3,y-36);
   const g=c.createLinearGradient(x,y,x,y-36);
   g.addColorStop(0,'#fff2dd00');g.addColorStop(.5,'#fff2dd');g.addColorStop(1,'#fff2dd00');
   c.lineWidth=2+2*u;c.strokeStyle=g;c.stroke();c.restore()
  }
  c.save();c.clip(new Path2D('M456 311 L532 313 L524 379 L489 376 Z'));
  let p=frac(t/6)*7;
  for(let j=0;j<7;j++){
   const y=320+j*7,len=(23+21*frac(.64*j))*clamp(p-j);
   stroke(c,469,y,469+len,y+1,j%2?'#ffc881a6':'#99deffbd',2);
   if(Math.floor(p)===j)stroke(c,472+len,y-2,472+len,y+4,'#ffe9b8',1.7)
  }
  c.restore()
 }
 c.restore()
}

function draw(p){
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);
 const t=clockTime;
 for(let i=Math.floor(p);i<=Math.ceil(p);i++){
  const n=[0,1,2,3,4,6,7][i];
  const im=art[n>>2];if(!im.naturalWidth)continue;
  const d=i-p,fade=i===Math.floor(p)?1:smooth(frac(p));
  const scale=Math.max(w/760,h/504)*(1.025+.017*sin(t*.18+n)+.047*Math.abs(d));
  const a=[.67,.61,.59,.74,.5,.5,.56,.58][n],v=[.045,.52,.52,.5,.41,.5,.44,.54][n];
  const x=clamp(a+.08*sin(.17*t+n)-d*.33)*(w-760*scale),y=clamp(v+(n===0?.016:.04)*cos(.18*t)-d*.21)*(h-504*scale);
  c.save();c.globalAlpha=fade;c.translate(x,y);c.scale(scale,scale);
  if(n===4||n===6){const set=scenery(n,im);c.drawImage(set.base,0,0);vehicles(n,routeTime[i],set)}
  else if(n===0||n===3)fly(n,routeTime[i],im);
  else c.drawImage(im,4+768*(n%2),4+512*((n>>1)%2),760,504,0,0,760,504);
  atmosphere(n,t);light(n,t);accents(n,routeTime[i]);c.restore()
 }
}
const lastChapter=chapters.length-1;
rail.style.setProperty('--inset',50/chapters.length+'%');
const buttons=chapters.map(([short,when,title],i)=>{
 const btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-label',when+' — '+title);
 btn.innerHTML='<span class="jwide">'+short+'</span><span class="jcompact">'+String(i+1).padStart(2,'0')+'</span>';
 btn.querySelector('.jwide').textContent=tr(short);btn.setAttribute('aria-label',tr(when)+' — '+tr(title));btn.onclick=()=>go(i);rail.append(btn);return btn
});

const [prev,next]=find('.jcontrols').querySelectorAll('button');
function go(i){
 if(i>lastChapter){document.querySelector('#engineering').scrollIntoView();return}
 const y=scrollY+root.getBoundingClientRect().top-offset+Math.max(i,0)/lastChapter*travel;
 window.scrollTo({top:Math.round(y),behavior:reduce.matches?'instant':'smooth'})
}
prev.onclick=()=>go(active-1);next.onclick=()=>go(active+1);
// Rely on native clicks for taps so that vertical panning and pinch zoom remain native.
const main=find('.jmain');
let press=null;
main.addEventListener('pointerdown',e=>{
 press=e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY,top:scrollY}:null;
});
main.addEventListener('pointermove',e=>{
 if(press&&press.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)press=null;
});
main.addEventListener('pointercancel',()=>{press=null});
main.addEventListener('click',e=>{
 const start=press;press=null;
 if(e.defaultPrevented||!window.getSelection()?.isCollapsed)return;
 if(e.detail&&(!start||Math.abs(scrollY-start.top)>6||Math.hypot(e.clientX-start.x,e.clientY-start.y)>10))return;
 go(active+1);
});
stage.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
 e.preventDefault();const position=Math.round(lastChapter*clamp((offset-root.getBoundingClientRect().top)/travel));go(e.key==='Home'?0:e.key==='End'?lastChapter:position+(e.key==='ArrowRight'?1:-1))
});
let visual,settle,scrolling=false;
function paint(){
 frame=0;const box=root.getBoundingClientRect();
 if(box.top>innerHeight||box.bottom<0)return;
 const p=lastChapter*clamp((offset-box.top)/travel),index=Math.round(p);
 if(box.top<=offset+4&&box.bottom>=stage.offsetHeight+offset-4&&root.dataset.viewed!==String(index)){root.dataset.viewed=String(index);window.dispatchEvent(new CustomEvent("storyChapter",{detail:index}))}
 if(index!==active){
 active=index;canvas.setAttribute("aria-label",tr(captions[index]));
 const [,when,title,story]=chapters[index].map(tr);
 find('#jcount').textContent='0'+(index+1)+' / '+String(chapters.length).padStart(2,'0');
 copy.children[0].textContent=when;copy.children[1].textContent=title;copy.children[2].textContent=story;
 if(!reduce.matches)copy.animate?.([{opacity:.32,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
 buttons.forEach((btn,i)=>{btn.classList.toggle('passed',i<=index);if(i===index)btn.setAttribute('aria-current','step');else btn.removeAttribute('aria-current')});
 prev.disabled=!index;next.setAttribute('aria-label',tr(index===lastChapter?'Continue to selected work':'Next chapter'));next.textContent=index===lastChapter?'↓':'→';
 find('.jhint').textContent=index===lastChapter?'':tr('Tap or scroll ↓')
 }
 rail.style.setProperty('--travel',p/lastChapter);
 const target=scrolling?p:index;
 if(reduce.matches||visual===undefined||Math.abs(visual-target)>1.3)visual=reduce.matches?index:target;
 else visual+=.29*(target-visual);
 if(Math.abs(target-visual)<.003)visual=target;else queue();
 const now=performance.now();
 const moving=!reduce.matches&&!document.hidden&&box.bottom>offset&&box.top<innerHeight;
 if(moving){
  const elapsed=wall?Math.min(.08,(now-wall)/1000):0;clockTime+=elapsed;routeTime[index]+=elapsed;
  wall=now;last=-1;
  if(!timer)timer=setTimeout(()=>{timer=0;queue()},index===lastChapter?48:30)
 }else wall=0;

 if(last!==visual){draw(visual);last=visual}
}
function queue(){if(!frame)frame=requestAnimationFrame(paint)}
function size(){
 const ratio=Math.min(2,devicePixelRatio||1,Math.sqrt(1500000/Math.max(1,canvas.clientWidth*canvas.clientHeight)));
 offset=document.querySelector('header').offsetHeight;
 root.style.setProperty('--head',offset+'px');
 travel=Math.round(stage.offsetHeight*.63)*lastChapter;
 root.style.height=stage.offsetHeight+travel+'px';
 w=canvas.width=Math.round(canvas.clientWidth*ratio);h=canvas.height=Math.round(canvas.clientHeight*ratio);
 last=-1;queue()
}
root.hidden=false;
size();new ResizeObserver(size).observe(canvas);
window.addEventListener('resize',size);window.addEventListener('scroll',()=>{scrolling=true;clearTimeout(settle);settle=setTimeout(()=>{scrolling=false;queue()},120);queue()},{passive:true});
reduce.addEventListener('change',()=>{wall=0;last=-1;queue()});
document.addEventListener('visibilitychange',()=>{wall=0;queue()});
if(['#education','#experience','#engineering','#vera','#about','#contact'].includes(location.hash))document.querySelector(location.hash)?.scrollIntoView();
})();
const mapped={journey:'about',lab:'vera',architecture:'vera',pipeline:'vera',capture:'vera',retrieval:'vera',search:'vera',operations:'vera',work:'engineering'};
function route(){

 const id=location.hash.slice(1);
 const el=document.getElementById(Object.hasOwn(mapped,id)?mapped[id]:id);
 if(Object.hasOwn(mapped,id))el.scrollIntoView()
}
// Follow links from articles and language switches once, then leave a shareable URL.
function tidySection(){
 const id=location.hash.slice(1);
 if(Object.hasOwn(mapped,id)||['home','content','about','engineering','vera','experience','education','notes','contact'].includes(id))clearSection();
}
window.addEventListener('pageshow',tidySection);
window.addEventListener('hashchange',()=>{route();tidySection()});route();
const zone='Europe/Luxembourg';
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',minute:'2-digit',second:'2-digit',timeZoneName:'short'});
const calendar=new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'numeric'});
let lastMonth;
function refreshProfile(){
 const now=new Date();
 document.getElementById('localClock').textContent=clock.format(now);
 const current=calendar.format(now);
 if(current===lastMonth)return;
 lastMonth=current;
 const [month,year]=current.split('/').map(Number);
 // Jul 2018–Aug 2020 and Mar 2022–Feb 2023, then Dec 2023 onwards.
 const total=26+12+(year-2023)*12+month-12;
 const years=Math.floor(total/12),months=total%12;
 const duration=(value,unit)=>new Intl.NumberFormat(language,{style:'unit',unit,unitDisplay:'long'}).format(value);
 document.getElementById('years').textContent=duration(years,'year')+(months?' '+duration(months,'month'):'');
}
refreshProfile();
setInterval(refreshProfile,1000);

(()=>{
// Only approved aggregate snapshots belong here: {date:"YYYY-MM-DD", totals:[day,week,month,year]}.
const snapshot=null;
const panel=document.getElementById('usage'), query=s=>panel.querySelector(s);
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const asOf=snapshot?.date||today;
const iso=d=>d.toISOString().slice(0,10);
function starts(date){
 const d=new Date(date+'T00:00:00Z');
 d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);
 return [date,iso(d),date.slice(0,7)+'-01',date.slice(0,4)+'-01-01'];
}
const from=starts(asOf);
const names=asOf===today?['Today','This week','This month','This year']:['Day','Week to date','Month to date','Year to date'];
const nice=s=>new Date(s).toLocaleDateString(language,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
let fmt=new Intl.NumberFormat(language);
function localizeUsage(){
fmt=new Intl.NumberFormat(language);
query('#usageStatus').textContent=tr(snapshot?'Professional use':'Preview · Unpublished totals');
query('#usageDates').textContent=tr('Through')+' '+nice(asOf)+' · '+tr('Luxembourg time');
 }
localizeUsage();
query('.bars').innerHTML=names.map((n,i)=>'<div class="period"><span>'+tr(n)+'<small>'+nice(from[i])+'</small></span><div aria-hidden="true" class="track"><i></i></div><output></output></div>').join('');
function draw(values){
 const max=Math.max(1,...values);
 panel.querySelectorAll('.period').forEach((el,i)=>{
 const v=values[i];
 el.querySelector('output').textContent=v===null?'—':fmt.format(v);
 el.querySelector('i').style.width=(100*v/max)+'%';
 });
}
function sumDaily(csv,date){
 const rows=csv.trim().replace(/^\uFEFF/,'').split(/\r?\n/);
 if(!/^date,tokens$/i.test(rows.shift().trim()))throw Error(tr('Use date,tokens as the header.'));
 const map=new Map();
 for(const line of rows){
 const m=/^(\d{4}-\d\d-\d\d),(\d+)$/.exec(line.trim());
 if(!m||!Number.isFinite(Date.parse(m[1]))||iso(new Date(m[1]))!==m[1]||map.has(m[1])||!Number.isSafeInteger(+m[2]))throw Error(tr('Check for invalid dates, duplicate dates or invalid counts.'));
 map.set(m[1],+m[2]);
 }
 return starts(date).map(start=>{
 let sum=0;
 for(let d=new Date(start);iso(d)<=date;d.setUTCDate(d.getUTCDate()+1)){
 if(!map.has(iso(d)))return null;
 sum+=map.get(iso(d));
 }
 return Number.isSafeInteger(sum)?sum:null;
 });
}
if(snapshot)draw(snapshot.totals);
else{
 query('fieldset').hidden=false;
 query('.inputs').innerHTML=names.map(n=>'<label>'+tr(n)+'<input autocomplete="off" type="text" inputmode="numeric" placeholder="'+tr('Tokens')+'"></label>').join('');
 const inputs=[...panel.querySelectorAll('.inputs input')],file=query('#dailyFile'),error=query('#usageError');
 const update=()=>{
 const values=inputs.map(el=>el.value===''?null:/^\d+$/.test(el.value)&&Number.isSafeInteger(+el.value)?+el.value:NaN);
 const bad=values.some((v,i)=>v!==null&&(!Number.isFinite(v)||values.some((w,j)=>w!==null&&((from[i]<from[j]&&v<w)||(from[i]===from[j]&&v!==w)))));
 error.textContent=bad?tr('Check the counts. Longer periods must include the totals of any shorter periods they contain.') :'';
 draw(bad?[null,null,null,null]:values);
 };
 query('.inputs').oninput=()=>{file.value='';update()};
 file.onchange=async()=>{
 const selected=file.files[0];if(!selected)return;
 try{
 if(selected.size>1000000)throw Error(tr('Use a daily totals CSV under 1 MB.'));
 const values=sumDaily(await selected.text(),today);
 if(file.files[0]!==selected)return;
 inputs.forEach((el,i)=>el.value=values[i]??'');
 update();
 if(values.includes(null))error.textContent=tr('A dash means one or more days are missing for that period.');
 }catch(e){inputs.forEach(el=>el.value='');update();error.textContent=e.message}
 };
 update();
}

function show(){panel.hidden=!snapshot&&location.hash!=='#usage';if(location.hash==='#usage')panel.scrollIntoView({block:'start'})}
show();window.addEventListener('hashchange',show);
})();


;(()=>{
 const section=document.getElementById('contact'),form=section.querySelector('form');
 const status=form.querySelector('.response'),button=form.querySelector('button'),label=button.querySelector('span');
 const ready=label.textContent;
 const slot=form.querySelector('.captcha-slot');
 let widget=null,started=false,failed=false;
 function explain(message){
  status.dataset.ok='false';status.textContent=message
 }
 function unavailable(){failed=true;explain(slot.dataset.unavailable)}
 function loadCheck(){
  if(started)return;
  started=true;
  const script=document.createElement('script');
  window.portfolioCaptchaReady=()=>{
   try{
    widget=window.hcaptcha.render('human-check',{
     sitekey:'50b2fe65-b00b-4b9e-ad62-3ba471098be2',
     theme:'dark',size:slot.clientWidth<310?'compact':'normal',
     callback:()=>{failed=false;status.textContent=''},
     'expired-callback':()=>explain(slot.dataset.check),
     'error-callback':unavailable
    })
   }catch{unavailable()}
  };
  script.src='https://js.hcaptcha.com/1/api.js?onload=portfolioCaptchaReady&render=explicit&recaptchacompat=off&hl='+document.documentElement.lang;
  script.async=true;script.onerror=unavailable;document.head.append(script)
 }
 form.addEventListener('focusin',loadCheck,{once:true});
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();loadCheck()}
  },{rootMargin:'320px'});
  observer.observe(form)
 }else loadCheck();
 const valid=()=>[form.elements.namedItem('name'),form.elements.namedItem('message')];
 for(const input of valid())input.addEventListener('input',()=>input.setCustomValidity(''));
 form.addEventListener('input',()=>{status.textContent='';section.classList.remove('sent')});
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(button.disabled)return;
  for(const field of valid()){
   if(!field.value.trim()){field.setCustomValidity(form.dataset.blank);field.reportValidity();return}
  }
  const data=new FormData(form);
  if(data.get('botcheck'))return;
  loadCheck();
  const proof=widget===null?'':window.hcaptcha.getResponse(widget);
  if(!proof){
   explain(failed?slot.dataset.unavailable:slot.dataset.check);
   slot.focus();return
  }
  data.set('h-captcha-response',proof);
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
  button.disabled=true;label.textContent=form.dataset.wait;status.textContent='';
  const fields=[...form.querySelectorAll('label input,label textarea')];
  fields.forEach(el=>el.readOnly=true);
  try{
   const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},credentials:'omit',referrerPolicy:'origin',signal:controller.signal});
   if(!response.ok||(await response.json()).success!==true)throw Error('Submission not confirmed');
   form.reset();section.classList.add('sent');status.dataset.ok='true';status.textContent=form.dataset.success
  }catch{
   status.dataset.ok='false';status.textContent=form.dataset.error
  }finally{
   clearTimeout(timeout);fields.forEach(el=>el.readOnly=false);button.disabled=false;label.textContent=ready;window.hcaptcha.reset(widget)
  }
 })
})();
