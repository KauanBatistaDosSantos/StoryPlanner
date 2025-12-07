const STORAGE_KEY = "storyplanner-projects-v1";

let state = {
  projects: [],
  selectedProjectId: null,
  selectedCharacterId: null,
};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      state = JSON.parse(raw);
      return;
    } catch (e) {
      console.error("Erro ao carregar storage:", e);
    }
  }

  // Se não tiver nada, cria um projeto de exemplo
  const demoProject = {
    id: crypto.randomUUID(),
    title: "Projeto Exemplo",
    genre: "Fantasia / Drama",
    status: "Em planejamento",
    progress: 0,
    overview: {
      title: "Projeto Exemplo",
      genre: "Fantasia / Drama",
      audience: "",
      themes: "",
      message: "",
      tone: "",
      refs: "",
      chaptersGoal: "",
      chapterLength: "",
      deadline: "",
      notesGeneral: "",
      concept: "",
      act1: "",
      act2: "",
      act3: "",
      inciting: "",
      twist1: "",
      midpoint: "",
      twist2: "",
      climax: "",
      resolution: "",
      hooks: "",
      reminders: "",
      mysteries: "",
      rulesToKeep: "",
      narrator: "",
      vocabulary: "",
      rhythm: "",
      styleNotes: "",
    },
    world: {
      period: "",
      location: "",
      culture: "",
      rules: "",
      magicTech: "",
      places: "",
      events: "",
    },
    notes: {
      brainDump: "",
    },
    characters: [],
    chapters: [],
    timeline: [],
  };

  state.projects = [demoProject];
  state.selectedProjectId = demoProject.id;
  saveState();
}

/* ------------ Helpers de acesso ------------ */

function getSelectedProject() {
  return state.projects.find((p) => p.id === state.selectedProjectId) || null;
}

function getSelectedCharacter(project) {
  if (!project) return null;
  return project.characters.find((c) => c.id === state.selectedCharacterId) || null;
}

/* ------------ Renderização ------------ */

function renderProjectList() {
  const list = document.getElementById("projectList");
  list.innerHTML = "";

  state.projects.forEach((project) => {
    const li = document.createElement("li");
    li.className = "project-item" + (project.id === state.selectedProjectId ? " active" : "");
    li.dataset.id = project.id;

    const title = document.createElement("div");
    title.className = "project-item-title";
    title.textContent = project.title || "Sem título";

    const meta = document.createElement("div");
    meta.className = "project-item-meta";
    const genre = project.genre || "Gênero indefinido";
    meta.innerHTML = `<span>${genre}</span><span>${project.progress || 0}%</span>`;

    li.appendChild(title);
    li.appendChild(meta);

    li.addEventListener("click", () => {
      state.selectedProjectId = project.id;
      state.selectedCharacterId = null;
      saveState();
      render();
    });

    list.appendChild(li);
  });
}

function fillOverview(project) {
  const o = project.overview;

  document.getElementById("fieldTitle").value = o.title || "";
  document.getElementById("fieldGenre").value = o.genre || "";
  document.getElementById("fieldAudience").value = o.audience || "";
  document.getElementById("fieldThemes").value = o.themes || "";
  document.getElementById("fieldMessage").value = o.message || "";
  document.getElementById("fieldTone").value = o.tone || "";
  document.getElementById("fieldRefs").value = o.refs || "";
  document.getElementById("fieldChaptersGoal").value = o.chaptersGoal || "";
  document.getElementById("fieldChapterLength").value = o.chapterLength || "";
  document.getElementById("fieldDeadline").value = o.deadline || "";
  document.getElementById("fieldNotesGeneral").value = o.notesGeneral || "";
  document.getElementById("fieldConcept").value = o.concept || "";
  document.getElementById("fieldAct1").value = o.act1 || "";
  document.getElementById("fieldAct2").value = o.act2 || "";
  document.getElementById("fieldAct3").value = o.act3 || "";
  document.getElementById("fieldInciting").value = o.inciting || "";
  document.getElementById("fieldTwist1").value = o.twist1 || "";
  document.getElementById("fieldMidpoint").value = o.midpoint || "";
  document.getElementById("fieldTwist2").value = o.twist2 || "";
  document.getElementById("fieldClimax").value = o.climax || "";
  document.getElementById("fieldResolution").value = o.resolution || "";
  document.getElementById("fieldHooks").value = o.hooks || "";
  document.getElementById("fieldReminders").value = o.reminders || "";
  document.getElementById("fieldMysteries").value = o.mysteries || "";
  document.getElementById("fieldRulesToKeep").value = o.rulesToKeep || "";
  document.getElementById("fieldNarrator").value = o.narrator || "";
  document.getElementById("fieldVocabulary").value = o.vocabulary || "";
  document.getElementById("fieldRhythm").value = o.rhythm || "";
  document.getElementById("fieldStyleNotes").value = o.styleNotes || "";
}

