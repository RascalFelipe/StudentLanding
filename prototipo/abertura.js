(() => {
  const address = new URL(window.location.href);
  // Keep previously shared Atlas URLs pointing at the same app or station.
  const oldDestination = /^(inicio|mundo|felipe|aula|alunos|loja|contato|diario|terminal|valores|historias|conversa|pratica-(reunioes|entrevistas|cotidiano))$/.test(address.hash.slice(1));
  if (oldDestination || ['mundo', 'arte', 'fonte'].some(key => address.searchParams.has(key))) {
    const journey = new URL('jornada.html', address);
    journey.search = address.search;
    journey.hash = address.hash;
    window.location.replace(journey.href);
    return;
  }

  const nameChoice = document.getElementById('nome');
  const fullName = document.getElementById('nome-completo');
  const frequency = document.getElementById('frequencia');
  const start = document.getElementById('iniciar');
  const prices = window.OfertaDLC.precos;
  const number = new Intl.NumberFormat('pt-BR');

  function readChoice(control, value) {
    const option = Array.from(control.options).find(item => item.value === value);
    control.value = (option || control.options[0]).value;
  }

  function update() {
    const name = 'Diniz Language ' + nameChoice.selectedOptions[0].text;
    fullName.textContent = name;
    document.title = name + ' · Inglês com Felipe Diniz';
    const index = Number(frequency.value) - 1;
    document.getElementById('valor-individual').textContent = 'R$ ' + number.format(prices.individual[index]);
    document.getElementById('valor-grupo').textContent = 'R$ ' + number.format(prices.grupo[index]);

    // Carry preview selections forward without equipping a pass on the visitor's behalf.
    const url = new URL(window.location.href);
    const next = new URL('jornada.html', url);
    for (const [key, control] of [['nome', nameChoice], ['aulas', frequency]]) {
      if (control.selectedIndex === 0) url.searchParams.delete(key);
      else url.searchParams.set(key, control.value);
      if (control.selectedIndex > 0) next.searchParams.set(key, control.value);
    }
    start.href = next.href;
    if (location.protocol !== 'file:' && url.href !== location.href) {
      history.replaceState(history.state, '', url.href);
    }
  }

  function sync() {
    const params = new URLSearchParams(location.search);
    readChoice(nameChoice, params.get('nome'));
    readChoice(frequency, params.get('aulas'));
    update();
  }
  sync();
  document.querySelectorAll('[data-enhanced]').forEach(el => { el.hidden = false; });
  nameChoice.addEventListener('change', update);
  frequency.addEventListener('change', update);
  window.addEventListener('pageshow', sync);
})();
