(() => {
  const {icon,locations,apps,state}=Atlas;
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const dlg=$('#chapter'), content=$('#chapter-content');
  const aliases={valores:'loja',historias:'alunos',conversa:'aula','pratica-reunioes':'aula','pratica-entrevistas':'aula','pratica-cotidiano':'aula'};
  const worlds={jornada:['Mapa da jornada','Vale da','Retomada'],cyberpunk:['Rede de transmissão','Cidade','Sinal']};
  const oldModes={pixel:'jornada',orbital:'cyberpunk',terminal:'computador'};
  let restoreTarget=null, ticket=0, ready=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const entryParams = new URLSearchParams(location.search);
  const proposedFrequency = Number(entryParams.get('aulas'));
  if ([1, 2, 3].includes(proposedFrequency)) state.frequency = proposedFrequency;
  const proposalLink = $('.return-offer');
  const proposalUrl = new URL('index.html', location.href);
  if ([1, 2, 3].includes(proposedFrequency)) {
    proposalUrl.searchParams.set('aulas', String(proposedFrequency));
  }
  proposalLink.href = proposalUrl.href;

  $$('[data-icon]').forEach(e=>{e.innerHTML=icon(e.dataset.icon);e.setAttribute('aria-hidden','true');});
  function address(id='',push=false){
    if(location.protocol==='file:')return;
    const url=new URL(location.href);
    url.searchParams.delete('arte');url.searchParams.delete('nome');url.searchParams.set('mundo',state.mode);url.hash=id;
    if(state.font==='auto')url.searchParams.delete('fonte');else url.searchParams.set('fonte',state.font);
    if(url.href!==location.href)history[push?'pushState':'replaceState']({mundo:state.mode},'',url);
  }
  function checkSeen(id){
    if(locations.some(p=>p.id===id&&p.id!=='inicio'))state.seen.add(id);
    $('#seen-count').textContent=state.seen.size+' de 5 locais';
    $('#pips').innerHTML=locations.slice(1).map(p=>'<i class="'+(state.seen.has(p.id)?'lit':'')+'"></i>').join('');
    AtlasTravel.refresh();
  }
  function closeScene(returnFocus=true){
    if(!dlg.open)return;
    dlg.close();
    if(returnFocus){const target=restoreTarget?.isConnected?restoreTarget:$('#follow');target?.focus({preventScroll:true});}
  }
  function dismiss(){closeScene();address('',false);}
  function showScene(id){
    checkSeen(id);
    const point=locations.find(p=>p.id===id);
    const strap=state.mode==='cyberpunk'?'Transmissão · '+(point?.city??'Arquivo'):point?.map??'Atlas do Inglês';
    $('#place-strap').innerHTML=icon(point?.icon??apps[id].icon)+'<span>'+strap+'</span>';
    dlg.dataset.place=id;AtlasChapters.fill(content,id,'scene');
    if(!dlg.open)dlg.showModal();
    content.scrollTop=0;
    const heading=content.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
    if(!reduced.matches&&dlg.animate){
      const marker=$('[data-marker="'+id+'"]'),a=marker?.getBoundingClientRect(),b=dlg.getBoundingClientRect();
      const dx=a?Math.max(-180,Math.min(180,(a.left+a.width/2)-(b.left+b.width/2))):0;
      const dy=a?Math.max(-105,Math.min(105,(a.top+a.height/2)-(b.top+b.height/2))):15;
      dlg.animate([{opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.83)'},{opacity:1,transform:'none'}],{duration:250,easing:'cubic-bezier(.2,.85,.25,1)'});
    }
  }
  function jump(id,options={}){
    if(id==='mapa'){changeMode('jornada');return;}
    if(!apps[id])return;
    const n=++ticket;
    if(!dlg.open&&document.activeElement instanceof HTMLElement)restoreTarget=document.activeElement;
    const record=()=>{if(options.record!==false)address(id,true);};
    if(state.mode==='computador'){record();checkSeen(id);AtlasDesktop.open(id);return;}
    if(id==='terminal'){changeMode('computador',false);AtlasDesktop.open('terminal');return;}
    if(id==='diario'){record();AtlasTravel.stop();showScene(id);return;}
    closeScene(false);
    const at=AtlasTravel.position(id);
    if(options.instant){AtlasTravel.switchWorld(at);record();showScene(id);}
    else AtlasTravel.move(at,()=>{if(n===ticket){record();showScene(id);}});
  }
  function changeMode(mode,write=true){
    if(!['jornada','computador','cyberpunk'].includes(mode))mode='jornada';
    ++ticket;AtlasTravel.stop();closeScene(false);
    state.mode=mode;document.documentElement.dataset.mode=mode;
    $$('[data-mode-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.modeChoice===mode)));
    const os=mode==='computador',city=mode==='cyberpunk';
    $('#desktop').hidden=!os;$('#travel').hidden=os;$('#dialogue').hidden=os;$('#map-caption').hidden=os;$('#travel-tip').hidden=os;
    $('.map-compass').hidden=os||city;$('#radio-rail').hidden=!city;
    $('#status-title').textContent=os?'Janela ativa':city?'Frequência atual':'Local atual';
    $('#travel').setAttribute('aria-label',city?'Cidade Sinal. Role para sintonizar as estações.':'Caminho. Role para viajar ou escolha um destino.');
    if(os)AtlasDesktop.show();
    else{
      const words=worlds[mode];$('#area-label').textContent=words[0];
      $('#world-name').innerHTML=words[1]+' <em>'+words[2]+'</em>';
      $('#travel-tip span').textContent=city?'Role para sintonizar':'Role para caminhar';
      AtlasTravel.switchWorld();
    }
    if(write)address('',true);
  }
  function refresh(root,btn){
    const scene=root===content, id=root.dataset.app;
    const attrs=[...btn.attributes].filter(a=>a.name.startsWith('data-'));
    const attr=attrs[0], selector=attr?'['+attr.name+'="'+CSS.escape(attr.value)+'"]':null;
    const top=root.scrollTop;
    AtlasChapters.fill(root,id,scene?'scene':'os-'+id);root.scrollTop=top;
    if(scene){const h=root.querySelector('h2');h.tabIndex=-1;}
    if(selector)root.querySelector(selector)?.focus({preventScroll:true});
    $$('.app-content').forEach(other=>{
      if(other===root||other.closest('.os-window').hidden||!['diario','contato','loja','alunos'].includes(other.dataset.app))return;
      if(other.dataset.app==='contato'&&other.contains(document.activeElement))return;
      AtlasChapters.fill(other,other.dataset.app,'os-'+other.dataset.app);
    });
  }
  const actions={refresh,go:jump};
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-mode-choice],[data-open]');
    if(b){if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;e.preventDefault();if(b.dataset.modeChoice){if(b.dataset.modeChoice!==state.mode)changeMode(b.dataset.modeChoice);}else jump(b.dataset.open);return;}
    const root=e.target.closest('.app-content,#chapter-content');if(root)AtlasChapters.handle(root,e,actions);
  });
  document.addEventListener('input',e=>{if(e.target.matches('[data-draft]'))state.draft=e.target.value;});
  document.addEventListener('change',e=>{if(!e.target.matches('[data-font]'))return;state.font=e.target.value;document.documentElement.dataset.font=state.font;address(location.hash.slice(1));});
  document.addEventListener('submit',e=>{
    const form=e.target.closest('[data-command]');if(!form)return;e.preventDefault();
    const input=form.querySelector('input'),v=input.value;input.value='';AtlasChapters.command(v,jump,form.closest('.app-content'));
  });
  document.addEventListener('keydown',e=>{
    const selected=e.target.closest('[data-profile]');if(!selected)return;
    const keys={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1,Home:0,End:2};if(!Object.hasOwn(keys,e.key))return;
    e.preventDefault();const next=['Home','End'].includes(e.key)?keys[e.key]:(Number(selected.dataset.profile)+keys[e.key]+3)%3;
    selected.closest('.roster-pick').querySelector('[data-profile="'+next+'"]').click();
  });
  $('#close-place').addEventListener('click',dismiss);
  dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
  dlg.addEventListener('click',e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();});
  function fromAddress(){
    const url=new URL(location.href),qs=url.searchParams,mode=qs.get('mundo')||oldModes[qs.get('arte')]||'jornada';
    const ft=qs.get('fonte');state.font=['crimson','chakra','space','pixelify'].includes(ft)?ft:'auto';document.documentElement.dataset.font=state.font;
    if(!ready||mode!==state.mode)changeMode(mode,false);
    const hash=url.hash.slice(1),id=aliases[hash]||hash;
    if(hash.startsWith('pratica-')&&Object.hasOwn(Atlas.lessons,hash.slice(8)))state.topic=hash.slice(8);
    if(apps[id])jump(id,{record:false,instant:true});
    else {closeScene(false);if(ready&&state.mode==='computador')AtlasDesktop.home();}
    ready=true;
  }
  window.addEventListener('popstate',fromAddress);
  window.addEventListener('hashchange',()=>{if((aliases[location.hash.slice(1)]||location.hash.slice(1))!==content.dataset.app||!dlg.open)fromAddress();});
  AtlasDesktop.init(jump,id=>address(id??'',false));AtlasTravel.init(jump);fromAddress();checkSeen('inicio');
})();
