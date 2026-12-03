window.AtlasDesktop = (() => {
  const {icon,apps,state}=Atlas, area=document.querySelector('#windows'), tasks=document.querySelector('#tasks');
  const windows=new Map();
  let high=0,active=null,initialized=false,go,onWindowChange;
  function focusApp(id,focus=true){
    const el=windows.get(id);if(!el)return;
    active=id;el.hidden=false;el.style.zIndex=++high;
    for(const [key,w] of windows)w.classList.toggle('focused',!w.hidden&&key===id);
    tasks.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.task===id)));
    if(focus){const target=id==='terminal'?el.querySelector('input'):el.querySelector('.win-title');target?.focus({preventScroll:true});}
    document.querySelector('#location').textContent=apps[id].name;
  }
  function listTasks(){
    tasks.innerHTML=[...windows.keys()].map(k=>`<button type="button" data-task="${k}" aria-pressed="${k===active}" aria-label="Restaurar ${apps[k].name}">${icon(apps[k].icon)}<span>${apps[k].name}</span></button>`).join('');
  }
  function topVisible(){
    const item=[...windows].filter(([,w])=>!w.hidden).sort((a,b)=>Number(b[1].style.zIndex)-Number(a[1].style.zIndex))[0];
    active=null;if(item)focusApp(item[0]);else {document.querySelector('#location').textContent='Área de trabalho';document.querySelector('#os-start').focus({preventScroll:true});}
  }
  function control(id,cmd){
    const el=windows.get(id);if(!el)return;
    if(cmd==='max'){const expanded=el.classList.toggle('maximized');el.querySelector('[data-win="max"]').setAttribute('aria-pressed',String(expanded));focusApp(id,false);return;}
    if(cmd==='min')el.hidden=true;
    if(cmd==='close'){el.remove();windows.delete(id);}
    if(active===id)topVisible();listTasks();onWindowChange?.(active);
  }
  function keepInBounds(el){
    if(el.classList.contains('maximized')||area.clientWidth<640||el.hidden)return;
    const maxX=Math.max(0,area.clientWidth-el.offsetWidth),maxY=Math.max(0,area.clientHeight-49);
    el.style.left=Math.min(maxX,Math.max(0,el.offsetLeft))+'px';el.style.top=Math.min(maxY,Math.max(0,el.offsetTop))+'px';
  }
  function drag(title,el){
    title.addEventListener('pointerdown',e=>{
      if(e.button!==0||e.target.closest('button')||el.classList.contains('maximized')||area.clientWidth<640)return;
      const x=e.clientX,y=e.clientY,left=el.offsetLeft,top=el.offsetTop;title.setPointerCapture(e.pointerId);
      function update(ev){el.style.left=Math.max(0,Math.min(area.clientWidth-el.offsetWidth,left+ev.clientX-x))+'px';el.style.top=Math.max(0,Math.min(area.clientHeight-48,top+ev.clientY-y))+'px';}
      function end(){title.removeEventListener('pointermove',update);title.removeEventListener('lostpointercapture',end);}
      title.addEventListener('pointermove',update);title.addEventListener('lostpointercapture',end);
    });
    title.addEventListener('dblclick',e=>{if(!e.target.closest('button'))control(el.dataset.winId,'max');});
  }
  function open(id,focus=true){
    if(!apps[id])return;
    if(windows.has(id)){AtlasChapters.fill(windows.get(id).querySelector('.app-content'),id,'os-'+id);focusApp(id,focus);return;}
    const el=document.createElement('section');el.className='os-window';el.dataset.winId=id;
    el.setAttribute('role','dialog');el.setAttribute('aria-label',apps[id].name);
    el.innerHTML=`<div class="win-head"><span class="win-title" tabindex="-1">${icon(apps[id].icon)}${apps[id].name}</span><div class="win-tools">
      <button data-win="min" aria-label="Minimizar ${apps[id].name}">${icon('min')}</button><button data-win="max" aria-label="Maximizar ou restaurar ${apps[id].name}" aria-pressed="false">${icon('max')}</button><button data-win="close" aria-label="Fechar ${apps[id].name}">${icon('close')}</button></div></div><div class="app-content"></div>`;
    const shift=(windows.size%5)*19;el.style.setProperty('--offset',shift+'px');
    windows.set(id,el);area.append(el);AtlasChapters.fill(el.querySelector('.app-content'),id,'os-'+id);
    el.addEventListener('pointerdown',()=>{if(active!==id)focusApp(id,false);});
    el.addEventListener('focusin',()=>{if(active!==id)focusApp(id,false);});
    el.querySelector('.win-tools').addEventListener('click',e=>{const b=e.target.closest('[data-win]');if(b)control(id,b.dataset.win);});
    drag(el.querySelector('.win-head'),el);listTasks();focusApp(id,focus);
  }
  function init(onOpen,onChange){
    go=onOpen;onWindowChange=onChange;
    document.querySelector('#launchers').innerHTML=['felipe','aula','alunos','loja','contato','diario'].map(k=>`<button data-launch="${k}"><i>${icon(apps[k].icon)}</i><span>${apps[k].name}</span></button>`).join('');
    document.querySelector('#launchers').addEventListener('click',e=>{const b=e.target.closest('[data-launch]');if(b)go(b.dataset.launch);});
    document.querySelector('#os-start').addEventListener('click',()=>go('terminal'));
    tasks.addEventListener('click',e=>{const b=e.target.closest('[data-task]');if(b)go(b.dataset.task);});
    area.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){e.preventDefault();control(active,'min');}});
    new ResizeObserver(()=>{if(state.mode==='computador')windows.forEach(keepInBounds);}).observe(area);
  }
  function show(){
    if(!initialized){initialized=true;open('terminal',false);}
    else if(active)focusApp(active,false);
    else document.querySelector('#location').textContent='Área de trabalho';
  }
  function home(){
    for(const el of windows.values())el.hidden=true;
    active=null;listTasks();
    if(windows.has('terminal'))focusApp('terminal',false);
    else document.querySelector('#location').textContent='Área de trabalho';
  }
  return {init,open,show,home};
})();
