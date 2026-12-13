(() => {
 const lab=document.querySelector('[data-index-lab]');
 if(!lab)return;
 const buttons=[...lab.querySelectorAll('button')], panels=[...lab.querySelectorAll('.scenario')];
 const select=i=>{
   buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
   panels.forEach((p,k)=>p.hidden=k!==i);
   lab.querySelector('[role=status]').textContent=panels[i].querySelector('.count').textContent+' '+panels[i].querySelector('p').textContent;
 };
 buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
 select(0);lab.querySelector('.options').hidden=false;
})();
