/* Screen names, sample classes and the atlas share one vocabulary in all three worlds. */
window.Atlas = (() => {
  const drawings = {
    rose:'<path d="m12 1 2.4 7.6L21 4l-4.6 6.6L23 12l-7.6 2.4L20 21l-6.6-4.6L12 23l-2.4-7.6L3 20l4.6-6.6L1 12l7.6-2.4L4 3l6.6 4.6z"/><path d="m12 4 1.6 6.4L12 12zM20 12l-6.4 1.6L12 12zM12 20l-1.6-6.4L12 12z" fill="currentColor"/>',
    mountain:'<path d="m2 19 7-12 4 6 3-5 6 11H2zM6.5 11.5l2.6 2 1.7-2"/>',
    screen:'<rect x="2.5" y="3.5" width="19" height="13" rx="1.4"/><path d="M8 21h8m-4-4.5V21"/>',
    pulse:'<path d="M1.5 13h4l3-8 3.4 14 3.4-11 2.6 5h4.6"/>',
    book:'<path d="M5 3h13.5a1 1 0 0 1 1 1v16H6a2 2 0 0 1-2-2V5a2 2 0 0 1 1-2zM4 17.5A2 2 0 0 1 6 16h13M8 6v6m3-4h5"/>',
    boot:'<path d="M6 3h7v7l3 2 3.5 1c1.5.5 2 2 2 4v2H4v-6l2-2V3zM5 16h15M9 7h4m-4 3h4"/>',
    mouse:'<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4"/>',
    terminal:'<path d="m4 6 6 6-6 6m9 0h7"/>',
    map:'<path d="m2 5 7-2 6 3 7-2v15l-7 2-6-3-7 2zM9 3v15m6-12v15"/>',
    chat:'<path d="M4 4h16l1 1v12H10l-6 4v-4H3V5zM7 9h10m-10 4h7"/>',
    person:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-5 3-7 7-7s7 2 7 7z"/>',
    group:'<circle cx="9" cy="8" r="3.2"/><path d="M2 20c0-4 2-7 7-7s7 3 7 7zM16 5a3 3 0 0 1 0 6m2 3c3 .4 4 2.5 4.2 5"/>',
    bag:'<path d="M5 8h14l1.5 12h-17zM8.5 9V6a3.5 3.5 0 0 1 7 0v3M8 12h1m6 0h1"/>',
    mail:'<rect x="2" y="5" width="20" height="14" rx="1.5"/><path d="m3 6 9 7 9-7"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>', min:'<path d="M5 17h14"/>', max:'<rect x="5" y="5" width="14" height="14" rx="1"/>',
    fire:'<path d="M13.5 2c1 6-5 6-3 11 2-1 3-3 3-5 7 6 7 12 1 14-1-3-2.5-3-3-5-1 2-3 3-3 5-7-3-6-10-1-14 0 2 .5 3 1.5 4C7 7 12 6 13.5 2z"/>',
    flag:'<path d="M5 21V3m0 1c5-4 8 3 14 0v10c-6 3-9-4-14 0"/>',
    tower:'<path d="m7 21 2-13h6l2 13zM7 8h10M8 6l4-4 4 4v2H8zM4 21h16m-9-7h2"/>',
    bridge:'<path d="M2 16h20M5 6v13M19 6v13M5 8c3 8 11 8 14 0M9 12v4m6-4v4"/>',
    gem:'<path d="m6 4-4 6 10 11 10-11-4-6zM2 10h20m-16-6 6 17 6-17"/>',
    folder:'<path d="M2 6h7l2 2h11v12H2zM3 6V4h7l2 2h8v2"/>',
    quill:'<path d="M4 20c5-7 9-11 15-15m-14 12C2 8 12 3 21 2c-.6 9-6 16-14 15"/>',
    check:'<path d="m4 12 5 5L20 6"/>', keyboard:'<rect x="1.5" y="5.5" width="21" height="13" rx="2"/><path d="M5 10h1m3 0h1m3 0h1m3 0h1M6 14h12"/>',
    ticket:'<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 7v2m0 3v2m0 3v1"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16 7-3 7-6 3 3-7z"/>',
    layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>'
  };
  function icon(name) {
    return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round">'+(drawings[name] || '')+'</svg>';
  }
  const locations = [
    {id:'inicio', map:'Início da trilha', city:'Cais de partida', icon:'compass', xy:[.30,.927], at:0, line:'Já tentou aprender inglês e sente que vive recomeçando? Venha comigo. Vamos descobrir o que você já consegue dizer.', action:'Caminhar com Felipe'},
    {id:'felipe', map:'Acampamento', city:'Rádio do guia', icon:'fire', xy:[.253,.65], at:.20, line:'Sou Felipe. Antes de traçar a rota, quero conhecer o inglês que você traz. Aqui você pode abrir minha ficha de guia.', action:'Conhecer Felipe'},
    {id:'aula', map:'Oficina de fala', city:'Estação de voz', icon:'chat', xy:[.548,.59], at:.40, line:'Escolha uma conversa que faz falta na sua vida. Eu entro no outro papel e a gente tenta juntos.', action:'Experimentar a aula'},
    {id:'alunos', map:'Guilda dos alunos', city:'Arquivo de vozes', icon:'group', xy:[.692,.52], at:.60, line:'Cada pessoa chega por um caminho. Na guilda, escolha o personagem cujo desafio se parece com o seu.', action:'Escolher um personagem'},
    {id:'loja', map:'Loja de aulas', city:'Mercado da orla', icon:'bag', xy:[.865,.50], at:.80, line:'Vamos escolher um ritmo que caiba na sua semana. Examine os passes da loja e guarde o que fizer sentido.', action:'Entrar na loja'},
    {id:'contato', map:'Farol do encontro', city:'Torre de transmissão', icon:'tower', xy:[.916,.177], at:1, line:'Chegamos ao farol. Leve a conversa que escolheu e o seu ritmo de aulas para a mensagem que vai preparar para mim.', action:'Preparar mensagem'}
  ];
  const transmissions=[
    {title:['Cidade','Sinal'],voice:'Sinal recebido. Eu sou Felipe. Se o seu inglês parece sempre voltar ao começo, sintonize comigo a próxima estação.'},
    {title:['Uma voz','no rádio'],voice:'Felipe na escuta. Eu viajo nesta frequência com você. Abra minha ficha para saber quem está do outro lado.'},
    {title:['Sua vez','de falar'],voice:'A linha está aberta. Pode ser uma reunião, uma entrevista ou um pedido simples. Escolha a situação e eu faço a outra voz.'},
    {title:['Outras','vozes'],voice:'Escute quem chegou de outros pontos da cidade. Selecione a pessoa que se parece com você e conheça seu desafio.'},
    {title:['Mercado','da orla'],voice:'O mercado está aberto. Entre, compare os passes de aula e guarde uma opção para nossa conversa.'},
    {title:['Canal','aberto'],voice:'A torre conectou a linha. Sua próxima mensagem pode começar com a conversa que praticou hoje.'}
  ];
  const apps={
    terminal:{name:'Terminal',icon:'terminal'},felipe:{name:'Ficha do Felipe',icon:'person'},aula:{name:'Oficina de fala',icon:'chat'},alunos:{name:'Seleção de alunos',icon:'group'},loja:{name:'Loja de aulas',icon:'bag'},contato:{name:'Mensagem',icon:'mail'},diario:{name:'Diário de viagem',icon:'book'}
  };
  const lessons={
    reunioes:{label:'Reunião',goal:'reuniões de trabalho',role:'Cliente',question:'Can you send it by Thursday?',situation:'A equipe precisa de mais um dia para finalizar a entrega.',hint:'Ele perguntou se você consegue enviar até quinta-feira. Você pode negociar o prazo ou pedir um horário.',options:['Propor sexta-feira','Perguntar o horário'],replies:['Could I send it on Friday morning?','What time do you need it on Thursday?'],responses:['Friday works. Could I see a draft on Thursday?','Before lunch. Would that work for you?'],feedback:['Você negociou uma data. Agora podemos ensaiar como oferecer uma prévia sem prometer a entrega inteira.','Você descobriu o horário antes de assumir o compromisso. Na aula, experimentaríamos duas formas de responder.']},
    entrevistas:{label:'Entrevista',goal:'entrevistas em inglês',role:'Recrutadora',question:'Tell me about a project you worked on.',situation:'É hora de contar sua participação em um projeto da equipe.',hint:'Ela pediu um exemplo. Você pode começar pela sua função ou pelo problema do projeto.',options:['Contar meu papel','Descrever o problema'],replies:['I worked with our sales team on a new process.','Our clients were waiting too long for a reply.'],responses:['What was your part in that project?','How did you help solve that?'],feedback:['Você já abriu a história. Vamos trocar o exemplo por um projeto seu e destacar uma ação que foi sua.','O contexto ficou claro. A próxima rodada é praticar como ligar o problema a uma decisão sua.']},
    cotidiano:{label:'Dia a dia',goal:'conversas do dia a dia',role:'Recepcionista',question:'Your room will be ready at three.',situation:'Você chegou cedo ao hotel e está com a mala.',hint:'O quarto fica pronto às três. Você pode pedir para guardar a mala ou procurar um café.',options:['Guardar a mala','Encontrar um café'],replies:['Could I leave my bag here until three?','Is there a café near the hotel?'],responses:['Of course. Here is your luggage ticket.','Yes, just across the street.'],feedback:['A sua frase resolveu o problema. Na aula, trocamos os papéis para você praticar o que pode ouvir em seguida.','Você conseguiu uma indicação. Vamos experimentar como pedir que a pessoa repita o nome da rua.']}
  };
  const profiles=[
    {name:'A estrategista',goal:'Reuniões',title:'Entrar na conversa',text:'Ela entende a discussão, mas a oportunidade de falar passa enquanto procura a frase. O primeiro ensaio é pedir a palavra e propor uma ideia.'},
    {name:'O narrador',goal:'Entrevistas',title:'Contar a própria história',text:'Ele conhece bem o projeto. Precisa organizar a história em inglês para explicar o que fez quando a recrutadora pede um exemplo.'},
    {name:'A exploradora',goal:'Dia a dia',title:'Fazer um pedido',text:'Ela reconhece o que o atendente diz. Um pedido curto e mais uma pergunta ajudam a manter a conversa quando o roteiro muda.'}
  ];
  const prices={individual:[420,600,1050],grupo:[300,450,620]};
  const state={mode:'jornada', topic:'reunioes', replies:{}, hints:{}, profile:0,format:'individual',frequency:1,bag:null,draft:null,seen:new Set(),font:'auto',log:[]};
  const money=n=>'R$ '+n.toLocaleString('pt-BR');
  const rhythm=n=>n===1?'1 vez por semana':n+' vezes por semana';
  const formatName=k=>k==='grupo'?'Em grupo':'Individual';
  function message() {
    let body='Oi, Felipe! Quero retomar meu inglês e praticar '+lessons[state.topic].goal+'.';
    if(state.bag) body+=' Gostei da opção '+formatName(state.bag.format).toLowerCase()+', '+rhythm(state.bag.frequency)+'.';
    return body+' Podemos conversar sobre as aulas e os horários?';
  }
  return {icon,locations,transmissions,apps,lessons,profiles,prices,state,money,rhythm,formatName,message};
})();