function fillWorld(project) {
  const w = project.world;
  document.getElementById("worldPeriod").value = w.period || "";
  document.getElementById("worldLocation").value = w.location || "";
  document.getElementById("worldCulture").value = w.culture || "";
  document.getElementById("worldRules").value = w.rules || "";
  document.getElementById("worldMagicTech").value = w.magicTech || "";
  document.getElementById("worldPlaces").value = w.places || "";
  document.getElementById("worldEvents").value = w.events || "";
}

function fillNotes(project) {
  document.getElementById("notesBrainDump").value = project.notes.brainDump || "";
}

function fillCharacters(project) {
  const list = document.getElementById("characterList");
  list.innerHTML = "";

  project.characters.forEach((char) => {
    const li = document.createElement("li");
    li.className = "item" + (char.id === state.selectedCharacterId ? " active" : "");
    li.dataset.id = char.id;
    li.textContent = char.name || "Sem nome";

    li.addEventListener("click", () => {
      state.selectedCharacterId = char.id;
      saveState();
      renderCharacterDetail(project);
      renderCharactersList(project);
    });

    list.appendChild(li);
  });

  // Se não houver personagens, mostra vazio
  if (!project.characters.length) {
    document.getElementById("characterDetail").classList.add("hidden");
    document.getElementById("characterDetailEmpty").classList.remove("hidden");
  }
}

function renderCharactersList(project) {
  fillCharacters(project);
}

function renderCharacterDetail(project) {
  const char = getSelectedCharacter(project);
  const empty = document.getElementById("characterDetailEmpty");
  const box = document.getElementById("characterDetail");

  if (!char) {
    box.classList.add("hidden");
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  box.classList.remove("hidden");

  document.getElementById("charNameHeader").textContent = char.name || "Personagem";

  document.getElementById("charName").value = char.name || "";
  document.getElementById("charRole").value = char.role || "";
  document.getElementById("charAppearance").value = char.appearance || "";
  document.getElementById("charPersonality").value = char.personality || "";
  document.getElementById("charGoalExternal").value = char.goalExternal || "";
  document.getElementById("charGoalInternal").value = char.goalInternal || "";
  document.getElementById("charFear").value = char.fear || "";
  document.getElementById("charArc").value = char.arc || "";
  document.getElementById("charRelations").value = char.relations || "";
  document.getElementById("charAppearances").value = char.appearances || "";
}

function renderChapters(project) {
  const tbody = document.getElementById("chapterTableBody");
  tbody.innerHTML = "";

  project.chapters.forEach((ch, index) => {
    const tr = document.createElement("tr");

    const tdIndex = document.createElement("td");
    tdIndex.textContent = ch.number ?? index + 1;

    const tdGoal = document.createElement("td");
    tdGoal.textContent = ch.goal || "";

    const tdConflict = document.createElement("td");
    tdConflict.textContent = ch.conflict || "";

    const tdChars = document.createElement("td");
    tdChars.textContent = ch.characters || "";

    const tdPlace = document.createElement("td");
    tdPlace.textContent = ch.location || "";

    const tdStatus = document.createElement("td");
    tdStatus.textContent = ch.status || "Planejado";

    tr.appendChild(tdIndex);
    tr.appendChild(tdGoal);
    tr.appendChild(tdConflict);
    tr.appendChild(tdChars);
    tr.appendChild(tdPlace);
    tr.appendChild(tdStatus);

    tbody.appendChild(tr);
  });
}

function renderTimeline(project) {
  const list = document.getElementById("timelineList");
  list.innerHTML = "";

  project.timeline.forEach((ev) => {
    const li = document.createElement("li");
    li.className = "timeline-item";
    li.textContent = ev.label || "Evento";
    list.appendChild(li);
  });
}

function renderProjectView() {
  const projectView = document.getElementById("projectView");
  const empty = document.getElementById("emptyState");
  const project = getSelectedProject();

  if (!project) {
    projectView.classList.add("hidden");
    empty.classList.remove("hidden");
    return;
  }

  projectView.classList.remove("hidden");
  empty.classList.add("hidden");

  // Header
  document.getElementById("projectTitle").textContent =
    project.overview.title || project.title || "Sem título";
  document.getElementById("projectGenre").textContent =
    project.overview.genre || project.genre || "";
  document.getElementById("projectStatus").textContent = project.status || "Sem status";
  document.getElementById("projectProgress").textContent = (project.progress || 0) + "%";

  fillOverview(project);
  fillWorld(project);
  fillNotes(project);
  fillCharacters(project);
  renderCharacterDetail(project);
  renderChapters(project);
  renderTimeline(project);
}

function render() {
  renderProjectList();
  renderProjectView();
}

/* ------------ Eventos / Bindings ------------ */

function setupTabs() {
  const tabs = document.querySelectorAll(".tab");
  const panels = {
    overview: document.getElementById("tab-overview"),
    characters: document.getElementById("tab-characters"),
    world: document.getElementById("tab-world"),
    chapters: document.getElementById("tab-chapters"),
    timeline: document.getElementById("tab-timeline"),
    notes: document.getElementById("tab-notes"),
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const tabName = tab.dataset.tab;
      Object.entries(panels).forEach(([key, panel]) => {
        panel.classList.toggle("active", key === tabName);
      });
    });
  });
}

