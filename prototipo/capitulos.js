window.AtlasChapters = (() => {
  const {icon,locations,apps,lessons,profiles,prices,state,money,rhythm,formatName,message}=Atlas;
  const status=(text,scope)=>{ const live=scope.querySelector('[data-notice]'); if(live) live.textContent=text; };
  const note=()=>'<p class="notice" role="status" data-notice></p>';
  const call=(name,id,symbol='compass')=>`<button type="button" class="act" data-go="${id}">${icon(symbol)}${name}</button>`;
  function guide(){
    return `<div class="character-sheet">
      <div class="character-art"><img src="assets/guia.webp" alt="Avatar ilustrado do guia, de casaco azul e lenço dourado."><span>Guia da jornada</span></div>
      <div class="sheet-text"><p class="eyebrow">Ficha de personagem</p><h2 data-title>Felipe Diniz</h2><p class="subtitle">Fundador da BEST · Professor de inglês há mais de 20 anos</p>
      <p>Eu também gosto de aprender explorando. Na sua primeira tentativa, eu escuto como você resolve a conversa. A próxima rodada parte do que você conseguiu fazer.</p>
      <dl class="attributes"><div><dt>Especialidade</dt><dd>Inglês para o trabalho e o dia a dia</dd></div><div><dt>Formação</dt><dd>Desenvolvimento de Jogos</dd></div><div><dt>Como te acompanho</dt><dd>Aulas online ao vivo e feedback em cada tarefa</dd></div></dl>
      ${call('Ir à oficina com Felipe','aula','chat')}</div></div>`;
  }
  function lesson(){
    const s=lessons[state.topic], answer=state.replies[state.topic], chosen=Number.isInteger(answer);
    return `<div class="lesson-view"><p class="eyebrow">Missão de conversa</p><h2 data-title>Oficina de fala</h2>
      <p class="muted">Escolha uma situação para ensaiar comigo.</p>
      <div class="pills" role="group" aria-label="Situação da aula">${Object.entries(lessons).map(([k,l])=>`<button data-topic="${k}" aria-pressed="${k===state.topic}">${l.label}</button>`).join('')}</div>
      <div class="speech-scene"><div class="speaker-row">${icon('chat')}<span>${s.role}</span></div><p class="english" lang="en">“${s.question}”</p><p>${s.situation}</p>
      <button class="under" data-hint aria-expanded="${!!state.hints[state.topic]}">${state.hints[state.topic]?'Recolher pista':'Pedir uma pista ao Felipe'}</button>${state.hints[state.topic]?`<p class="hint">${s.hint}</p>`:''}</div>
      <p class="choice-heading">O que você gostaria de dizer?</p><div class="choices">${s.options.map((x,i)=>`<button data-answer="${i}" aria-pressed="${answer===i}"><span>${String.fromCharCode(65+i)}</span>${x}</button>`).join('')}</div>
      ${chosen?`<div class="exchange-result" role="status"><p class="eyebrow">Sua fala</p><p lang="en">“${s.replies[answer]}”</p><p class="eyebrow">${s.role}</p><p lang="en">“${s.responses[answer]}”</p><div class="guide-feedback"><img src="assets/guia.webp" alt=""><p><b>Felipe</b>${s.feedback[answer]}</p></div></div>${call('Encontrar os outros viajantes','alunos','group')}`:''}</div>`;
  }
  function roster(){
    const p=profiles[state.profile];
    return `<div class="roster"><p class="eyebrow">Guilda dos alunos</p><h2 data-title>Seleção de personagens</h2>
      <p class="muted">Quem enfrenta um desafio parecido com o seu?</p>
      <div class="roster-layout"><div class="roster-pick" role="group" aria-label="Selecionar personagem">${profiles.map((v,i)=>`<button data-profile="${i}" aria-pressed="${state.profile===i}"><span class="portrait p${i}" aria-hidden="true"></span><span>${v.name}<small>${v.goal}</small></span></button>`).join('')}</div>
      <div class="roster-feature"><div class="portrait large p${state.profile}"></div><div><small>${p.goal}</small><h3>${p.title}</h3><p>${p.text}</p></div></div></div>
      <p class="fine">Personagens ilustrativos da prévia. Os depoimentos entram aqui com autorização dos alunos.</p>
      ${call('Visitar a loja de aulas','loja','bag')}</div>`;
  }
  function shop(){
    const item=state.format, times=state.frequency, selected=state.bag?.format===item && state.bag.frequency===times;
    return `<div class="shop"><div class="market-scene"><p class="eyebrow">Mercado da jornada</p><h2 data-title>Loja de aulas</h2></div><p class="shop-intro">Examine os passes no balcão. Qual deles você levaria para a conversa com Felipe?</p>
    <div class="shop-layout"><div class="stock" role="group" aria-label="Prateleira de passes">${['individual','grupo'].map(k=>`<button class="stock-item ${k}" data-item="${k}" aria-pressed="${item===k}"><span class="pass-art" aria-hidden="true">${icon(k==='individual'?'compass':'group')}</span><span>Passe ${k==='individual'?'individual':'em grupo'}<small>${k==='individual'?'Você e seu professor':'Prática com colegas'}</small></span></button>`).join('')}</div>
    <div class="counter"><p class="eyebrow">Balcão de aulas</p><h3>${formatName(item)}</h3><p class="muted">Aulas online de 60 minutos.</p><p class="choice-heading">Encontros por semana</p><div class="pills" role="group" aria-label="Frequência semanal">${[1,2,3].map(n=>`<button data-freq="${n}" aria-pressed="${times===n}">${n}×</button>`).join('')}</div>
    <p class="receipt"><strong>${money(prices[item][times-1])}</strong> <span>/ mês por pessoa</span></p>
    <button class="act" data-equip>${icon(selected?'check':'bag')}${selected?'Guardado na mochila':'Guardar na mochila'}</button></div></div>
    ${state.bag?`<div class="bag-line">${icon('ticket')}<span>Na mochila <b>${formatName(state.bag.format)} · ${rhythm(state.bag.frequency)}</b></span><button class="under" data-go="contato">Preparar mensagem</button></div>`:''}
    <p class="fine">Valores de referência da prévia. Felipe confirma a mensalidade e a disponibilidade na conversa.</p>${note()}</div>`;
  }
  function contact(){
    return `<div class="contact"><p class="eyebrow">Mensagem para o professor</p><h2 data-title>Farol do encontro</h2><p>Conte o que quer voltar a dizer em inglês. A mensagem acompanha as escolhas que você fez na jornada.</p>
    <label class="choice-heading" for="draft-PLACE">Seu rascunho</label><textarea id="draft-PLACE" data-draft rows="5"></textarea>
    <div class="action-row"><button class="act" data-copy>${icon('mail')}Copiar mensagem</button><button class="under" data-reset-draft>Usar minhas escolhas</button></div>
    <p class="fine">O rascunho fica neste navegador. Copie para usar no seu canal de contato com Felipe.</p>${note()}</div>`;
  }
  function journal(){
    return `<div class="journal"><p class="eyebrow">Caderno do viajante</p><h2 data-title>Diário de viagem</h2><p class="muted">Você visitou ${state.seen.size} de 5 locais. Todos os destinos estão abertos.</p>
    <div class="journal-rows">${locations.slice(1).map(p=>`<button data-go="${p.id}">${icon(p.icon)}<span>${p.map}</span><small>${state.seen.has(p.id)?'Visitado':'Explorar'}</small></button>`).join('')}</div>
    <p class="bag-summary">${icon('bag')} ${state.bag?`Mochila · ${formatName(state.bag.format)} · ${rhythm(state.bag.frequency)}`:'Mochila vazia. A loja guarda o passe que você escolher.'}</p>
    <details class="type-settings"><summary>Tipografia da prévia</summary><label>Fonte dos títulos <select data-font>${Object.entries({auto:'Própria de cada mundo',crimson:'Crimson Text',chakra:'Chakra Petch',space:'Space Grotesk',pixelify:'Pixelify Sans'}).map(([k,v])=>`<option value="${k}" ${state.font===k?'selected':''}>${v}</option>`).join('')}</select></label><p>Inter acompanha as instruções, o diálogo e os preços.</p></details>
    <a class="under" href="guia-rapido.html">Abrir informações em texto</a></div>`;
  }
  const commands={ajuda:'ajuda',help:'ajuda',aula:'aula',felipe:'felipe',alunos:'alunos',loja:'loja',valores:'loja',mensagem:'contato',contato:'contato',diario:'diario',mapa:'mapa',limpar:'limpar'};
  function terminal(){
    return `<div class="terminal"><div class="term-splash">BEST<span>.OS</span><i>terminal de bordo</i></div>
    <h2 data-title>Terminal de jornada</h2><p>Felipe está na escuta. Já estudou inglês antes? Abra a oficina para experimentar sua próxima conversa.</p>
    <div class="terminal-links">${['aula','felipe','alunos','loja','contato'].map(k=>`<button data-go="${k}">./${k}</button>`).join('')}</div>
    <div class="terminal-history" role="log"></div><form data-command><label><b aria-hidden="true">visitante@best ~ $</b><span class="sr-only">Comando do terminal</span><input autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="digite ajuda"></label><button type="submit">Executar</button></form></div>`;
  }
  const views={felipe:guide,aula:lesson,alunos:roster,loja:shop,contato:contact,diario:journal,terminal};
  function fill(root,id,instance){
    root.dataset.app=id;
    root.innerHTML=views[id]().replaceAll('draft-PLACE','draft-'+instance);
    const title=root.querySelector('[data-title]');
    if(title)title.id=instance==='scene'?'place-title':'title-'+instance;
    if(id==='contato')root.querySelector('textarea').value=state.draft??message();
    if(id==='terminal')writeLog(root);
  }
  function writeLog(root){
    const log=root.querySelector('.terminal-history'); if(!log)return;
    log.replaceChildren(...state.log.slice(-6).map(text=>{const line=document.createElement('p');line.textContent=text;return line;}));log.scrollTop=log.scrollHeight;
  }
  function command(value,go,root){
    const text=value.trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^\.\//,'');
    if(!text)return;
    const dest=Object.hasOwn(commands,text)?commands[text]:null;
    if(dest==='limpar')state.log.length=0;
    else if(dest==='ajuda')state.log.push('$ '+value,'aula · felipe · alunos · loja · contato · diario · mapa · limpar');
    else if(!dest)state.log.push('$ '+value,'Comando desconhecido. Digite ajuda para ver os comandos.');
    else {state.log.push('$ '+value,'Abrindo '+(apps[dest]?.name??'mapa')+'…');go(dest);}
    writeLog(root);
  }
  function handle(root,event,actions){
    const btn=event.target.closest('button');if(!btn||!root.contains(btn))return;
    if(btn.dataset.go){actions.go(btn.dataset.go);return;}
    const ch=btn.dataset;
    const rerender=()=>actions.refresh(root,btn);
    if(ch.topic&&lessons[ch.topic]){state.topic=ch.topic;state.profile=Object.keys(lessons).indexOf(ch.topic);rerender();}
    else if('hint' in ch){state.hints[state.topic]=!state.hints[state.topic];rerender();}
    else if('answer' in ch){state.replies[state.topic]=Number(ch.answer);rerender();root.querySelector('.exchange-result')?.scrollIntoView({block:'nearest',behavior:'instant'});}
    else if('profile' in ch){state.profile=Number(ch.profile);rerender();}
    else if(ch.item){state.format=ch.item;rerender();}
    else if(ch.freq){state.frequency=Number(ch.freq);rerender();}
    else if('equip' in ch){state.bag={format:state.format,frequency:state.frequency};rerender();status('Passe guardado na mochila.',root);}
    else if('resetDraft' in ch){state.draft=null;rerender();status('Rascunho atualizado com suas escolhas.',root);}
    else if('copy' in ch)copy(root);
  }
  async function copy(root){
    const field=root.querySelector('textarea');
    if(!field.value.trim()){status('Escreva a mensagem antes de copiar.',root);field.focus();return;}
    try{await navigator.clipboard.writeText(field.value);status('Mensagem copiada.',root);}
    catch{field.focus();field.select();let ok=false;try{ok=document.execCommand('copy');}catch{}status(ok?'Mensagem copiada.':'Texto selecionado. Use a opção de copiar do seu aparelho.',root);}
  }
  return {fill,handle,command};
})();
