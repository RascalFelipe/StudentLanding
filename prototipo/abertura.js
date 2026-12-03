(() => {
  const url = new URL(location.href);
  // Old bookmarks may include an early name experiment. The folder reveals only DLC.
  url.searchParams.delete('nome');
  const atlasHash = /^(inicio|mundo|felipe|aula|alunos|loja|contato|diario|terminal|valores|historias|conversa|pratica-(reunioes|entrevistas|cotidiano))$/;
  if (atlasHash.test(url.hash.slice(1)) || ['mundo', 'arte', 'fonte'].some(key => url.searchParams.has(key))) {
    const atlas = new URL('jornada.html', url);
    atlas.search = url.search;
    atlas.hash = url.hash;
    location.replace(atlas.href);
    return;
  }

  if (url.href !== location.href && location.protocol !== 'file:') {
    history.replaceState(history.state, '', url.href);
  }

  const frequency = url.searchParams.get('aulas');
  if (['1', '2', '3'].includes(frequency)) {
    const journey = new URL('jornada.html', url);
    journey.searchParams.set('aulas', frequency);
    document.getElementById('iniciar').href = journey.href;
  }

  // The HTML contains every rate for offline and script-free reading.
  const number = new Intl.NumberFormat('pt-BR');
  const prices = window.OfertaDLC.precos;
  for (const row of document.querySelectorAll('tr[data-frequency]')) {
    const index = Number(row.dataset.frequency) - 1;
    for (const cell of row.querySelectorAll('td[data-format]')) {
      cell.textContent = 'R$ ' + number.format(prices[cell.dataset.format][index]);
    }
  }
})();