function setupOverviewBindings() {
  const map = [
    ["fieldTitle", "title"],
    ["fieldGenre", "genre"],
    ["fieldAudience", "audience"],
    ["fieldThemes", "themes"],
    ["fieldMessage", "message"],
    ["fieldTone", "tone"],
    ["fieldRefs", "refs"],
    ["fieldChaptersGoal", "chaptersGoal"],
    ["fieldChapterLength", "chapterLength"],
    ["fieldDeadline", "deadline"],
    ["fieldNotesGeneral", "notesGeneral"],
    ["fieldConcept", "concept"],
    ["fieldAct1", "act1"],
    ["fieldAct2", "act2"],
    ["fieldAct3", "act3"],
    ["fieldInciting", "inciting"],
    ["fieldTwist1", "twist1"],
    ["fieldMidpoint", "midpoint"],
    ["fieldTwist2", "twist2"],
    ["fieldClimax", "climax"],
    ["fieldResolution", "resolution"],
    ["fieldHooks", "hooks"],
    ["fieldReminders", "reminders"],
    ["fieldMysteries", "mysteries"],
    ["fieldRulesToKeep", "rulesToKeep"],
    ["fieldNarrator", "narrator"],
    ["fieldVocabulary", "vocabulary"],
    ["fieldRhythm", "rhythm"],
    ["fieldStyleNotes", "styleNotes"],
  ];

  map.forEach(([fieldId, key]) => {
    const el = document.getElementById(fieldId);
    el.addEventListener("input", () => {
      const project = getSelectedProject();
      if (!project) return;

      project.overview[key] = el.value;
      // também atualiza título e gênero básicos do card
      if (key === "title") project.title = el.value;
      if (key === "genre") project.genre = el.value;

      saveState();
      renderProjectList();
      renderProjectView(); // para atualizar header
    });
  });
}

function setupWorldBindings() {
  const map = [
    ["worldPeriod", "period"],
    ["worldLocation", "location"],
    ["worldCulture", "culture"],
    ["worldRules", "rules"],
    ["worldMagicTech", "magicTech"],
    ["worldPlaces", "places"],
    ["worldEvents", "events"],
  ];

  map.forEach(([id, key]) => {
    const el = document.getElementById(id);
    el.addEventListener("input", () => {
      const project = getSelectedProject();
      if (!project) return;
      project.world[key] = el.value;
      saveState();
    });
  });
}

function setupNotesBindings() {
  const el = document.getElementById("notesBrainDump");
  el.addEventListener("input", () => {
    const project = getSelectedProject();
    if (!project) return;
    project.notes.brainDump = el.value;
    saveState();
  });
}

