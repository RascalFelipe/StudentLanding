(() => {
  const page = document.documentElement;
  const all = selector => [...document.querySelectorAll(selector)];
  const artButtons = all("[data-art-choice]");
  const typeInputs = all('input[name="tipo"]');
  const fontPanel = document.querySelector("#font-panel");
  const fontButton = document.querySelector("#font-button");
  const defaultTypeNames = {
    terminal: "Terminal · Chakra Petch",
    orbital: "Órbita · Space Grotesk",
    pixel: "Pixel · Pixelify Sans"
  };
  const openingChoices = all("[data-topic-link]");
  const topicButtons = all("[data-topic]");
  const lessons = all("[data-lesson]");
  const profiles = all("[data-profile]");
  const dossiers = all("[data-dossier]");
  const profileGroup = document.getElementById("roster-controls");
  const formatInputs = all('input[name="formato"], input[name="frequencia"]');
  const prices = document.querySelector(".prices");
  const text = document.querySelector("#mensagem");
  const restore = document.querySelector("#refresh-draft");
  const copyStatus = document.querySelector("#copy-status");
  const stops = all(".stop");
  const route = document.querySelector(".route");
  const topicPhrases = {
    reunioes: "reuniões de trabalho",
    entrevistas: "entrevistas em inglês",
    cotidiano: "conversas do dia a dia"
  };
  let topic = "reunioes";
  let suggestedMessage = "";
  let hasEdited = false;

  function reflectDesign() {
    const { art, type } = page.dataset;
    artButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.artChoice === art)));
    typeInputs.forEach(input => { input.checked = input.value === type; });
    document.querySelector("#auto-name").textContent = defaultTypeNames[art];
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(page).getPropertyValue("--bg").trim();
  }

  function replaceAddress(url) {
    // File previews may prohibit changing query strings.
    if (location.protocol !== "file:") history.replaceState(history.state, "", url);
  }

  function changeDesign(key, value) {
    if (page.dataset[key] === value) return;
    const anchor = stops.find(stop => stop.getBoundingClientRect().bottom > innerHeight * .33);
    const offset = anchor?.getBoundingClientRect().top;
    const maintainPosition = anchor && offset < innerHeight * .5;
    page.dataset[key] = value;
    reflectDesign();
    const url = new URL(location.href);
    url.searchParams.set("arte", page.dataset.art);
    if (page.dataset.type === "auto") url.searchParams.delete("fonte");
    else url.searchParams.set("fonte", page.dataset.type);
    replaceAddress(url);
    if (maintainPosition) {
      const delta = anchor.getBoundingClientRect().top - offset;
      if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "instant" });
    }
    scheduleProgress();
  }

  artButtons.forEach(button => {
    button.addEventListener("click", () => changeDesign("art", button.dataset.artChoice));
  });
  typeInputs.forEach(input => input.addEventListener("change", () => changeDesign("type", input.value)));
  fontButton.addEventListener("click", () => {
    fontPanel.showModal();
    fontPanel.querySelector('input:checked').focus();
  });
  document.querySelector("#close-fonts").addEventListener("click", () => fontPanel.close());
  document.querySelector("#back-to-page").addEventListener("click", () => fontPanel.close());
  fontPanel.addEventListener("close", () => fontButton.focus({ preventScroll: true }));

  function showProfile(id, animate = true) {
    profiles.forEach((button, index) => {
      const active = button.dataset.profile === id;
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
      dossiers[index].hidden = !active;
      dossiers[index].classList.toggle("reveal", active && animate);
    });
    scheduleProgress();
  }

  profileGroup.setAttribute("role", "tablist");
  profiles.forEach((button, index) => {
    const panel = dossiers[index];
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", panel.id);
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", button.id);
    panel.tabIndex = 0;
    button.addEventListener("click", () => showProfile(button.dataset.profile));
  });
  profileGroup.addEventListener("keydown", event => {
    const index = profiles.indexOf(event.target);
    if (index < 0) return;
    const vertical = profileGroup.getAttribute("aria-orientation") === "vertical";
    const targets = {
      [vertical ? "ArrowDown" : "ArrowRight"]: (index + 1) % profiles.length,
      [vertical ? "ArrowUp" : "ArrowLeft"]: (index + profiles.length - 1) % profiles.length,
      Home: 0, End: profiles.length - 1
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const next = profiles[targets[event.key]];
    showProfile(next.dataset.profile);
    next.focus();
  });
  const wide = matchMedia("(min-width: 49.01rem)");
  function orientProfiles() {
    profileGroup.setAttribute("aria-orientation", wide.matches ? "vertical" : "horizontal");
  }
  wide.addEventListener("change", orientProfiles);
  orientProfiles();

  function syncPlan() {
    const format = document.querySelector('input[name="formato"]:checked').value;
    const times = document.querySelector('input[name="frequencia"]:checked').value;
    const amount = prices.querySelector('[data-times="' + times + '"] [data-price="' + format + '"]').textContent;
    const frequency = times === "1" ? "1 vez" : times + " vezes";
    const grouped = format === "grupo";
    document.querySelector("#monthly-total").textContent = amount;
    document.querySelector("#monthly-terms").textContent =
      (grouped ? "Em grupo · por pessoa" : "Individual") + " · " + frequency + " por semana · 60 min por aula";
    const rhythm = ["uma vez", "duas vezes", "três vezes"][Number(times) - 1];
    suggestedMessage = "Oi, Felipe! Quero retomar meu inglês e praticar " + topicPhrases[topic] +
      ". Tenho interesse em aulas " + (grouped ? "em grupo" : "individuais") + ", " + rhythm +
      " por semana. Podemos conversar sobre os horários?";
    if (!hasEdited) text.value = suggestedMessage;
    restore.hidden = !hasEdited || text.value === suggestedMessage;
    copyStatus.textContent = "";
  }

  function showTopic(id, animate = true) {
    if (!Object.hasOwn(topicPhrases, id)) return;
    topic = id;
    openingChoices.forEach(link => {
      if (link.dataset.topicLink === topic) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    topicButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.topic === topic)));
    lessons.forEach(lesson => {
      const active = lesson.dataset.lesson === topic;
      lesson.hidden = !active;
      lesson.classList.toggle("reveal", active && animate);
    });
    showProfile(topic, false);
    syncPlan();
  }

  openingChoices.forEach(link => {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      showTopic(link.dataset.topicLink);
    });
  });
  topicButtons.forEach(button => {
    button.addEventListener("click", () => {
      showTopic(button.dataset.topic);
      const url = new URL(location.href);
      url.hash = "pratica-" + topic;
      replaceAddress(url);
    });
  });
  function readTopicFromHash() {
    const lesson = lessons.find(item => "#" + item.id === location.hash);
    if (lesson && lesson.dataset.lesson !== topic) showTopic(lesson.dataset.lesson, false);
  }
  window.addEventListener("hashchange", readTopicFromHash);
  all(".answer").forEach(answer => {
    answer.addEventListener("toggle", () => {
      if (!answer.open) return;
      answer.parentElement.querySelectorAll(".answer[open]").forEach(sibling => {
        if (sibling !== answer) sibling.open = false;
      });
    });
  });
  formatInputs.forEach(input => input.addEventListener("change", syncPlan));
  text.addEventListener("input", () => {
    hasEdited = text.value !== suggestedMessage;
    restore.hidden = !hasEdited;
    copyStatus.textContent = "";
  });
  restore.addEventListener("click", () => {
    hasEdited = false;
    text.value = suggestedMessage;
    restore.hidden = true;
    text.focus();
  });
  document.querySelector("#copy").addEventListener("click", async () => {
    if (!text.value.trim()) {
      copyStatus.textContent = "Escreva a mensagem que deseja copiar.";
      text.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(text.value);
      copyStatus.textContent = "Mensagem copiada.";
    } catch {
      text.focus();
      text.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch { /* Selection remains available. */ }
      copyStatus.textContent = copied ? "Mensagem copiada." : "Texto selecionado. Use a opção Copiar do seu dispositivo.";
    }
  });

  const navLinks = all(".header-content nav a");
  let frame = 0;
  function drawProgress() {
    frame = 0;
    const bounds = route.getBoundingClientRect();
    const reference = innerHeight * .42;
    const fraction = Math.max(0, Math.min(1, (reference - bounds.top) / Math.max(1, bounds.height)));
    route.style.setProperty("--reading", String(fraction));
    let current;
    for (const stop of stops) {
      if (stop.getBoundingClientRect().top <= reference) current = stop;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = stops[stops.length - 1];
    stops.forEach(stop => stop.toggleAttribute("data-current", stop === current));
    navLinks.forEach(link => {
      if (current && link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function scheduleProgress() {
    if (!frame) frame = requestAnimationFrame(drawProgress);
  }
  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress);
  if ("ResizeObserver" in window) new ResizeObserver(scheduleProgress).observe(route);

  page.classList.add("enhanced");
  all("[data-needs-js]").forEach(el => { el.hidden = false; });
  profileGroup.hidden = false;
  prices.open = false;
  reflectDesign();
  const startingLesson = lessons.find(item => "#" + item.id === location.hash);
  showTopic(startingLesson?.dataset.lesson || topic, false);
  requestAnimationFrame(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    scheduleProgress();
  });
})();
