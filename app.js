
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const TRACKS = window.OXYLAB_TRACKS || [];
  const LESSONS = window.OXYLAB_LESSONS || {};
  const STORE_KEY = "oxylab_v2";
  const REG_KEY = "oxylab_registry";

  const defaultState = () => ({
    name: "", goal: 50, theme: "dark", track: "js", lessonIndex: 0,
    completed: {}, xp: 0, streak: 0, lastDay: null, dailyXp: 0, dailyDate: null,
    onboarded: false, activity: {}, // { "YYYY-MM-DD": xpEarned }
    user: null // {role, name, lastName1,lastName2,firstName,gradeGroup,email}
  });
  const loadRegistry = () => { try { return JSON.parse(localStorage.getItem(REG_KEY) || "[]"); } catch { return []; } };
  const saveRegistry = (reg) => localStorage.setItem(REG_KEY, JSON.stringify(reg));
  const upsertRegistry = () => {
    if (!state.user || state.user.role !== 'student') return;
    const reg = loadRegistry();
    const email = (state.user.email||'').toLowerCase();
    let rec = reg.find(r => (r.email||'').toLowerCase() === email);
    const payload = {
      email: state.user.email,
      lastName1: state.user.lastName1, lastName2: state.user.lastName2, firstName: state.user.firstName,
      gradeGroup: state.user.gradeGroup, nameFull: fullStudentName(state.user),
      lastSeen: new Date().toISOString(),
      xp: state.xp, streak: state.streak, dailyXp: state.dailyXp, dailyDate: state.dailyDate,
      completedCount: Object.keys(state.completed||{}).length,
      goal: state.goal, track: state.track,
      completed: state.completed, activity: state.activity
    };
    if (rec) Object.assign(rec, payload); else reg.push(payload);
    saveRegistry(reg);
  };
  const cleanText = (v) => typeof v === 'string' ? v.replace(/\uFFFD/g,'').replace(/Jos\u00e9 Luis/g,'Jos\u00e9 Luis').replace(/Jos\? Luis/g,'Jos\u00e9 Luis').replace(/Administrador \? /g,'Administrador \u00b7 ').replace(/\?ltimo/g,'\u00daltimo'): v;
  const sanitizeState = (st) => {
    if (!st || typeof st !== 'object') return st;
    if (st.name) st.name = cleanText(st.name);
    if (st.user && typeof st.user === 'object') {
      if (st.user.name) st.user.name = cleanText(st.user.name);
      if (st.user.full_name) st.user.full_name = cleanText(st.user.full_name);
      if (st.user.firstName) st.user.firstName = cleanText(st.user.firstName);
      if (st.user.lastName1) st.user.lastName1 = cleanText(st.user.lastName1);
      if (st.user.lastName2) st.user.lastName2 = cleanText(st.user.lastName2);
      if (st.user.role === 'admin') { st.user.name = 'José Luis Mayo Galeana'; st.name = st.name || 'José Luis'; }
    }
    return st;
  };
  const load = () => { try { return sanitizeState({ ...defaultState(), ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") }); } catch { return defaultState(); } };
  let saveTimer = null;
  const syncProgressRemote = () => {
    if (!window.OxyBackend || !OxyBackend.state.mode || OxyBackend.state.mode === 'local') return;
    if (!state.user || state.user.role !== 'student') return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      OxyBackend.saveProgress({xp:state.xp,streak:state.streak,dailyXp:state.dailyXp,dailyDate:state.dailyDate,goal:state.goal,track:state.track,lessonIndex:state.lessonIndex,completed:state.completed,activity:state.activity}).catch(()=>{});
    }, 600);
  };
  const save = () => { localStorage.setItem(STORE_KEY, JSON.stringify(state)); upsertRegistry(); syncProgressRemote(); };
  let state = load();

  const todayStr = () => new Date().toISOString().slice(0,10);
  const ensureDaily = () => {
    const t = todayStr();
    if (state.dailyDate !== t) { state.dailyDate = t; state.dailyXp = 0; }
    if (!state.activity) state.activity = {};
    if (!state.activity[t]) state.activity[t] = 0;
    if (state.lastDay) {
      const diff = Math.floor((new Date(t) - new Date(state.lastDay)) / 86400000);
      if (diff > 1) { state.streak = 0; }
    }
  };
  ensureDaily();

  const ui = {
    app: $("#app"), onboarding: $("#onboarding"), obName: $("#obName"), obGoal: $("#obGoal"), obTrack: $("#obTrack"), obStart: $("#obStart"),
    trackTitle: $("#trackTitle"), trackDesc: $("#trackDesc"), trackBadge: $("#trackBadge"), trackSelect: $("#trackSelect"),
    progressFill: $("#progressFill"), progressText: $("#progressText"), moduleProgress: $("#moduleProgress"), pathList: $("#pathList"),
    lessonEyebrow: $("#lessonEyebrow"), lessonTitle: $("#lessonTitle"), lessonSub: $("#lessonSub"), lessonContent: $("#lessonContent"),
    lessonXp: $("#lessonXp"), lessonLang: $("#lessonLang"), fileName: $("#fileName"), editor: $("#editor"),
    consoleOut: $("#consoleOut"), testsList: $("#testsList"), testBadge: $("#testBadge"), feedback: $("#feedback"),
    btnRun: $("#btnRun"), btnReset: $("#btnReset"), btnNext: $("#btnNext"), btnSolution: $("#btnSolution"), btnClear: $("#btnClear"), btnFormat: $("#btnFormat"),
    xpCount: $("#xpCount"), streakCount: $("#streakCount"), avatarBtn: $("#avatarBtn"), avatarLetter: $("#avatarLetter"),
    taskText: $("#taskText"), mascotText: $("#mascotText"), mascotCard: $("#mascotCard"),
    lineNums: $("#lineNums"), codeHighlight: $("#codeHighlight"), autocomplete: $("#autocomplete"), editorHint: $("#editorHint"),
    btnTheme: $("#btnTheme"), btnInstall: $("#btnInstall"),
    routesGrid: $("#routesGrid"), dailyFill: $("#dailyFill"), dailyText: $("#dailyText"), dailyStatus: $("#dailyStatus"), dailyDesc: $("#dailyDesc"),
    btnDaily: $("#btnDaily"), btnRandom: $("#btnRandom"), streakBig: $("#streakBig"),
    profileName: $("#profileName"), profileXp: $("#profileXp"), profileLevel: $("#profileLevel"), profileDone: $("#profileDone"), profileStreak: $("#profileStreak"),
    achievements: $("#achievements"), setName: $("#setName"), setGoal: $("#setGoal"), btnSaveSettings: $("#btnSaveSettings"),
    bottomNav: $("#bottomNav"), confetti: $("#confetti"),
    btnGoRoutes: $("#btnGoRoutes"),
    authScreen: $("#authScreen"), authError: $("#authError"), adminError: $("#adminError"),
    regLast1: $("#regLast1"), regLast2: $("#regLast2"), regFirst: $("#regFirst"), regGroup: $("#regGroup"), regEmail: $("#regEmail"),
    regPass: $("#regPass"), regPass2: $("#regPass2"), btnStudentRegister: $("#btnStudentRegister"),
    loginUser: $("#loginUser"), loginPass: $("#loginPass"), loginError: $("#loginError"), btnStudentLogin: $("#btnStudentLogin"),
    stuTabLogin: $("#stuTabLogin"), stuTabRegister: $("#stuTabRegister"), stuLoginBox: $("#stuLoginBox"), stuRegisterBox: $("#stuRegisterBox"),
    goRegister: $("#goRegister"), goLogin: $("#goLogin"), usernamePreviewValue: $("#usernamePreviewValue"),
    authTabStudent: $("#authTabStudent"), authTabAdmin: $("#authTabAdmin"), authStudent: $("#authStudent"), authAdmin: $("#authAdmin"),
    adminUser: $("#adminUser"), adminPass: $("#adminPass"), btnAdminEnter: $("#btnAdminEnter"),
    adminUser: $("#adminUser"), adminPass: $("#adminPass"),
    dashHello: $("#dashHello"), dashSub: $("#dashSub"), goalRing: $("#goalRing"), ringVal: $("#ringVal"),
    kpiXp: $("#kpiXp"), kpiXpDelta: $("#kpiXpDelta"), kpiLevel: $("#kpiLevel"), kpiLevelNext: $("#kpiLevelNext"),
    kpiStreak: $("#kpiStreak"), kpiDone: $("#kpiDone"), kpiDoneTotal: $("#kpiDoneTotal"),
    chartActivity: $("#chartActivity"), chartTracks: $("#chartTracks"), chartDonut: $("#chartDonut"),
    donutVal: $("#donutVal"), donutLegend: $("#donutLegend"), dashTrackList: $("#dashTrackList")
  };

  const trackById = (id) => TRACKS.find(t => t.id === id) || TRACKS[0];
  const getLessons = (id) => LESSONS[id] || [];
  const currentLesson = () => getLessons(state.track)[state.lessonIndex];
  const isDone = (id) => !!state.completed[id];
  const totalDone = () => Object.keys(state.completed).length;
  const escapeHtml = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

  function applyTheme() {
    const light = state.theme === "light";
    document.documentElement.setAttribute("data-theme", light ? "light" : "dark");
    ui.btnTheme.textContent = light ? "\u2600\uFE0F" : "\uD83C\uDF19";
    ui.btnTheme.title = light ? "Cambiar a modo oscuro" : "Cambiar a modo claro";
    ui.btnTheme.setAttribute("aria-label", ui.btnTheme.title);
  }

  function showApp() {
    ui.onboarding.classList.add("hidden");
    ui.app.style.display = "";
    ui.bottomNav.style.display = "";
    const navAdmin = $("#navAdmin");
    if (navAdmin) navAdmin.style.display = (state.user?.role === 'admin') ? '' : 'none';
    applyTheme();
    renderAll();
  }

  function setupOnboarding() {
    ui.obTrack.innerHTML = TRACKS.map(t => `<option value="${t.id}">${t.name}</option>`).join("");
    ui.obGoal.addEventListener("click", (e) => {
      const b = e.target.closest(".choice"); if(!b) return;
      $$("#obGoal .choice").forEach(x=>x.classList.remove("active")); b.classList.add("active");
      state.goal = Number(b.dataset.goal);
    });
    ui.obStart.addEventListener("click", () => {
      state.name = ui.obName.value.trim() || "Explorador";
      state.track = ui.obTrack.value || "js";
      state.onboarded = true;
      ensureDaily(); save(); showApp();
    });
  }

  function setMascot(mood, text) {
    ui.mascotCard.classList.remove("mood-happy","mood-sad");
    if (mood==="happy") ui.mascotCard.classList.add("mood-happy");
    if (mood==="sad") ui.mascotCard.classList.add("mood-sad");
    ui.mascotText.textContent = text;
  }

  // ---------- RENDER ----------
  function renderTrackTabs() {
    ui.trackSelect.innerHTML = TRACKS.map(t => `<option value="${t.id}" ${t.id===state.track?"selected":""}>${t.name}</option>`).join("");
  }

  function renderTrack() {
    const tr = trackById(state.track);
    const lessons = getLessons(state.track);
    const done = lessons.filter(l => isDone(l.id)).length;
    ui.trackTitle.textContent = tr.name;
    ui.trackDesc.textContent = tr.desc || "Aprende paso a paso.";
    ui.trackBadge.textContent = tr.icon;
    ui.trackBadge.style.color = tr.color;
    ui.trackBadge.style.borderColor = tr.color + "55";
    ui.trackBadge.style.background = tr.color + "18";
    ui.progressText.textContent = `${done}/${lessons.length}`;
    ui.progressFill.style.width = lessons.length ? (done/lessons.length*100)+"%" : "0%";
    renderModuleProgress(tr, lessons);
  }

  function renderModuleProgress(tr, lessons) {
    const mods = [];
    lessons.forEach(l => { if(!mods.includes(l.module)) mods.push(l.module); });
    ui.moduleProgress.innerHTML = mods.map(m => {
      const ls = lessons.filter(l=>l.module===m);
      const d = ls.filter(l=>isDone(l.id)).length;
      const pct = ls.length ? Math.round(d/ls.length*100) : 0;
      return `<div class="mod-prog-row"><span style="min-width:90px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.replace(/Módulo \d+ · /,'')}</span><div class="bar"><i style="width:${pct}%;background:linear-gradient(90deg,${tr.color},${tr.color}aa)"></i></div><span>${d}/${ls.length}</span></div>`;
    }).join("");
  }

  function renderPath() {
    const lessons = getLessons(state.track);
    ui.pathList.innerHTML = lessons.map((l, i) => {
      const done = isDone(l.id);
      const active = i === state.lessonIndex;
      const locked = i > 0 && !isDone(lessons[i-1].id) && !done && !active;
      const cls = ["path-node", done?"done":"", active?"active":"", locked?"locked":""].filter(Boolean).join(" ");
      const icon = done ? "?" : (locked ? "?" : (i+1));
      return `<div class="${cls}" data-idx="${i}" role="button" tabindex="0" aria-label="Lección ${i+1}: ${l.title}">
        <div class="node-dot">${icon}</div>
        <div class="node-info"><div class="node-title">${i+1}. ${l.title}</div><div class="node-sub">${l.module}</div></div>
      </div>`;
    }).join("");
    ui.pathList.querySelectorAll(".path-node").forEach(el => {
      el.addEventListener("click", () => { state.lessonIndex = Number(el.dataset.idx); save(); renderLesson(); renderPath(); });
      el.addEventListener("keydown", (e) => { if(e.key==="Enter") el.click(); });
    });
  }

  function renderLesson() {
    const tr = trackById(state.track);
    const l = currentLesson();
    if (!l) return;
    ui.lessonEyebrow.textContent = `${tr.name} ? ${l.module}`.toUpperCase();
    ui.lessonTitle.textContent = l.title;
    ui.lessonSub.textContent = l.sub || "";
    ui.lessonContent.innerHTML = l.content + (l.flowchart ? `<div class="flowchart-box"><div class="flowchart-title">Diagrama de flujo</div>${l.flowchart}</div>` : "");
    ui.lessonXp.textContent = `+${l.xp} XP`;
    ui.lessonLang.textContent = tr.name;
    ui.taskText.innerHTML = l.task;
    ui.fileName.textContent = fileNameFor(tr.id);
    ui.editor.value = l.starter || "";
    ui.consoleOut.textContent = "// La salida aparecerá aquí\n";
    ui.consoleOut.className = "console-out";
    ui.feedback.className = "feedback hidden";
    ui.feedback.textContent = "";
    ui.btnNext.classList.add("hidden");
    ui.testsList.innerHTML = l.tests.map(t => `<div class="test-item"><span class="test-icon">?</span><span>${t.name}</span></div>`).join("");
    ui.testBadge.textContent = `0/${l.tests.length}`;
    setMascot("neutral", l.hint || "Lee la instrucción y escribe el código paso a paso.");
    ui.editorHint.innerHTML = hintFor(tr.id);
    renderAutocomplete(tr.id);
    syncEditor();
  }

  function fileNameFor(id) { return ({js:"main.js", py:"main.py", ts:"main.ts", java:"Main.java", csharp:"Program.cs", go:"main.go", php:"index.php", ruby:"main.rb", git:"terminal.sh", alg:"algoritmo.js"})[id] || "main.txt"; }
  function hintFor(id) {
    const m = {js:"Usa <code>console.log()</code> para mostrar en consola.", py:"Usa <code>print()</code> para mostrar en consola.", ts:"Declara tipos y usa <code>console.log()</code>.", java:"Usa <code>System.out.println()</code>.", csharp:"Usa <code>Console.WriteLine()</code>.", go:"Usa <code>fmt.Println()</code>.", php:"Usa <code>echo</code>.", ruby:"Usa <code>puts</code>.", git:"Escribe el comando Git exacto.", alg:"Piensa en pasos: entrada ? proceso ? salida."};
    return "Tip: " + (m[id] || "Sigue la instrucción.");
  }

  function renderStats() {
    ui.xpCount.textContent = state.xp;
    ui.streakCount.textContent = state.streak;
    ui.streakBig.textContent = state.streak;
    const name = state.name || "O";
    ui.avatarLetter.textContent = name.trim().charAt(0).toUpperCase() || "O";
    // daily
    const pct = Math.min(100, (state.dailyXp / (state.goal||50)) * 100);
    ui.dailyFill.style.width = pct + "%";
    ui.dailyText.textContent = `${state.dailyXp} / ${state.goal||50} XP`;
    ui.dailyStatus.textContent = state.dailyXp >= (state.goal||50) ? "¡Completada!" : "En progreso";
    ui.dailyDesc.textContent = state.dailyXp >= (state.goal||50) ? "Meta cumplida hoy. ¡Sigue practicando!" : "Completa lecciones para ganar XP y mantener tu racha.";
  }

  function renderRoutes() {
    ui.routesGrid.innerHTML = TRACKS.map(t => {
      const lessons = getLessons(t.id);
      const done = lessons.filter(l=>isDone(l.id)).length;
      return `<div class="route-card" data-track="${t.id}">
        <div class="rc-top"><div class="rc-icon" style="background:${t.color}22;color:${t.color};border:1px solid ${t.color}55">${t.icon}</div>
        <div><h3>${t.name}</h3><p>${t.desc||""}</p></div></div>
        <div class="progress-label"><span>${done}/${lessons.length} lecciones</span><span>${lessons.length?Math.round(done/lessons.length*100):0}%</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${lessons.length?done/lessons.length*100:0}%;background:linear-gradient(90deg,${t.color},${t.color}cc)"></div></div>
      </div>`;
    }).join("");
    ui.routesGrid.querySelectorAll(".route-card").forEach(c => c.addEventListener("click", () => {
      state.track = c.dataset.track; state.lessonIndex = 0; save(); renderAll(); switchView("learn");
    }));
  }

  function renderProfile() {
    const u = state.user;
    const display = u?.role === 'admin' ? (u.name || 'Administrador') : (fullStudentName(u) || state.name || "Tu perfil");
    ui.profileName.textContent = display;
    const meta = $("#profileMeta");
    if (meta) {
      if (u?.role === 'admin') meta.textContent = "Administrador · Acceso completo";
      else if (u) meta.textContent = `Grupo ${u.gradeGroup || ''} ? ${u.email || ''} ? Progreso guardado en este dispositivo`;
      else meta.textContent = "Tu progreso se guarda en este dispositivo.";
    }
    ui.profileXp.textContent = state.xp;
    ui.profileLevel.textContent = Math.floor(state.xp/100)+1;
    ui.profileDone.textContent = totalDone();
    ui.profileStreak.textContent = state.streak;
    ui.setName.value = state.name || "";
    ui.setGoal.value = String(state.goal||50);
    const achs = [
      {id:"a1", name:"Primer paso", ok: totalDone()>=1},
      {id:"a5", name:"5 lecciones", ok: totalDone()>=5},
      {id:"a20", name:"20 lecciones", ok: totalDone()>=20},
      {id:"a50", name:"50 lecciones", ok: totalDone()>=50},
      {id:"xp100", name:"100 XP", ok: state.xp>=100},
      {id:"xp500", name:"500 XP", ok: state.xp>=500},
      {id:"streak3", name:"Racha 3 días", ok: state.streak>=3},
      {id:"alltrack", name:"Ruta completa", ok: TRACKS.some(t=>getLessons(t.id).length>0 && getLessons(t.id).every(l=>isDone(l.id)))}
    ];
    ui.achievements.innerHTML = achs.map(a=>`<div class="ach ${a.ok?"unlocked":""}">${a.ok?"👋":"👋"} ${a.name}</div>`).join("");
  }

  function renderAll() { renderTrackTabs(); renderTrack(); renderPath(); renderLesson(); renderStats(); renderRoutes(); renderProfile(); renderDashboard(); }


  // ---------- EDITOR ----------
  function syncEditor() {
    const code = ui.editor.value;
    const lines = code.split("\n").length;
    ui.lineNums.innerHTML = Array.from({length:lines}, (_,i)=>i+1).join("<br>");
    ui.codeHighlight.innerHTML = highlight(code, state.track) + "\n";
    ui.lineNums.scrollTop = ui.editor.scrollTop;
    ui.codeHighlight.scrollTop = ui.editor.scrollTop;
    ui.codeHighlight.scrollLeft = ui.editor.scrollLeft;
  }
  function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  function highlight(code, track) {
    // simple tokenizer
    let s = esc(code);
    // comments
    if (track === 'py' || track === 'git' || track === 'ruby') {
      s = s.replace(/(#.*)$/gm, '<span class="tok-com">$1</span>');
    } else {
      s = s.replace(/(\/\/.*)$/gm, '<span class="tok-com">$1</span>');
    }
    // strings
    s = s.replace(/(&quot;(?:(?!&quot;).)*&quot;|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, '<span class="tok-str">$1</span>');
    // numbers
    s = s.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    // keywords
    const kw = {
      js:/\b(const|let|var|function|return|if|else|for|while|true|false|console|log)\b/g,
      ts:/\b(const|let|var|function|return|if|else|for|while|true|false|console|log|string|number|boolean|type|interface)\b/g,
      py:/\b(def|return|if|else|elif|for|while|in|print|True|False|None|import|from|const)\b/g,
      java:/\b(public|class|static|void|int|String|double|boolean|new|return|if|else|for|while|final|System|out|println)\b/g,
      csharp:/\b(using|class|static|void|int|string|double|bool|new|return|if|else|for|while|const|Console|WriteLine)\b/g,
      go:/\b(package|import|func|main|var|const|return|if|else|for|fmt|Println)\b/g,
      php:/\b(echo|if|else|for|while|function|return|const)\b/g,
      ruby:/\b(def|end|if|else|elsif|puts|return|true|false|do)\b/g,
      git:/\b(git|echo|cd|ls|mkdir)\b/g,
      alg:/\b(const|let|var|function|return|if|else|for|while|true|false|console|log)\b/g
    };
    const re = kw[track] || kw.js;
    s = s.replace(re, '<span class="tok-kw">$1</span>');
    return s;
  }

  function renderAutocomplete(track) {
    const items = {
      js:["console.log()","let ","const ","function ","if () {}","for () {}"],
      ts:["console.log()","let nombre: string = ","const ","function ","if () {}"],
      py:["print()","def ","if ","for ","while "],
      java:["System.out.println();","String ","int ","final ","if () {}"],
      csharp:["Console.WriteLine();","string ","int ","const ","if () {}"],
      go:['fmt.Println()'," := ","const ","func ","if  {}"],
      php:["echo ","$nombre = ","const ","if () {}"],
      ruby:["puts ","def ","end","if "],
      git:["git init","git status","git add .","git commit -m \"\"","git push"],
      alg:["console.log()","let ","const ","if () {}","for () {}"]
    };
    ui.autocomplete.innerHTML = (items[track]||[]).map(t=>`<button class="ac-item" data-ins="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join("");
    ui.autocomplete.querySelectorAll(".ac-item").forEach(b=>b.addEventListener("click",()=>{
      insertAtCursor(b.dataset.ins);
      ui.editor.focus();
    }));
  }
  function insertAtCursor(text) {
    const e = ui.editor;
    const start = e.selectionStart, end = e.selectionEnd;
    e.value = e.value.slice(0,start) + text + e.value.slice(end);
    e.selectionStart = e.selectionEnd = start + text.length;
    syncEditor();
  }

  function formatCode() {
    // basic formatter
    let code = ui.editor.value;
    code = code.replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n');
    // simple indent for braces
    if (["js","ts","java","csharp","go","alg"].includes(state.track)) {
      const lines = code.split('\n'); let indent=0; const out=[];
      for (let raw of lines) {
        let line = raw.trim();
        if (line.startsWith('}')) indent = Math.max(0, indent-1);
        out.push('  '.repeat(indent) + line);
        if (line.endsWith('{')) indent++;
      }
      code = out.join('\n');
    }
    ui.editor.value = code.trim() + "\n";
    syncEditor();
  }

  // ---------- RUNNERS (from previous version, extended) ----------
  const runners = {
    js: runJS, alg: runJS, ts: runTS, py: runPython, git: runGit, java: runJavaLike, csharp: runCSharpLike, go: runGoLike, php: runPHPLike, ruby: runRubyLike
  };

  function normalize(s) { return String(s).replace(/\r\n/g,"\n").replace(/\s+$/gm,"").trim(); }

  function runJS(code) {
    const logs = []; const orig = console.log;
    console.log = (...args) => logs.push(args.map(a => typeof a==="object"?JSON.stringify(a):String(a)).join(" "));
    try { const fn = new Function(code); const r = fn(); if (r !== undefined && logs.length===0) logs.push(String(r)); return {ok:true,out:logs.join("\n")}; }
    catch(e){ return {ok:false,out:(logs.join("\n")+(logs.length?"\n":""))+"Error: "+e.message}; }
    finally{ console.log = orig; }
  }

  function runTS(code) {
    let js = code
      .replace(/:\s*(string|number|boolean|any|void|unknown|never)\b(\[\])?/g,'')
      .replace(/\b(interface|type)\s+[A-Za-z_][A-Za-z0-9_]*\s*=?\s*\{[\s\S]*?\}\s*;?/g,'')
      .replace(/export\s+/g,'').replace(/import\s+.*?;\s*/g,'');
    return runJS(js);
  }

  function runPython(code) {
    const lines = code.replace(/\r\n/g,"\n").split("\n");
    const env = {}; const out = [];
    const evalExpr = (expr) => {
      expr = expr.trim();
      let m;
      if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) return expr.slice(1,-1);
      if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
      if (expr === 'True') return true; if (expr === 'False') return false;
      if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(expr)) { if (!(expr in env)) throw new Error("NameError: nombre '"+expr+"' no definido"); return env[expr]; }
      if (m = expr.match(/^str\((.+)\)$/)) return String(evalExpr(m[1]));
      if (m = expr.match(/^(.+)\s*\+\s*(.+)$/)) { const a=evalExpr(m[1]), b=evalExpr(m[2]); return (typeof a==="string"||typeof b==="string") ? String(a)+String(b) : a+b; }
      if (m = expr.match(/^(.+)\s*-\s*(.+)$/)) return Number(evalExpr(m[1])) - Number(evalExpr(m[2]));
      if (m = expr.match(/^(.+)\s*\*\s*(.+)$/)) return Number(evalExpr(m[1])) * Number(evalExpr(m[2]));
      if (m = expr.match(/^(.+)\s*\/\s*(.+)$/)) return Number(evalExpr(m[1])) / Number(evalExpr(m[2]));
      if (m = expr.match(/^(.+)\s*==\s*(.+)$/)) return evalExpr(m[1]) === evalExpr(m[2]);
      throw new Error("Expresión no soportada: " + expr);
    };
    try {
      for (let raw of lines) {
        const line = raw.trim();
        if (!line || line.startsWith('#')) continue;
        let m;
        if (m = line.match(/^print\((.*)\)$/)) { const inner=m[1].trim(); out.push(inner===""?"":String(evalExpr(inner))); continue; }
        if (m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/)) { env[m[1]] = evalExpr(m[2]); continue; }
        throw new Error("Línea no soportada: " + line);
      }
      return {ok:true,out:out.join("\n")};
    } catch(e){ return {ok:false,out:(out.join("\n")+(out.length?"\n":""))+"Error: "+e.message}; }
  }

  function runGit(code) {
    const raw = code.replace(/\r\n/g,"\n");
    const lines = raw.split("\n").map(l=>l.trim()).filter(l=>l && !l.startsWith("#"));
    if (lines.length===0) return {ok:false,out:"Escribe un comando."};
    const responses = [];
    for (const line of lines) {
      if (line === "git init") responses.push("Initialized empty Git repository in /project/.git/");
      else if (line === "git status") responses.push("On branch main\nnothing to commit, working tree clean");
      else if (line.startsWith("git add")) responses.push("Cambios agregados al área de preparación.");
      else if (line.startsWith("git commit")) { const m=line.match(/-m\s+["'](.+)["']/); responses.push(`[main ${(Math.random().toString(16).slice(2,9))}] ${m?m[1]:"mensaje"}\n 1 file changed`); }
      else if (line.startsWith("git branch")) responses.push(line==="git branch"?"* main":"Rama creada.");
      else if (line.startsWith("git checkout") || line.startsWith("git switch")) responses.push("Cambiado de rama.");
      else if (line.startsWith("git merge")) responses.push("Merge completado.");
      else if (line.startsWith("git log")) responses.push("commit a1b2c3d (HEAD -> main)\nAuthor: Tú <tu@email.com>\n\n    Primer commit");
      else if (line.startsWith("git remote add")) responses.push("Remoto agregado.");
      else if (line.startsWith("git push")) responses.push("Cambios enviados al remoto.");
      else if (line.startsWith("git pull")) responses.push("Ya estás actualizado.");
      else if (line.startsWith("git clone")) responses.push("Repositorio clonado.");
      else if (line.startsWith("echo ")) responses.push(line.replace(/^echo\s+/, '').replace(/^"|"$/g,'').replace(/^'|'$/g,''));
      else if (line.startsWith("mkdir ")) responses.push("");
      else responses.push("Comando simulado: " + line);
    }
    const lesson = currentLesson();
    const expected = (lesson.tests.find(t=>t.type==="output")?.expected || "").trim();
    const out = responses.filter(x=>x!=="").join("\n");
    if (expected && normalize(out) === normalize(expected)) return {ok:true,out};
    if (expected && normalize(lines.join("\n")) === normalize(expected)) return {ok:true,out:lines.join("\n")};
    return {ok:true,out: out || "(sin salida)"};
  }

  function simCStyle(code, lang) {
    const lines = code.replace(/\r\n/g,"\n").split("\n");
    const env = {}; const out = []; const decl = /^(?:int|long|float|double|string|String|bool|boolean|var|auto|const|final)\s+/;
    const evalSimple = (expr) => {
      expr = expr.trim().replace(/;$/,'');
      if (expr.includes(' . ')) return expr.split(' . ').map(p=>String(evalSimple(p.trim()))).join('');
      let m;
      if (m = expr.match(/^(.+)\.to_s$/)) return String(evalSimple(m[1]));
      if ((expr.startsWith('"') && expr.endsWith('"'))) return expr.slice(1,-1).replace(/\\n/g,'\n').replace(/\\t/g,'\t');
      if ((expr.startsWith("'") && expr.endsWith("'"))) return expr.slice(1,-1).replace(/\\n/g,'\n').replace(/\\t/g,'\t');
      if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
      if (expr==='true' || expr==='True') return true;
      if (expr==='false' || expr==='False') return false;
      if (m = expr.match(/^\$([A-Za-z_][A-Za-z0-9_]*)$/)) { const k=m[1]; if(k in env) return env[k]; throw new Error('Variable no definida: $'+k); }
      if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(expr)) { if(expr in env) return env[expr]; throw new Error('Variable no definida: '+expr); }
      if (m = expr.match(/^(.+)\s*\*\s*(.+)$/)) return Number(evalSimple(m[1])) * Number(evalSimple(m[2]));
      if (m = expr.match(/^(.+)\s*\+\s*(.+)$/)) { const a=evalSimple(m[1]), b=evalSimple(m[2]); return (typeof a==='string'||typeof b==='string')? String(a)+String(b):a+b; }
      if (m = expr.match(/^(.+)\s*-\s*(.+)$/)) return Number(evalSimple(m[1])) - Number(evalSimple(m[2]));
      return expr;
    };
    try {
      for (let raw of lines) {
        let line = raw.trim();
        if (!line) continue;
        if (line.startsWith('//') || line.startsWith('#') || line.startsWith('/*') || line.startsWith('*')) continue;
        if (/^(public|class|using|namespace|package|import|func|def|end|if|else|\{|\}|\)|\()/.test(line) && !line.includes('Console.WriteLine') && !line.includes('System.out.println') && !line.includes('fmt.Println') && !line.includes('echo') && !line.startsWith('puts ')) {
          // allow for/while/if blocks by simple handling? skip structural for now except simple ones
          if (/^(public|class|using|namespace|package|import|func|def|end|\{|\})/.test(line)) continue;
        }
        let m;
        if (m = line.match(/^System\.out\.println\((.*)\);$/)) { out.push(String(evalSimple(m[1]))); continue; }
        if (m = line.match(/^Console\.WriteLine\((.*)\);$/)) { out.push(String(evalSimple(m[1]))); continue; }
        if (m = line.match(/^fmt\.Println\((.*)\)$/)) { out.push(String(evalSimple(m[1]))); continue; }
        if (m = line.match(/^echo\s+(.+);?$/)) { out.push(String(evalSimple(m[1]))); continue; }
        if (m = line.match(/^puts\s+(.+)$/)) { out.push(String(evalSimple(m[1]))); continue; }
        if (m = line.match(/^print\((.*)\)$/)) { out.push(String(evalSimple(m[1]))); continue; }
        // php $var = expr;
        if (m = line.match(/^\$([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // typed decl
        if (m = line.match(/^(?:final\s+|const\s+)?(?:int|long|float|double|string|String|bool|boolean|var|auto)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // go/ruby/js-like assign :=
        if (m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*(.+)$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // generic assign
        if (m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);?$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // const NAME = expr (go/php style without type)
        if (m = line.match(/^const\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);?$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // ignore common structural
        if (/^(for|while|if|else|\}|\{|return)/.test(line)) continue;
        // if couldn't parse, ignore (best-effort)
      }
      return {ok:true,out:out.join("\n")};
    } catch(e){ return {ok:false,out:(out.join("\n")+(out.length?"\n":""))+"Error: "+e.message}; }
  }

  function runJavaLike(code){ return simCStyle(code,'java'); }
  function runCSharpLike(code){ return simCStyle(code,'csharp'); }
  function runGoLike(code){ return simCStyle(code,'go'); }
  function runPHPLike(code){ return simCStyle(code,'php'); }
  function runRubyLike(code){ return simCStyle(code,'ruby'); }



  // ---------- DASHBOARD ----------
  function lastNDays(n){
    const out=[]; const now=new Date();
    for(let i=n-1;i>=0;i--){ const d=new Date(now); d.setDate(now.getDate()-i); out.push(d.toISOString().slice(0,10)); }
    return out;
  }
  function animateNumber(el, target, suffix=""){
    const start = 0; const dur=800; const t0=performance.now();
    function step(t){ const p=Math.min(1,(t-t0)/dur); const v=Math.round(start+(target-start)*(1-Math.pow(1-p,3))); el.textContent=v+suffix; if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  function drawLineChart(canvas, labels, values, color){
    if(!canvas) return;
    const ctx=canvas.getContext('2d');
    const W=canvas.clientWidth||600, H=220; const dpr=window.devicePixelRatio||1;
    canvas.width=W*dpr; canvas.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);
    const pad={l:36,r:16,t:16,b:28}; const iw=W-pad.l-pad.r, ih=H-pad.t-pad.b;
    const max=Math.max(10, ...values);
    const x=i=>pad.l + (i*(iw/Math.max(1,values.length-1)));
    const y=v=>pad.t + ih - (v/max)*ih;
    // grid
    ctx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--panel-border').trim()||'#243244';
    ctx.lineWidth=1;
    for(let g=0;g<=4;g++){ const gy=pad.t + (ih*g/4); ctx.beginPath(); ctx.moveTo(pad.l,gy); ctx.lineTo(W-pad.r,gy); ctx.stroke(); 
      ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--muted2').trim()||'#7f93a8'; ctx.font='11px Outfit'; ctx.fillText(String(Math.round(max*(4-g)/4)),4,gy+4); }
    // area
    ctx.beginPath(); ctx.moveTo(x(0),y(values[0]||0));
    for(let i=1;i<values.length;i++) ctx.lineTo(x(i),y(values[i]||0));
    ctx.lineTo(x(values.length-1),pad.t+ih); ctx.lineTo(x(0),pad.t+ih); ctx.closePath();
    const grad=ctx.createLinearGradient(0,pad.t,0,pad.t+ih); grad.addColorStop(0,color+'55'); grad.addColorStop(1,color+'00');
    ctx.fillStyle=grad; ctx.fill();
    // line
    ctx.beginPath(); ctx.moveTo(x(0),y(values[0]||0));
    for(let i=1;i<values.length;i++) ctx.lineTo(x(i),y(values[i]||0));
    ctx.strokeStyle=color; ctx.lineWidth=2.5; ctx.stroke();
    // points
    values.forEach((v,i)=>{ ctx.beginPath(); ctx.arc(x(i),y(v),3.5,0,Math.PI*2); ctx.fillStyle=color; ctx.fill(); ctx.strokeStyle='#0b0f14'; ctx.lineWidth=1.5; ctx.stroke(); });
    // labels
    ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--muted').trim()||'#9fb0c2'; ctx.font='11px Outfit'; ctx.textAlign='center';
    labels.forEach((lb,i)=>ctx.fillText(lb, x(i), H-6));
  }
  function drawBarChart(canvas, labels, values, colors){
    if(!canvas) return;
    const ctx=canvas.getContext('2d');
    const W=canvas.clientWidth||600, H=220; const dpr=window.devicePixelRatio||1;
    canvas.width=W*dpr; canvas.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);
    const pad={l:28,r:10,t:14,b:34}; const iw=W-pad.l-pad.r, ih=H-pad.t-pad.b;
    const max=Math.max(1,...values);
    const bw = iw/values.length*0.6; const gap = iw/values.length*0.4;
    // grid
    ctx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--panel-border').trim()||'#243244'; ctx.lineWidth=1;
    for(let g=0;g<=4;g++){ const gy=pad.t + (ih*g/4); ctx.beginPath(); ctx.moveTo(pad.l,gy); ctx.lineTo(W-pad.r,gy); ctx.stroke(); }
    values.forEach((v,i)=>{
      const bh=(v/max)*ih; const x=pad.l + i*(bw+gap)+gap/2; const y=pad.t+ih-bh;
      const col=colors[i]||'#6AF0B0';
      const grad=ctx.createLinearGradient(0,y,0,pad.t+ih); grad.addColorStop(0,col); grad.addColorStop(1,col+'66');
      ctx.fillStyle=grad; roundRect(ctx,x,y,bw,Math.max(2,bh),6); ctx.fill();
      ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--muted').trim()||'#9fb0c2'; ctx.font='10px Outfit'; ctx.textAlign='center';
      const lbl = labels[i].length>6?labels[i].slice(0,5)+'…':labels[i];
      ctx.fillText(lbl, x+bw/2, H-8);
      ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--text').trim()||'#eef4fb'; ctx.font='11px Outfit';
      ctx.fillText(String(v), x+bw/2, y-5);
    });
  }
  function roundRect(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
  function drawDonut(canvas, segments){
    if(!canvas) return;
    const ctx=canvas.getContext('2d'); const dpr=window.devicePixelRatio||1;
    const S=220; canvas.width=S*dpr; canvas.height=S*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,S,S);
    const total = segments.reduce((a,s)=>a+s.value,0) || 1;
    let a = -Math.PI/2; const cx=110, cy=110, r=90, ir=62;
    segments.forEach(seg=>{
      const slice = (seg.value/total)*Math.PI*2;
      ctx.beginPath(); ctx.moveTo(cx+Math.cos(a)*r, cy+Math.sin(a)*r);
      ctx.arc(cx,cy,r,a,a+slice); ctx.arc(cx,cy,ir,a+slice,a,true); ctx.closePath();
      ctx.fillStyle=seg.color; ctx.fill();
      a += slice;
    });
    // inner hole
    ctx.beginPath(); ctx.arc(cx,cy,ir-2,0,Math.PI*2); ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--panel').trim()||'#141b24'; ctx.fill();
  }

  let dashTimer = null;
  function renderDashboard(){
    if (!ui.dashHello) return;
    const u = state.user;
    const name = u?.role === 'admin' ? (u.name || 'Administrador') : (fullStudentName(u) || state.name || "Estudiante");
    ui.dashHello.textContent = `Hola, ${name}`;
    const meta = u?.role === 'admin' ? 'Modo administrador ? Monitoreo de plataforma' : `Grupo ${u?.gradeGroup || ''} · ${u?.email || ''}`;
    ui.dashSub.textContent = meta + " · Aquí ves tu progreso en tiempo real." ;
    const totalLessons = TRACKS.reduce((a,t)=>a+getLessons(t.id).length,0);
    const done = totalDone();
    const pct = totalLessons ? Math.round(done/totalLessons*100) : 0;
    const goal = state.goal || 50;
    const dailyPct = Math.min(100, Math.round((state.dailyXp/goal)*100));
    // ring
    const circ = 2*Math.PI*52;
    ui.goalRing.style.strokeDasharray = String(circ);
    ui.goalRing.style.strokeDashoffset = String(circ * (1 - dailyPct/100));
    ui.ringVal.textContent = dailyPct + "%";
    // KPIs
    animateNumber(ui.kpiXp, state.xp);
    ui.kpiXpDelta.textContent = `+${state.dailyXp} hoy`;
    ui.kpiLevel.textContent = String(Math.floor(state.xp/100)+1);
    ui.kpiLevelNext.textContent = `${state.xp%100}/100 al siguiente`;
    animateNumber(ui.kpiStreak, state.streak);
    animateNumber(ui.kpiDone, done);
    ui.kpiDoneTotal.textContent = `de ${totalLessons}`;

    // activity chart
    const days = lastNDays(7);
    const vals = days.map(d => (state.activity && state.activity[d]) ? state.activity[d] : 0);
    const labels = days.map(d => d.slice(5).replace('-','/'));
    drawLineChart(ui.chartActivity, labels, vals, '#6AF0B0');

    // per-track bar
    const tLabels = TRACKS.map(t=>t.name);
    const tVals = TRACKS.map(t=>getLessons(t.id).filter(l=>isDone(l.id)).length);
    const tColors = TRACKS.map(t=>t.color);
    drawBarChart(ui.chartTracks, tLabels, tVals, tColors);

    // donut
    const remaining = Math.max(0, totalLessons-done);
    drawDonut(ui.chartDonut, [{value:done,color:'#6AF0B0'},{value:remaining,color:'#2a3a4f'}]);
    ui.donutVal.textContent = pct + '%';
    ui.donutLegend.innerHTML = `
      <div class="legend-item"><span class="legend-dot" style="background:#6AF0B0"></span>Completadas<span class="legend-val">${done}</span></div>
      <div class="legend-item"><span class="legend-dot" style="background:#2a3a4f"></span>Pendientes<span class="legend-val">${remaining}</span></div>
      <div class="legend-item"><span class="legend-dot" style="background:#5AD7FF"></span>Rutas activas<span class="legend-val">${TRACKS.length}</span></div>
      <div class="legend-item"><span class="legend-dot" style="background:#ffd37a"></span>Meta diaria<span class="legend-val">${state.dailyXp}/${goal} XP</span></div>
    `;

    // track list (change course)
    ui.dashTrackList.innerHTML = TRACKS.map(t=>{
      const ls=getLessons(t.id); const dn=ls.filter(l=>isDone(l.id)).length; const p=ls.length?Math.round(dn/ls.length*100):0;
      const active = t.id===state.track;
      return `<div class="dash-track-item ${active?'active':''}" data-track="${t.id}">
        <div class="dt-ico" style="background:${t.color}22;color:${t.color};border:1px solid ${t.color}55">${t.icon}</div>
        <div style="min-width:90px"><div class="dt-name">${t.name}</div><div class="dt-meta">${dn}/${ls.length} lecciones</div></div>
        <div class="dt-bar"><i style="width:${p}%;background:${t.color}"></i></div>
        <div class="dt-pct">${p}%</div>
      </div>`;
    }).join('');
    ui.dashTrackList.querySelectorAll('.dash-track-item').forEach(el=>el.addEventListener('click',()=>{
      state.track = el.dataset.track; state.lessonIndex = 0; save(); switchView('learn'); renderAll();
    }));

    // live refresh (animated "real-time" feel)
    clearInterval(dashTimer);
    dashTimer = setInterval(()=>{
      if (document.getElementById('view-dashboard').style.display === 'none') return;
      // subtle refresh of charts (simulates live)
      drawLineChart(ui.chartActivity, labels, vals, '#6AF0B0');
      const pulse = ui.goalRing; if(pulse){ pulse.style.filter = 'drop-shadow(0 0 6px rgba(106,240,176,.6))'; setTimeout(()=>pulse.style.filter='',400); }
    }, 4000);
  }
  // ---------- CHECK ----------
  function check() {
    const l = currentLesson();
    const tr = trackById(state.track);
    const code = ui.editor.value;
    const runner = runners[tr.id] || runJS;
    const result = runner(code);

    ui.consoleOut.textContent = result.out || "(sin salida)";
    ui.consoleOut.className = "console-out " + (result.ok ? "" : "error");

    let passed = 0;
    const items = [];
    for (const t of l.tests) {
      let ok = false;
      if (t.type === "output") ok = result.ok && normalize(result.out) === normalize(t.expected);
      else if (t.type === "code") ok = new RegExp(t.pattern, "m").test(code);
      if (ok) passed++;
      items.push(`<div class="test-item ${ok?"pass":"fail"}"><span class="test-icon">${ok?"?":"?"}</span><span>${t.name}${(!ok && t.hint)?`<div class="tiny muted" style="margin-top:4px">${t.hint}</div>`:""}</span></div>`);
    }
    ui.testsList.innerHTML = items.join("");
    ui.testBadge.textContent = `${passed}/${l.tests.length}`;

    const all = passed === l.tests.length && l.tests.length > 0;
    if (all) {
      ui.consoleOut.classList.add("success");
      ui.feedback.className = "feedback success pop";
      ui.feedback.textContent = "¡Correcto! +" + l.xp + " XP";
      ui.btnNext.classList.remove("hidden");
      setMascot("happy", "¡Muy bien! Lo resolviste. Sigue al siguiente paso.");
      const wasDone = isDone(l.id);
      if (!wasDone) {
        state.completed[l.id] = true;
        state.xp += l.xp;
        state.dailyXp += l.xp;
        const t = todayStr();
        if (!state.activity) state.activity = {};
        state.activity[t] = (state.activity[t] || 0) + l.xp;
        if (state.lastDay !== t) {
          const diff = state.lastDay ? Math.floor((new Date(t)-new Date(state.lastDay))/86400000) : 999;
          state.streak = (diff === 1) ? (state.streak + 1) : 1;
          state.lastDay = t;
        }
        save();
        renderStats(); renderTrack(); renderPath(); renderRoutes(); renderProfile(); renderDashboard();
      }
      burstConfetti();
    } else {
      ui.feedback.className = "feedback error shake";
      ui.feedback.textContent = result.ok ? "Aún no pasa. Revisa el objetivo y vuelve a intentar." : "Hay un error en tu código. Mira la consola.";
      setMascot("sad", result.ok ? "Casi. Revisa el objetivo y ajusta tu código." : "Hay un error. Lee el mensaje de la consola y corrígelo.");
      ui.btnNext.classList.add("hidden");
    }
  }

  // ---------- CONFETTI ----------
  function burstConfetti() {
    const c = ui.confetti; const ctx = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight;
    const pieces = Array.from({length:90}, ()=>({
      x: c.width/2 + (Math.random()-0.5)*120, y: c.height*0.35,
      vx:(Math.random()-0.5)*8, vy:(Math.random()-1.2)*8, g:0.22+Math.random()*0.1,
      s:5+Math.random()*6, r:Math.random()*Math.PI, vr:(Math.random()-0.5)*0.2,
      col:["#6AF0B0","#5AD7FF","#ffd37a","#ff8fb0","#b59bff"][Math.floor(Math.random()*5)]
    }));
    let t=0;
    function frame(){
      t++; ctx.clearRect(0,0,c.width,c.height);
      pieces.forEach(p=>{ p.vy+=p.g; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.fillStyle=p.col; ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*0.6); ctx.restore(); });
      if (t<90) requestAnimationFrame(frame); else ctx.clearRect(0,0,c.width,c.height);
    }
    frame();
  }

  // ---------- NAV ----------
  function switchView(name) {
    ["learn","dashboard","routes","practice","profile","admin"].forEach(v => {
      const el = document.getElementById("view-"+v);
      if (el) el.style.display = (v===name ? "" : "none");
    });
    $$(".nav-btn").forEach(b=>b.classList.toggle("active", b.dataset.nav===name));
    $$(".bnav").forEach(b=>b.classList.toggle("active", b.dataset.nav===name));
    if (name==="profile") renderProfile();
    if (name==="routes") renderRoutes();
    if (name==="practice") renderStats();
    if (name==="dashboard") renderDashboard();
    if (name==="admin") renderAdmin();
    window.scrollTo({top:0,behavior:"smooth"});
  }

  // ---------- EVENTS ----------
  ui.btnRun.addEventListener("click", check);
  ui.btnReset.addEventListener("click", () => { const l=currentLesson(); ui.editor.value = l.starter||""; ui.consoleOut.textContent="// La salida aparecerá aquí\n"; ui.consoleOut.className="console-out"; ui.feedback.className="feedback hidden"; ui.btnNext.classList.add("hidden"); setMascot("neutral","Editor reiniciado. Intenta de nuevo."); syncEditor(); });
  ui.btnSolution.addEventListener("click", () => { const l=currentLesson(); ui.editor.value = l.solution||""; setMascot("neutral","Esa es una solución posible. Intenta entenderla y luego ejecútala."); syncEditor(); });
  ui.btnClear.addEventListener("click", () => { ui.consoleOut.textContent=""; ui.consoleOut.className="console-out"; });
  ui.btnFormat.addEventListener("click", formatCode);
  ui.btnNext.addEventListener("click", () => { const lessons=getLessons(state.track); if (state.lessonIndex < lessons.length-1){ state.lessonIndex++; save(); renderLesson(); renderPath(); renderTrack(); window.scrollTo({top:0,behavior:"smooth"});} else { setMascot("happy","¡Completaste esta ruta! Elige otra en Rutas."); } });
  ui.editor.addEventListener("input", syncEditor);
  ui.editor.addEventListener("scroll", () => { ui.lineNums.scrollTop = ui.editor.scrollTop; ui.codeHighlight.scrollTop = ui.editor.scrollTop; ui.codeHighlight.scrollLeft = ui.editor.scrollLeft; });
  ui.editor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") { e.preventDefault(); insertAtCursor("  "); }
    if ((e.ctrlKey||e.metaKey) && e.key === "Enter") { e.preventDefault(); check(); }
  });
  ui.trackSelect.addEventListener("change", (e) => { state.track = e.target.value; state.lessonIndex = 0; save(); renderAll(); });
  if (ui.btnGoRoutes) ui.btnGoRoutes.addEventListener("click", () => switchView("routes"));

  $$(".nav-btn, .bnav").forEach(b => b.addEventListener("click", () => switchView(b.dataset.nav)));
  ui.avatarBtn.addEventListener("click", ()=>switchView("profile"));

  ui.btnTheme.addEventListener("click", () => { state.theme = state.theme==="light"?"dark":"light"; applyTheme(); save(); });

  ui.btnDaily.addEventListener("click", () => {
    // go to first not-done lesson in current track
    const lessons = getLessons(state.track);
    const idx = lessons.findIndex(l=>!isDone(l.id));
    state.lessonIndex = idx >= 0 ? idx : 0;
    save(); renderLesson(); renderPath(); switchView("learn");
  });
  ui.btnRandom.addEventListener("click", () => {
    const lessons = getLessons(state.track);
    const pool = lessons.map((l,i)=>i).filter(i=>!isDone(lessons[i].id));
    const pick = (pool.length?pool:lessons.map((_,i)=>i))[Math.floor(Math.random()*(pool.length||lessons.length))];
    state.lessonIndex = pick; save(); renderLesson(); renderPath(); switchView("learn");
  });

  ui.btnSaveSettings.addEventListener("click", () => {
    state.name = ui.setName.value.trim() || state.name || "Explorador";
    state.goal = Number(ui.setGoal.value) || 50;
    save(); renderStats(); renderProfile();
    setMascot("happy","Ajustes guardados.");
    alert("Ajustes guardados.");
  });
  const btnLogout = $("#btnLogout");
  if (btnLogout) btnLogout.addEventListener("click", () => { if(confirm('¿Cerrar sesión?')) logout(); });
  const btnLogoutTop = $("#btnLogoutTop");
  if (btnLogoutTop) btnLogoutTop.addEventListener("click", () => { if(confirm('¿Cerrar sesión?')) logout(); });

  // admin
  const navAdmin = $("#navAdmin");
  if (navAdmin) navAdmin.style.display = (state.user?.role === 'admin') ? '' : 'none';
  $("#btnExportCsv")?.addEventListener("click", exportCSV);
  $("#btnExportPdf")?.addEventListener("click", exportPDF);
  $("#admSearch")?.addEventListener("input", renderAdmin);
  $("#admFilterGroup")?.addEventListener("change", renderAdmin);
  $("#admSort")?.addEventListener("change", renderAdmin);
    $("#btnResetAll")?.addEventListener("click", async () => {
    if (!confirm('¿Reiniciar ajustes/progreso de TODOS los alumnos?')) return;
    if (window.OxyBackend && OxyBackend.state.mode !== 'local') {
      try { await OxyBackend.resetAll(); } catch(e){ alert(e.message||'Error al reiniciar'); }
    }
    const reg = getRegistry().map(r => ({...r, xp:0, streak:0, dailyXp:0, completed:{}, activity:{}, completedCount:0}));
    setRegistry(reg);
    if (state.user?.role !== 'admin') { state.xp=0; state.streak=0; state.dailyXp=0; state.completed={}; state.activity={}; save(); }
    renderAdmin(); renderAll();
  });
  $("#btnAddContent")?.addEventListener("click", addCustomLesson);

// ---------- AUTH ----------
  function normalizeUserPart(s){
    return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'').trim();
  }
  function makeUsername(firstName, lastName1){
    const first = normalizeUserPart((firstName||'').trim().split(/\s+/)[0]);
    const last = normalizeUserPart((lastName1||'').trim());
    return (first && last) ? (first + '.' + last) : (first || last || 'alumno');
  }
  function showAuth(){
    ui.authScreen.classList.remove('hidden');
    ui.app.style.display = 'none';
    const obs = document.getElementById('onboarding'); if (obs) obs.classList.add('hidden');
  }
  function hideAuth(){ ui.authScreen.classList.add('hidden'); }
  function showStudentLogin(){
    ui.stuTabLogin.classList.add('active'); ui.stuTabRegister.classList.remove('active');
    ui.stuLoginBox.style.display=''; ui.stuRegisterBox.style.display='none';
    ui.authError.textContent=''; ui.loginError.textContent='';
  }
  function showStudentRegister(){
    ui.stuTabRegister.classList.add('active'); ui.stuTabLogin.classList.remove('active');
    ui.stuRegisterBox.style.display=''; ui.stuLoginBox.style.display='none';
    ui.authError.textContent=''; ui.loginError.textContent='';
  }
  function updateUsernamePreview(){
    const u = makeUsername(ui.regFirst.value, ui.regLast1.value);
    if (ui.usernamePreviewValue) ui.usernamePreviewValue.textContent = u || 'nombre.apellido';
  }
  function persistSessionUser(user){
    // store minimal session for restore
    localStorage.setItem('oxylab_session', JSON.stringify({role:user.role, email:user.email||'', username:user.username||'', nameFull:user.full_name||user.nameFull||user.name||'', firstName:user.first_name||user.firstName||'', gradeGroup:user.grade_group||user.gradeGroup||''}));
  }
  function loadSessionUser(){
    try { return JSON.parse(localStorage.getItem('oxylab_session')||'null'); } catch { return null; }
  }
  function clearSessionUser(){ localStorage.removeItem('oxylab_session'); }

  function proceedAfterAuth(){
    ui.app.style.display='';
    if (state.user?.role === 'admin') { ui.btnLogout.classList.remove('hidden'); const bl=document.getElementById('btnLogoutTop'); if(bl) bl.classList.remove('hidden'); showApp(); switchView('admin'); return; }
    const bl=document.getElementById('btnLogoutTop'); if(bl) bl.classList.remove('hidden');
    setupOnboarding();
    if (!state.onboarded) { if (state.user?.firstName) ui.obName.value = state.user.firstName; ui.onboarding.classList.remove('hidden'); }
    else { showApp(); }
  }

  async function doStudentRegister(){
    const last1 = ui.regLast1.value.trim();
    const last2 = ui.regLast2.value.trim();
    const first = ui.regFirst.value.trim();
    const group = ui.regGroup.value;
    const email = ui.regEmail.value.trim().toLowerCase();
    const pass = ui.regPass.value;
    const pass2 = ui.regPass2.value;
    const username = makeUsername(first, last1);
    ui.authError.textContent='';
    if (!last1 || !last2 || !first || !group || !email || !pass || !pass2) { ui.authError.textContent='Completa todos los campos para continuar.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { ui.authError.textContent='Escribe un correo electrónico válido.'; return; }
    if (pass.length < 6) { ui.authError.textContent='La contraseña debe tener al menos 6 caracteres.'; return; }
    if (pass !== pass2) { ui.authError.textContent='Las contraseñas no coinciden.'; return; }

    try {
      if (window.OxyBackend && OxyBackend.state.mode !== 'local') {
        await OxyBackend.registerStudent({ last_name1:last1, last_name2:last2, first_name:first, grade_group:group, email, password:pass, username });
      }
    } catch(e) {
      ui.authError.textContent = e.message || 'No se pudo registrar.';
      // if backend exists but failed (duplicate etc), stop; if no backend continue local
      if (window.OxyBackend && OxyBackend.state.mode !== 'local') return;
    }

    // local fallback record
    const reg = loadRegistry();
    const existingCreds = JSON.parse(localStorage.getItem('oxylab_creds')||'[]');
    const credConflict = existingCreds.find(c => ((c.username||'').toLowerCase() === username.toLowerCase() || (c.email||'').toLowerCase() === email) && c.pass);
    if (credConflict && !(window.OxyBackend && OxyBackend.state.mode !== 'local')) { ui.authError.textContent='Ese usuario o correo ya existe. Inicia sesión.'; return; }
    state.user = { role:'student', lastName1:last1, lastName2:last2, firstName:first, gradeGroup:group, email, username, nameFull: last1+' '+last2+' '+first };
    state.name = first;
    // save local credential for local mode
    if (!window.OxyBackend || OxyBackend.state.mode === 'local') {
      const rec = { username, email, pass, lastName1:last1,lastName2:last2,firstName:first,gradeGroup:group,nameFull:last1+' '+last2+' '+first };
      const creds = JSON.parse(localStorage.getItem('oxylab_creds')||'[]');
      const i = creds.findIndex(c=>c.username===username||c.email===email);
      if (i>=0) creds[i]=rec; else creds.push(rec);
      localStorage.setItem('oxylab_creds', JSON.stringify(creds));
    }
    // try load remote progress
    try {
      if (window.OxyBackend && OxyBackend.state.mode !== 'local') {
        const rp = await OxyBackend.loadProgress();
        if (rp && (rp.xp || Object.keys(rp.completed||{}).length)) {
          state.completed = rp.completed||{}; state.xp=rp.xp||0; state.streak=rp.streak||0; state.dailyXp=rp.dailyXp||0; state.dailyDate=rp.dailyDate||null; state.activity=rp.activity||{}; state.track=rp.track||state.track; state.goal=rp.goal||state.goal; state.lessonIndex=rp.lessonIndex||0;
        }
      }
    } catch(e){ console.warn('remote progress:', e.message); }
    persistSessionUser(state.user);
    save();
    hideAuth();
    proceedAfterAuth();
  }

  async function doStudentLogin(){
    const username = (ui.loginUser.value||'').trim().toLowerCase();
    const pass = ui.loginPass.value||'';
    ui.loginError.textContent='';
    if (!username || !pass) { ui.loginError.textContent='Escribe tu usuario y contraseña.'; return; }
    try {
      if (window.OxyBackend && OxyBackend.state.mode !== 'local') {
        const u = await OxyBackend.loginStudent({ username, password: pass });
        state.user = { role:'student', lastName1:u.last_name1||'', lastName2:u.last_name2||'', firstName:u.first_name||'', gradeGroup:u.grade_group||'', email:u.email||'', username:u.username||username, nameFull:u.full_name||'' };
        state.name = state.user.firstName || state.name || 'Alumno';
        const rp = await OxyBackend.loadProgress();
        if (rp) { state.completed = rp.completed||{}; state.xp=rp.xp||0; state.streak=rp.streak||0; state.dailyXp=rp.dailyXp||0; state.dailyDate=rp.dailyDate||null; state.activity=rp.activity||{}; state.track=rp.track||state.track; state.goal=rp.goal||state.goal; state.lessonIndex=rp.lessonIndex||0; }
        persistSessionUser(state.user); save(); hideAuth(); proceedAfterAuth(); return;
      }
    } catch(e) {
      ui.loginError.textContent = e.message || 'No se pudo iniciar sesión.';
      if (window.OxyBackend && OxyBackend.state.mode !== 'local') return;
    }
    // local mode
    const creds = JSON.parse(localStorage.getItem('oxylab_creds')||'[]');
    const found = creds.find(c => (c.username||'').toLowerCase()===username && c.pass===pass);
    if (!found) { ui.loginError.textContent='Usuario o contraseña incorrectos.'; return; }
    state.user = { role:'student', lastName1:found.lastName1, lastName2:found.lastName2, firstName:found.firstName, gradeGroup:found.gradeGroup, email:found.email, username:found.username, nameFull:found.nameFull };
    state.name = found.firstName || 'Alumno';
    // restore progress from registry
    const reg = loadRegistry();
    const existing = reg.find(r => (r.email||'').toLowerCase() === (found.email||'').toLowerCase());
    if (existing) { state.completed=existing.completed||{}; state.xp=existing.xp||0; state.streak=existing.streak||0; state.dailyXp=existing.dailyXp||0; state.dailyDate=existing.dailyDate||null; state.activity=existing.activity||{}; state.track=existing.track||state.track; state.goal=existing.goal||state.goal; }
    persistSessionUser(state.user); save(); hideAuth(); proceedAfterAuth();
  }

  function setupAuth(){
    ui.authTabStudent.addEventListener('click', () => { ui.authTabStudent.classList.add('active'); ui.authTabAdmin.classList.remove('active'); ui.authStudent.style.display=''; ui.authAdmin.style.display='none'; });
    ui.authTabAdmin.addEventListener('click', () => { ui.authTabAdmin.classList.add('active'); ui.authTabStudent.classList.remove('active'); ui.authAdmin.style.display=''; ui.authStudent.style.display='none'; });
    ui.stuTabLogin.addEventListener('click', showStudentLogin);
    ui.stuTabRegister.addEventListener('click', showStudentRegister);
    ui.goRegister.addEventListener('click', showStudentRegister);
    ui.goLogin.addEventListener('click', showStudentLogin);
    ['input','change'].forEach(ev=>{ ui.regFirst.addEventListener(ev, updateUsernamePreview); ui.regLast1.addEventListener(ev, updateUsernamePreview); });
    updateUsernamePreview();
    ui.btnStudentRegister.addEventListener('click', doStudentRegister);
    ui.btnStudentLogin.addEventListener('click', doStudentLogin);
    ui.loginPass.addEventListener('keydown', (e)=>{ if(e.key==='Enter') doStudentLogin(); });
    ui.regPass2.addEventListener('keydown', (e)=>{ if(e.key==='Enter') doStudentRegister(); });

    ui.btnAdminEnter.addEventListener('click', async () => {
      const user = ui.adminUser.value.trim();
      const pass = ui.adminPass.value;
      ui.adminError.textContent='';
      if (!user || !pass) { ui.adminError.textContent='Completa usuario y contraseña.'; return; }
      try {
        if (window.OxyBackend && OxyBackend.state.mode !== 'local') {
          const u = await OxyBackend.loginAdmin(user, pass);
          state.user = { role:'admin', name: u.full_name || 'José Luis Mayo Galeana', email: u.email || 'admin@oxylab.local' };
          state.name = 'José Luis'; persistSessionUser(state.user); save(); hideAuth(); proceedAfterAuth(); return;
        }
      } catch(e) { /* fallback local */ }
      if (user === 'admin' && pass === 'monitoreoc31') {
        state.user = { role:'admin', name:'José Luis Mayo Galeana', email:'admin@oxylab.local' };
        state.name='José Luis'; persistSessionUser(state.user); save(); hideAuth(); proceedAfterAuth();
      } else {
        ui.adminError.textContent='Usuario o contraseña incorrectos.';
      }
    });
  }
  // ---------- INSTALL (PWA) ----------
  let deferredPrompt = null;
  const installBanner = $("#installBanner");
  const btnInstallBanner = $("#btnInstallBanner");
  const btnInstallDismiss = $("#btnInstallDismiss");
  const installBannerMsg = $("#installBannerMsg");
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isMobileOrTablet = () => /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.innerWidth < 1024);
  const hideInstallBanner = () => installBanner && installBanner.classList.add("hidden");
  const showInstallBanner = (msg, showBtn=true) => {
    if (!installBanner || isStandalone()) return;
    if (localStorage.getItem("oxylab_install_dismissed") === "1") return;
    if (installBannerMsg && msg) installBannerMsg.textContent = msg;
    if (btnInstallBanner) btnInstallBanner.classList.toggle("hidden", !showBtn);
    installBanner.classList.remove("hidden");
  };
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); deferredPrompt = e;
    if (ui.btnInstall) ui.btnInstall.classList.remove("hidden");
    showInstallBanner("Instálala en tu celular o tablet para usarla como app, incluso sin conexión.", true);
  });
  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null;
      hideInstallBanner();
      return;
    }
    if (isIOS()) {
      showInstallBanner("En iPhone/iPad: toca el botón Compartir (⬆) y luego 'Agregar a pantalla de inicio'.", false);
      alert("Para instalar en iPhone/iPad:\n1. Toca Compartir (⬆)\n2. Elige 'Agregar a pantalla de inicio'\n3. Confirma 'Agregar'");
      return;
    }
    const msg = "Para instalar en Windows/Mac/Linux: usa el ícono de instalar en la barra de direcciones o el menú del navegador (Instalar app / Crear acceso directo).";
    showInstallBanner(msg, false);
    alert(msg);
  }
  if (ui.btnInstall) ui.btnInstall.addEventListener("click", triggerInstall);
  if (btnInstallBanner) btnInstallBanner.addEventListener("click", triggerInstall);
  if (btnInstallDismiss) btnInstallDismiss.addEventListener("click", () => { localStorage.setItem("oxylab_install_dismissed","1"); hideInstallBanner(); });
  window.addEventListener("appinstalled", () => { deferredPrompt = null; hideInstallBanner(); if (ui.btnInstall) ui.btnInstall.classList.add("hidden"); });
  if (!isStandalone() && isMobileOrTablet() && !localStorage.getItem("oxylab_install_dismissed")) {
    if (isIOS()) {
      showInstallBanner("En iPhone/iPad: toca Compartir y luego 'Agregar a pantalla de inicio'.", false);
    } else {
      showInstallBanner("Instálala en tu celular o tablet para usarla como app.", true);
      if (ui.btnInstall) ui.btnInstall.classList.remove("hidden");
    }
  }

  function exportCSV() {
    const reg = getRegistry();
    const today = new Date().toLocaleString('es-MX');
    const total = reg.length;
    const avgXp = total ? Math.round(reg.reduce((a,r)=>a+(r.xp||0),0)/total) : 0;
    const avgDone = total ? Math.round(reg.reduce((a,r)=>a+(r.completedCount||0),0)/total) : 0;
    const rows = reg.map((r,i)=>`<tr>
      <td>${i+1}</td><td>${escapeHtml(r.lastName1||'')}</td><td>${escapeHtml(r.lastName2||'')}</td><td>${escapeHtml(r.firstName||'')}</td>
      <td>${escapeHtml(r.nameFull||'')}</td><td>${escapeHtml(r.gradeGroup||'')}</td><td>${escapeHtml(r.email||'')}</td>
      <td style="text-align:right">${r.xp||0}</td><td style="text-align:right">${r.completedCount||0}</td><td style="text-align:right">${r.streak||0}</td>
      <td>${escapeHtml((r.lastSeen||'').slice(0,19).replace('T',' '))}</td>
    </tr>`).join('');
    const html = `<!doctype html><html><head><meta charset="UTF-8">
    <style>
      body{font-family:Calibri,Arial,sans-serif;font-size:12px;color:#1a2b3c}
      .title{font-size:20px;font-weight:bold;color:#0f6a4f;margin:0}
      .sub{color:#567;margin:2px 0 12px 0}
      .kpis{margin:10px 0 16px 0}
      .kpis td{padding:8px 14px;border:1px solid #cfe0d8;background:#f3fbf7;font-weight:bold}
      .kpis .lbl{font-size:10px;color:#567;font-weight:normal;display:block}
      table.data{border-collapse:collapse;width:100%}
      table.data th{background:#0f6a4f;color:#fff;padding:10px 8px;border:1px solid #0b5a42;text-align:left;font-size:11px}
      table.data td{padding:8px;border:1px solid #d7e3df}
      table.data tr:nth-child(even){background:#f7fbfa}
      .foot{margin-top:10px;color:#678;font-size:10px}
    </style></head><body>
    <p class="title">Oxylab ? Reporte de avances de alumnos</p>
    <p class="sub">Generado: ${escapeHtml(today)} | Administrador: Jos? Luis Mayo Galeana</p>
    <table class="kpis"><tr>
      <td><span class="lbl">Alumnos registrados</span>${total}</td>
      <td><span class="lbl">XP promedio</span>${avgXp}</td>
      <td><span class="lbl">Lecciones promedio</span>${avgDone}</td>
      <td><span class="lbl">Plataforma</span>Oxylab</td>
    </tr></table>
    <table class="data">
      <thead><tr><th>#</th><th>Apellido paterno</th><th>Apellido materno</th><th>Nombre(s)</th><th>Nombre completo</th><th>Grupo</th><th>Correo</th><th>XP</th><th>Lecciones</th><th>Racha</th><th>?ltimo acceso</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="11">Sin registros</td></tr>'}</tbody>
    </table>
    <p class="foot">Oxylab ? Reporte generado autom?ticamente ? ${escapeHtml(today)}</p>
    </body></html>`;
    const blob = new Blob(["\uFEFF"+html], {type:"application/vnd.ms-excel;charset=utf-8;"});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = "oxylab_avances_alumnos.xls"; a.click();
    URL.revokeObjectURL(a.href);
  }

  function exportPDF() {
    const reg = getRegistry();
    const today = new Date().toLocaleString('es-MX');
    const total = reg.length;
    const avgXp = total ? Math.round(reg.reduce((a,r)=>a+(r.xp||0),0)/total) : 0;
    const avgDone = total ? Math.round(reg.reduce((a,r)=>a+(r.completedCount||0),0)/total) : 0;
    const top = [...reg].sort((a,b)=>(b.xp||0)-(a.xp||0))[0];
    const rows = reg.map((r,i) => `<tr>
      <td class="n">${i+1}</td>
      <td><div class="name">${escapeHtml(r.nameFull||'')}</div><div class="mail">${escapeHtml(r.email||'')}</div></td>
      <td><span class="group">${escapeHtml(r.gradeGroup||'')}</span></td>
      <td class="num">${r.xp||0}</td>
      <td class="num">${r.completedCount||0}</td>
      <td class="num">${r.streak||0}</td>
      <td>${escapeHtml((r.lastSeen||'').slice(0,16).replace('T',' '))}</td>
    </tr>`).join('');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Reporte Oxylab</title>
    <style>
      @page{size:A4;margin:18mm}
      *{box-sizing:border-box}
      body{font-family:Inter,Arial,sans-serif;margin:0;color:#16283a;background:#fff}
      .header{display:flex;justify-content:space-between;align-items:flex-start;padding:22px 24px;background:linear-gradient(135deg,#0f2a2a,#163b3a);color:#fff;border-radius:14px}
      .brand{font-size:28px;font-weight:800;letter-spacing:-.5px}.brand span{color:#6AF0B0}
      .sub{color:#b8d6cf;margin-top:6px;font-size:12px}
      .meta{text-align:right;font-size:11px;color:#cfe7df;line-height:1.7}
      .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:18px 0}
      .kpi{padding:14px 16px;border:1px solid #d9e8e3;border-radius:12px;background:#f6fbfa}
      .kpi .lbl{font-size:10px;color:#5c7488;text-transform:uppercase;letter-spacing:.6px;font-weight:700}
      .kpi .val{font-size:26px;font-weight:800;color:#103a34;margin-top:6px}
      .section{margin:18px 0 10px;font-size:13px;font-weight:800;color:#163b3a}
      table{width:100%;border-collapse:collapse;font-size:11px}
      th{background:#163b3a;color:#fff;padding:10px 8px;text-align:left;font-size:10px;letter-spacing:.4px;text-transform:uppercase}
      td{padding:9px 8px;border-bottom:1px solid #e3ecea;vertical-align:middle}
      tr:nth-child(even){background:#f8fcfb}
      .n{color:#6b8296;width:28px}.num{text-align:right;font-weight:700;color:#123}.name{font-weight:700;color:#16283a}.mail{font-size:10px;color:#6b8296;margin-top:2px}
      .group{display:inline-block;padding:4px 8px;border-radius:999px;background:#eaf7f1;color:#1b6a52;font-weight:700;font-size:10px}
      .footer{margin-top:18px;padding-top:10px;border-top:1px solid #dbe7e3;display:flex;justify-content:space-between;font-size:10px;color:#6b8296}
      @media print{.no-print{display:none}}
    </style></head><body>
    <div class="header">
      <div><div class="brand">Oxy<span>lab</span></div><div class="sub">Reporte profesional de avances de alumnos</div></div>
      <div class="meta"><div><b>Administrador:</b> Jos? Luis Mayo Galeana</div><div><b>Generado:</b> ${escapeHtml(today)}</div><div><b>Plataforma:</b> Oxylab</div></div>
    </div>
    <div class="kpis">
      <div class="kpi"><div class="lbl">Alumnos registrados</div><div class="val">${total}</div></div>
      <div class="kpi"><div class="lbl">XP promedio</div><div class="val">${avgXp}</div></div>
      <div class="kpi"><div class="lbl">Lecciones promedio</div><div class="val">${avgDone}</div></div>
      <div class="kpi"><div class="lbl">Mejor alumno (XP)</div><div class="val" style="font-size:16px">${escapeHtml(top?.nameFull || '-')}</div></div>
    </div>
    <div class="section">Detalle de alumnos</div>
    <table><thead><tr><th>#</th><th>Alumno</th><th>Grupo</th><th>XP</th><th>Lecciones</th><th>Racha</th><th>?ltimo acceso</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="7">Sin registros</td></tr>'}</tbody></table>
    <div class="footer"><span>Oxylab ? Sistema de aprendizaje de programaci?n</span><span>Documento generado autom?ticamente</span></div>
    <script>window.onload=()=>window.print()<\/script></body></html>`;
    const w = window.open('', '_blank');
    w.document.write(html); w.document.close();
  }


  // ---------- RESTORED FUNCTIONS ----------
  function fullStudentName(u) {
    if (!u) return "";
    return [u.lastName1, u.lastName2, u.firstName].filter(Boolean).join(" ").replace(/\s+/g," ").trim();
  }

  function getRegistry() { return loadRegistry(); }

  function setRegistry(reg) { saveRegistry(reg); }

  function logout() {
    state.user = null;
    save();
    showAuth();
  }

  async function renderAdmin() {
    if (!state.user || state.user.role !== 'admin') return;
    let reg = getRegistry();
    if (window.OxyBackend && OxyBackend.state.mode !== 'local') {
      try { const remote = await OxyBackend.listStudents(); if (Array.isArray(remote)) reg = remote; } catch(e){ console.warn('admin remote:', e.message); }
    }
    const q = ($("#admSearch")?.value || "").toLowerCase().trim();
    const gf = $("#admFilterGroup")?.value || "";
    const sort = $("#admSort")?.value || "name";
    let rows = reg.slice();
    if (q) rows = rows.filter(r => ((r.nameFull||'')+' '+(r.email||'')).toLowerCase().includes(q));
    if (gf) rows = rows.filter(r => r.gradeGroup === gf);
    rows.sort((a,b)=>{
      if (sort==='xp') return (b.xp||0)-(a.xp||0);
      if (sort==='done') return (b.completedCount||0)-(a.completedCount||0);
      if (sort==='recent') return String(b.lastSeen||'').localeCompare(String(a.lastSeen||''));
      return String(a.nameFull||'').localeCompare(String(b.nameFull||''));
    });
    // KPIs
    const total = reg.length;
    const avgXp = total ? Math.round(reg.reduce((a,r)=>a+(r.xp||0),0)/total) : 0;
    const avgDone = total ? Math.round(reg.reduce((a,r)=>a+(r.completedCount||0),0)/total) : 0;
    const today = todayStr();
    const activeToday = reg.filter(r => (r.lastSeen||'').slice(0,10) === today || r.dailyDate === today).length;
    $("#admTotal").textContent = total;
    $("#admAvgXp").textContent = avgXp;
    $("#admAvgDone").textContent = avgDone;
    $("#admActiveToday").textContent = activeToday;

    // charts
    const groups = ["1°A","2°A","3°A"];
    const gCounts = groups.map(g => reg.filter(r=>r.gradeGroup===g).length);
    const gXp = groups.map(g => { const rs=reg.filter(r=>r.gradeGroup===g); return rs.length? Math.round(rs.reduce((a,r)=>a+(r.xp||0),0)/rs.length):0; });
    drawBarChart($("#chartGroups"), groups, gCounts, ["#5AD7FF","#6AF0B0","#ffd37a"]);
    drawBarChart($("#chartGroupXp"), groups, gXp, ["#b59bff","#ff9b7a","#7fe7ff"]);

    // table
    const tbody = $("#admTbody");
    tbody.innerHTML = rows.map(r => {
      const last = r.lastSeen ? new Date(r.lastSeen).toLocaleString('es-MX') : '-';
      return `<tr>
        <td>${escapeHtml(r.nameFull||'')}</td>
        <td>${escapeHtml(r.gradeGroup||'')}</td>
        <td>${escapeHtml(r.email||'')}</td>
        <td>${r.xp||0}</td>
        <td>${r.completedCount||0}</td>
        <td>${r.streak||0}</td>
        <td>${escapeHtml(last)}</td>
        <td><div class="row-actions">
          <button class="btn-mini" data-act="reset-progress" data-email="${escapeHtml(r.email||'')}">Reiniciar progreso</button>
          <button class="btn-mini danger" data-act="delete" data-email="${escapeHtml(r.email||'')}">Eliminar</button>
        </div></td>
      </tr>`;
    }).join('') || `<tr><td colspan="8" class="muted">No hay alumnos registrados.</td></tr>`;

    tbody.querySelectorAll('[data-act]').forEach(btn => btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      if (btn.dataset.act === 'reset-progress') {
        if (!confirm(`¿Reiniciar progreso de ${email}?`)) return;
        if (window.OxyBackend && OxyBackend.state.mode !== 'local') {
          try { await OxyBackend.resetStudent(email); } catch(e){ alert(e.message||'Error'); }
        }
        const reg2 = getRegistry();
        const rec = reg2.find(x => (x.email||'').toLowerCase()===email.toLowerCase());
        if (rec) { rec.xp=0; rec.streak=0; rec.dailyXp=0; rec.completed={}; rec.activity={}; rec.completedCount=0; setRegistry(reg2); }
        if (state.user?.email?.toLowerCase()===email.toLowerCase()) { state.xp=0; state.streak=0; state.dailyXp=0; state.completed={}; state.activity={}; save(); }
        renderAdmin(); renderAll();
      }
      if (btn.dataset.act === 'delete') {
        if (!confirm(`¿Eliminar registro de ${email}?`)) return;
        if (window.OxyBackend && OxyBackend.state.mode !== 'local') {
          try { await OxyBackend.deleteStudent(email); } catch(e){ alert(e.message||'Error'); }
        }
        let reg2 = getRegistry().filter(x => (x.email||'').toLowerCase()!==email.toLowerCase());
        setRegistry(reg2);
        renderAdmin();
      }
    }));

    renderContentAdmin();
  }

  function renderContentAdmin(){
    const sel = $("#admContentTrack");
    if (sel && !sel.dataset.ready) {
      sel.innerHTML = TRACKS.map(t=>`<option value="${t.id}">${t.name}</option>`).join('');
      sel.dataset.ready = '1';
    }
    const list = loadCustomLessons();
    const box = $("#admContentList");
    if (!box) return;
    box.innerHTML = list.map((c,i)=>`<div class="content-item"><div><div class="ci-title">${escapeHtml(c.title)}</div><div class="ci-meta">${escapeHtml(c.track)} · salida: ${escapeHtml(c.expected||'')}</div></div><button class="btn-mini danger" data-del-custom="${i}">Quitar</button></div>`).join('') || '<div class="muted tiny">No hay lecciones personalizadas.</div>';
    box.querySelectorAll('[data-del-custom]').forEach(b=>b.addEventListener('click',()=>{
      const l = loadCustomLessons(); const removed = l[Number(b.dataset.delCustom)];
      l.splice(Number(b.dataset.delCustom),1); saveCustomLessons(l);
      if (removed) { const arr = LESSONS[removed.track]||[]; LESSONS[removed.track]=arr.filter(x=>x.id!==removed.id); }
      renderContentAdmin(); renderAll();
    }));
  }

  function saveCustomLessons(list){ localStorage.setItem(CUSTOM_KEY, JSON.stringify(list)); }

  function loadCustomLessons(){ try { return JSON.parse(localStorage.getItem(CUSTOM_KEY)||'[]'); } catch { return []; } }

  function loadCustomLessonsIntoTracks(){
    const list = loadCustomLessons();
    list.forEach(c => {
      if (!LESSONS[c.track]) LESSONS[c.track] = [];
      if (LESSONS[c.track].some(l=>l.id===c.id)) return;
      LESSONS[c.track].push({id:c.id, module:"Módulo personalizado", title:c.title, sub:"Lección agregada por el administrador", xp:20,
        content:`<h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.task)}</p>`,
        task:escapeHtml(c.task), starter:"// tu solución\n", hints:["Sigue la instrucción."], solution:"",
        tests:[{name:"Salida esperada", type:"output", expected:c.expected, hint:`Debe mostrar: ${c.expected}`}]});
    });
  }

  function addCustomLesson(){
    const track = $("#admContentTrack").value;
    const title = $("#admContentTitle").value.trim();
    const task = $("#admContentTask").value.trim();
    const expected = $("#admContentExpected").value.trim();
    if(!title || !task || !expected){ alert('Completa título, tarea y salida esperada.'); return; }
    const list = loadCustomLessons();
    const id = 'custom-' + Date.now();
    list.push({id, track, title, task, expected});
    saveCustomLessons(list);
    // also inject into live LESSONS so it appears
    const lesson = {id, module:"Módulo personalizado", title, sub:"Lección agregada por el administrador", xp:20,
      content:`<h3>${escapeHtml(title)}</h3><p>${escapeHtml(task)}</p>`,
      task:escapeHtml(task), starter:"// tu solución\n", hints:["Sigue la instrucción."], solution:"",
      tests:[{name:"Salida esperada", type:"output", expected:expected, hint:`Debe mostrar: ${expected}`}]};
    if (!LESSONS[track]) LESSONS[track]=[];
    LESSONS[track].push(lesson);
    $("#admContentTitle").value=''; $("#admContentTask").value=''; $("#admContentExpected").value='';
    renderContentAdmin(); renderAll();
    alert('Lección agregada.');
  }

  // ---------- INIT ----------
  async function init() {
    try { loadCustomLessonsIntoTracks(); } catch(e) { console.warn(e); }
    try { applyTheme(); } catch(e) { console.warn(e); }
    try { setupAuth(); } catch(e) { console.error('setupAuth error', e); const el=document.getElementById('loginError'); if(el) el.textContent='Error al iniciar sesión: '+(e?.message||e); }
    try {
      if (window.OxyBackend) {
        const timeout = new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')), 2500));
        await Promise.race([OxyBackend.init(), timeout]).catch(e=>console.warn('backend init', e));
        console.log('Oxylab backend:', OxyBackend.state.mode);
        const lbl=document.getElementById('backendModeLabel');
        if(lbl){ const m=OxyBackend.state.mode; lbl.textContent = m==='php'?'Modo: PHP + MySQL (LAN)': m==='supabase'?'Modo: Supabase (Web/App)':'Modo local (sin backend)'; }
      }
    } catch(e) { console.warn('backend init', e); }
    try {
      if (!state.user) { showAuth(); return; }
      if (!state.onboarded && state.user.role !== "admin") { setupOnboarding(); if (state.user?.firstName) ui.obName.value = state.user.firstName; ui.onboarding.classList.remove("hidden"); return; }
      showApp();
      if (state.user?.role === 'admin') switchView('admin');
    } catch (e) {
      console.error('Oxylab init error:', e);
      const el = document.getElementById('loginError');
      if (el) el.textContent = 'Error al iniciar: ' + (e && e.message ? e.message : e);
      showAuth();
    }
  }
  init();

  // Failsafe: ensure auth tabs work even if init failed
  try {
    window.__failsafe = 'ran';
    const aS = document.getElementById('authTabStudent');
    const aA = document.getElementById('authTabAdmin');
    const sBox = document.getElementById('authStudent');
    const aBox = document.getElementById('authAdmin');
    if (aS && aA && sBox && aBox) {
      aS.addEventListener('click', () => { aS.classList.add('active'); aA.classList.remove('active'); sBox.style.display=''; aBox.style.display='none'; });
      aA.addEventListener('click', () => { aA.classList.add('active'); aS.classList.remove('active'); aBox.style.display=''; sBox.style.display='none'; });
    }
    const stL = document.getElementById('stuTabLogin');
    const stR = document.getElementById('stuTabRegister');
    const stLBox = document.getElementById('stuLoginBox');
    const stRBox = document.getElementById('stuRegisterBox');
    const goR = document.getElementById('goRegister');
    const goL = document.getElementById('goLogin');
    function showL(){ if(stL)stL.classList.add('active'); if(stR)stR.classList.remove('active'); if(stLBox)stLBox.style.display=''; if(stRBox)stRBox.style.display='none'; }
    function showR(){ if(stR)stR.classList.add('active'); if(stL)stL.classList.remove('active'); if(stRBox)stRBox.style.display=''; if(stLBox)stLBox.style.display='none'; }
    if(stL) stL.addEventListener('click', showL);
    if(stR) stR.addEventListener('click', showR);
    if(goR) goR.addEventListener('click', showR);
    if(goL) goL.addEventListener('click', showL);
  } catch(e) { console.error('failsafe auth', e); }
})();