function setupCharactersBindings() {
  const addBtn = document.getElementById("addCharacterBtn");
  const delBtn = document.getElementById("deleteCharacterBtn");

  addBtn.addEventListener("click", () => {
    const project = getSelectedProject();
    if (!project) return;

    const newChar = {
      id: crypto.randomUUID(),
      name: "Novo personagem",
      role: "",
      appearance: "",
      personality: "",
      goalExternal: "",
      goalInternal: "",
      fear: "",
      arc: "",
      relations: "",
      appearances: "",
    };

    project.characters.push(newChar);
    state.selectedCharacterId = newChar.id;
    saveState();
    render();
  });

  delBtn.addEventListener("click", () => {
    const project = getSelectedProject();
    if (!project) return;
    const char = getSelectedCharacter(project);
    if (!char) return;

    project.characters = project.characters.filter((c) => c.id !== char.id);
    state.selectedCharacterId = null;
    saveState();
    render();
  });

  const bindings = [
    ["charName", "name"],
    ["charRole", "role"],
    ["charAppearance", "appearance"],
    ["charPersonality", "personality"],
    ["charGoalExternal", "goalExternal"],
    ["charGoalInternal", "goalInternal"],
    ["charFear", "fear"],
    ["charArc", "arc"],
    ["charRelations", "relations"],
    ["charAppearances", "appearances"],
  ];

  bindings.forEach(([id, key]) => {
    const el = document.getElementById(id);
    el.addEventListener("input", () => {
      const project = getSelectedProject();
      const char = getSelectedCharacter(project);
      if (!project || !char) return;

      char[key] = el.value;
      if (key === "name") {
        document.getElementById("charNameHeader").textContent = el.value || "Personagem";
      }

      saveState();
      renderCharactersList(project);
    });
  });
}

function setupChaptersBindings() {
  const addBtn = document.getElementById("addChapterBtn");
  addBtn.addEventListener("click", () => {
    const project = getSelectedProject();
    if (!project) return;

    const newChapter = {
      id: crypto.randomUUID(),
      number: project.chapters.length + 1,
      goal: "",
      conflict: "",
      characters: "",
      location: "",
      status: "Planejado",
    };

    project.chapters.push(newChapter);
    saveState();
    renderChapters(project);
    renderProjectList();
  });

  // edição direta na tabela pode ser v2
}

function setupTimelineBindings() {
  const addBtn = document.getElementById("addEventBtn");
  addBtn.addEventListener("click", () => {
    const label = prompt("Descreva o evento da linha do tempo:");
    if (!label) return;

    const project = getSelectedProject();
    if (!project) return;

    project.timeline.push({
      id: crypto.randomUUID(),
      label,
    });

    saveState();
    renderTimeline(project);
  });
}

function setupProjectsActions() {
  const newBtn = document.getElementById("newProjectBtn");
  newBtn.addEventListener("click", () => {
    const title = prompt("Nome do novo projeto:");
    const id = crypto.randomUUID();
    const project = {
      id,
      title: title || "Novo projeto",
      genre: "",
      status: "Em planejamento",
      progress: 0,
      overview: {
        title: title || "Novo projeto",
        genre: "",
        audience: "",
        themes: "",
        message: "",
        tone: "",
        refs: "",
        chaptersGoal: "",
        chapterLength: "",
        deadline: "",
        notesGeneral: "",
        concept: "",
        act1: "",
        act2: "",
        act3: "",
        inciting: "",
        twist1: "",
        midpoint: "",
        twist2: "",
        climax: "",
        resolution: "",
        hooks: "",
        reminders: "",
        mysteries: "",
        rulesToKeep: "",
        narrator: "",
        vocabulary: "",
        rhythm: "",
        styleNotes: "",
      },
      world: {
        period: "",
        location: "",
        culture: "",
        rules: "",
        magicTech: "",
        places: "",
        events: "",
      },
      notes: {
        brainDump: "",
      },
      characters: [],
      chapters: [],
      timeline: [],
    };

    state.projects.push(project);
    state.selectedProjectId = id;
    state.selectedCharacterId = null;
    saveState();
    render();
  });
}

/* ------------ Init ------------ */

function init() {
  loadState();
  setupTabs();
  setupProjectsActions();
  setupOverviewBindings();
  setupWorldBindings();
  setupNotesBindings();
  setupCharactersBindings();
  setupChaptersBindings();
  setupTimelineBindings();
  render();
}

document.addEventListener("DOMContentLoaded", init);
