(() => {
  'use strict';

  const TRACKS = window.OXYLAB_TRACKS || [];
  const LESSONS_BY_TRACK = window.OXYLAB_LESSONS || { js: [] };
  const STORE_KEY = 'oxylab_v2';

  const $ = (id) => document.getElementById(id);
  const ui = {
    pathList: $('pathList'), lessonEyebrow: $('lessonEyebrow'), lessonTitle: $('lessonTitle'),
    lessonSub: $('lessonSub'), lessonContent: $('lessonContent'), taskText: $('taskText'),
    lessonXp: $('lessonXp'), editor: $('editor'), lineNums: $('lineNums'),
    consoleOut: $('consoleOut'), testsOut: $('testsOut'), feedback: $('feedback'),
    btnRun: $('btnRun'), btnCheck: $('btnCheck'), btnResetCode: $('btnResetCode'),
    btnClearConsole: $('btnClearConsole'), btnReset: $('btnReset'), testBadge: $('testBadge'),
    hint1: $('hint1'), hint2: $('hint2'), hint2Box: $('hint2Box'), solutionBox: $('solutionBox'),
    solutionCode: $('solutionCode'), showHint2: $('showHint2'), showSolution: $('showSolution'),
    xpText: $('xpText'), xpBar: $('xpBar'), levelNum: $('levelNum'), levelTitle: $('levelTitle'),
    streakNum: $('streakNum'), streakTop: $('streakTop'), doneNum: $('doneNum'), goalNum: $('goalNum'),
    avatar: $('avatar'), profileName: $('profileName'), toast: $('toast')
  };

  const levelTitles = ['Iniciando', 'Explorador', 'Practicante', 'Constructor', 'Constante', 'Pro'];

  function defaultState() {
    const track = window.OXYLAB_DEFAULT_TRACK || (TRACKS[0]?.id || 'js');
    const lessons = LESSONS_BY_TRACK[track] || [];
    return { name: 'Estudiante', xp: 0, done: {}, current: lessons[0]?.id || null, track,
      streak: 0, lastDay: null, todayDone: 0, todayDate: null, codeByLesson: {} };
  }

  function load() {
    try { const raw = localStorage.getItem(STORE_KEY); if (!raw) return defaultState(); return Object.assign(defaultState(), JSON.parse(raw)); }
    catch { return defaultState(); }
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }

  let state = load();
  let lastRun = { output: '', code: '', passed: false, results: [] };

  function todayStr() { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  function ensureDay() {
    const t=todayStr();
    if (state.todayDate !== t) {
      if (state.lastDay) { const diff=Math.round((new Date(t+'T00:00:00')-new Date(state.lastDay+'T00:00:00'))/86400000); if (diff>1) state.streak=0; }
      state.todayDate=t; state.todayDone=0; save();
    }
  }
  function markActivity() {
    ensureDay(); const t=todayStr();
    if (state.lastDay !== t) {
      const prev = state.lastDay ? new Date(state.lastDay+'T00:00:00') : null;
      const now = new Date(t+'T00:00:00');
      const diff = prev ? Math.round((now-prev)/86400000) : null;
      state.streak = (diff===1) ? (state.streak+1) : 1;
      state.lastDay = t; save();
    }
  }

  function levelFromXp(xp){ const level=Math.floor(xp/100)+1; return {level, cur: xp%100, max:100, title: levelTitles[Math.min(levelTitles.length-1, level-1)]}; }
  function toast(msg){ ui.toast.textContent=msg; ui.toast.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>ui.toast.classList.remove('show'),2400); }
  function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function currentLessons(){ return LESSONS_BY_TRACK[state.track] || LESSONS_BY_TRACK['js'] || []; }
  function getLesson(id){ return currentLessons().find(l=>l.id===id) || currentLessons()[0]; }
  function currentLesson(){ return getLesson(state.current); }
  function lessonIndex(id){ return currentLessons().findIndex(l=>l.id===id); }
  function currentTrack(){ return TRACKS.find(t=>t.id===state.track) || TRACKS[0]; }

  function renderProfile(){
    ensureDay();
    const info=levelFromXp(state.xp);
    ui.xpText.textContent = info.cur+' / '+info.max;
    ui.xpBar.style.width = info.cur+'%';
    ui.levelNum.textContent = info.level;
    ui.levelTitle.textContent = info.title;
    ui.streakNum.textContent = state.streak;
    ui.streakTop.textContent = state.streak + (state.streak===1?' día':' días');
    ui.doneNum.textContent = Object.keys(state.done).length;
    ui.goalNum.textContent = Math.min(state.todayDone,3) + '/3';
    ui.profileName.textContent = state.name;
    ui.avatar.textContent = (state.name||'E').trim().charAt(0).toUpperCase();
  }

  function renderTracks(){
    let wrap = document.getElementById('trackTabs');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'trackTabs';
      wrap.className = 'track-tabs';
      const sideTitle = document.querySelector('.side-title');
      if (sideTitle) { sideTitle.textContent = 'Rutas de aprendizaje'; sideTitle.insertAdjacentElement('afterend', wrap); }
    }
    wrap.innerHTML = '';
    TRACKS.forEach(t => {
      const b = document.createElement('button');
      b.className = 'track-tab' + (t.id===state.track ? ' active' : '');
      b.innerHTML = `<span class="tt-icon" style="background:${t.color}22;color:${t.color};border-color:${t.color}55">${t.icon}</span><span class="tt-name">${t.name}</span>`;
      b.title = t.desc;
      b.addEventListener('click', () => {
        state.track = t.id;
        const ls = currentLessons();
        state.current = ls[0]?.id || null;
        save(); render();
      });
      wrap.appendChild(b);
    });
  }

  function renderPath(){
    ui.pathList.innerHTML = '';
    const lessons = currentLessons();
    lessons.forEach((l,i) => {
      const item = document.createElement('div');
      const done = !!state.done[l.id];
      const active = l.id === state.current;
      item.className = 'path-item' + (active?' active':'') + (done?' done':'');
      item.innerHTML = `<div class="pi-num">${done?'✓':(i+1)}</div><div><div class="pi-title">${escapeHtml(l.title)}</div><div class="pi-meta">+${l.xp} XP</div></div>`;
      item.addEventListener('click', () => { state.current=l.id; save(); render(); });
      ui.pathList.appendChild(item);
    });
  }

  function renderLesson(){
    const l = currentLesson(); if (!l) return;
    const tr = currentTrack();
    ui.lessonEyebrow.textContent = ((tr?.name||'') + ' · ' + (l.module||'')).toUpperCase();
    ui.lessonTitle.textContent = l.title;
    ui.lessonSub.textContent = l.sub || '';
    ui.lessonContent.innerHTML = l.content + (l.flowchart ? `<div class="flowchart-box"><div class="flowchart-title">Diagrama de flujo</div>${l.flowchart}</div>` : '');
    ui.taskText.innerHTML = l.task;
    ui.lessonXp.textContent = '+'+l.xp+' XP';
    const fileTab = document.querySelector('.file-tab');
    const fileNames = { js:'main.js', ts:'main.ts', py:'main.py', java:'Main.java', csharp:'Program.cs', go:'main.go', php:'index.php', ruby:'main.rb', git:'terminal' };
    if (fileTab) fileTab.innerHTML = `<span class="dot"></span>${fileNames[state.track] || 'main.txt'}`;

    const saved = state.codeByLesson[l.id];
    ui.editor.value = (saved != null ? saved : (l.starter||''));
    syncLineNums();

    ui.hint1.textContent = l.hints?.[0] || 'Lee el enunciado con calma.';
    ui.hint2.textContent = l.hints?.[1] || 'Divide el problema en pasos.';
    ui.solutionCode.textContent = l.solution || '';
    ui.hint2.classList.add('blurred'); ui.solutionCode.classList.add('blurred');
    ui.hint2Box.classList.add('locked'); ui.solutionBox.classList.add('locked');
    ui.showHint2.style.display=''; ui.showSolution.style.display='';

    ui.consoleOut.textContent = l.mode==='terminal' ? 'Escribe el comando y pulsa Ejecutar.' : 'Ejecuta tu código para ver la salida aquí.';
    ui.consoleOut.style.color='';
    ui.testsOut.innerHTML = '<div class="muted tiny">Ejecuta o comprueba para ver los tests.</div>';
    ui.testBadge.textContent = '0/'+(l.tests?.length||0);
    ui.feedback.textContent=''; ui.feedback.className='feedback';
    lastRun = { output:'', code:'', passed:false, results:[] };
    setPtab('learn'); setCtab('console');
  }

  function render(){ renderProfile(); renderTracks(); renderPath(); renderLesson(); }
  function syncLineNums(){ const lines=ui.editor.value.split('\n').length; let out=''; for(let i=1;i<=lines;i++) out+=i+'\n'; ui.lineNums.textContent=out; }

  function runCode(code, lesson){
    // terminal mode: treat the code as the command/output itself
    if (lesson.mode === 'terminal') {
      const cmd = code.split('\n').map(l=>l.trim()).filter(l=>l && !l.startsWith('#') && !l.startsWith('//')).join('\n').trim();
      return { ok:true, output: cmd, error:null };
    }
    // python-lite simulation for basic print cases (simple MVP)
    if (state.track === 'py') {
      return runPythonLite(code);
    }
    // TypeScript: strip simple type annotations then run as JS
    if (state.track === 'ts') {
      const stripped = code
        .replace(/:\s*number\b/g,'')
        .replace(/:\s*string\b/g,'')
        .replace(/:\s*boolean\b/g,'')
        .replace(/:\s*any\b/g,'');
      return runJS(stripped);
    }
    // Simulated languages (Java/C#/Go/PHP/Ruby): extract print output
    if (lesson.mode && lesson.mode.startsWith('sim-')) {
      return runSimulated(code, lesson.mode);
    }
    // JS
    return runJS(code);
  }

  function runJS(code){
    const logs=[]; const fakeConsole={log:(...a)=>logs.push(a.map(formatVal).join(' ')), error:(...a)=>logs.push(a.map(formatVal).join(' ')), warn:(...a)=>logs.push(a.map(formatVal).join(' '))};
    function formatVal(v){ if(typeof v==='string') return v; if(typeof v==='object'){ try{return JSON.stringify(v);}catch{return String(v);} } return String(v); }
    try { const fn=new Function('console','"use strict";\n'+code); fn(fakeConsole); return {ok:true, output:logs.join('\n'), error:null}; }
    catch(e){ return {ok:false, output:logs.join('\n'), error:e.message||String(e)}; }
  }

  function runSimulated(code, mode){
    try {
      const logs=[];
      const lines = code.replace(/\r\n/g,'\n').split('\n');
      // very small variable env for simple cases
      const env = {};
      const evalSimple = (expr) => {
        expr = expr.trim().replace(/;$/,'');
        // PHP concatenation with .
        if (expr.includes(' . ')) {
          return expr.split(' . ').map(p=>String(evalSimple(p.trim()))).join('');
        }
        // Ruby to_s
        let m;
        if (m = expr.match(/^(.+)\.to_s$/)) return String(evalSimple(m[1]));
        if ((expr.startsWith('"') && expr.endsWith('"'))) return expr.slice(1,-1).replace(/\\n/g,'\n').replace(/\\t/g,'\t');
        if ((expr.startsWith("'") && expr.endsWith("'"))) return expr.slice(1,-1).replace(/\\n/g,'\n').replace(/\\t/g,'\t');
        if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
        // PHP variable $name
        if (m = expr.match(/^\$([A-Za-z_][A-Za-z0-9_]*)$/)) { const k=m[1]; if(k in env) return env[k]; throw new Error('Variable no definida: $'+k); }
        if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(expr)) { if(expr in env) return env[expr]; throw new Error('Variable no definida: '+expr); }
        if (m = expr.match(/^(.+)\s*\*\s*(.+)$/)) return Number(evalSimple(m[1])) * Number(evalSimple(m[2]));
        if (m = expr.match(/^(.+)\s*\+\s*(.+)$/)) { const a=evalSimple(m[1]), b=evalSimple(m[2]); return (typeof a==='string'||typeof b==='string')? String(a)+String(b):a+b; }
        if (m = expr.match(/^(.+)\s*-\s*(.+)$/)) return Number(evalSimple(m[1])) - Number(evalSimple(m[2]));
        return expr;
      };
      for (let raw of lines){
        const line = raw.trim();
        if (!line || line.startsWith('//') || line.startsWith('#') || line.startsWith('/*') || line.startsWith('*')) continue;
        let m;
        // Java
        if (m = line.match(/^System\.out\.println\((.+)\)\s*;?$/)) { logs.push(String(evalSimple(m[1]))); continue; }
        // C#
        if (m = line.match(/^Console\.WriteLine\((.+)\)\s*;?$/)) { logs.push(String(evalSimple(m[1]))); continue; }
        // Go
        if (m = line.match(/^fmt\.Println\((.+)\)\s*$/)) { logs.push(String(evalSimple(m[1]))); continue; }
        // PHP
        if (m = line.match(/^echo\s+(.+?)\s*;?$/)) { logs.push(String(evalSimple(m[1]))); continue; }
        // Ruby
        if (m = line.match(/^puts\s+(.+)$/)) { logs.push(String(evalSimple(m[1]))); continue; }
        // variable assignments (simple)
        // Java: final/String/int...
        if (m = line.match(/^(?:final\s+)?(?:String|int|double|float|boolean|var)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // C#
        if (m = line.match(/^(?:const\s+)?(?:string|int|double|float|bool|var)\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // Go const/var/:=
        if (m = line.match(/^const\s+([A-Za-z_][A-Za-z0-9_]*)\s*(?:[A-Za-z_][A-Za-z0-9_]*)?\s*=\s*(.+)$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        if (m = line.match(/^(?:var\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*:=\s*(.+)$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // PHP define("NAME", value); or const NAME = value; or $var =
        if (m = line.match(/^define\(\s*["']([A-Za-z_][A-Za-z0-9_]*)["']\s*,\s*(.+)\)\s*;$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        if (m = line.match(/^const\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        if (m = line.match(/^\$([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // Ruby/Go/fallback var =
        if (m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/)) { env[m[1]] = evalSimple(m[2]); continue; }
        // ignore structural lines
        if (/^(public class|class |static void|func |package |import |using |<\?php|\{|\}|}$)/.test(line)) continue;
      }
      return {ok:true, output: logs.join('\n'), error:null};
    } catch(e){ return {ok:false, output:'', error: e.message||String(e)}; }
  }

  function runPythonLite(code){
    // very small Python-to-JS shim for basic lessons (print, variables, if/else, numbers/strings)
    try {
      const logs=[];
      const lines = code.replace(/\r\n/g,'\n').split('\n');
      const pyExpr = (expr) => {
        let e = expr.trim();
        // string literals are same
        // print
        return e;
      };
      // super-simple interpreter for the lesson subset
      const env = {};
      const evalExpr = (expr) => {
        expr = expr.trim();
        // string
        if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) return expr.slice(1,-1);
        // number
        if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
        // variable
        if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(expr)) { if (!(expr in env)) throw new Error("NameError: nombre '"+expr+"' no definido"); return env[expr]; }
        // str()
        let mm;
        if (mm = expr.match(/^str\((.+)\)$/)) return String(evalExpr(mm[1]));
        // binary ops
        let m;
        if (m = expr.match(/^(.+)\s*\*\s*(.+)$/)) return Number(evalExpr(m[1])) * Number(evalExpr(m[2]));
        if (m = expr.match(/^(.+)\s*\+\s*(.+)$/)) { const a=evalExpr(m[1]), b=evalExpr(m[2]); return (typeof a==='string'||typeof b==='string')? String(a)+String(b) : a+b; }
        if (m = expr.match(/^(.+)\s*-\s*(.+)$/)) return Number(evalExpr(m[1])) - Number(evalExpr(m[2]));
        if (m = expr.match(/^(.+)\s*\/\s*(.+)$/)) return Number(evalExpr(m[1])) / Number(evalExpr(m[2]));
        // comparison
        if (m = expr.match(/^(.+)\s*>=\s*(.+)$/)) return evalExpr(m[1]) >= evalExpr(m[2]);
        if (m = expr.match(/^(.+)\s*<=\s*(.+)$/)) return evalExpr(m[1]) <= evalExpr(m[2]);
        if (m = expr.match(/^(.+)\s*==\s*(.+)$/)) return evalExpr(m[1]) == evalExpr(m[2]);
        if (m = expr.match(/^(.+)\s*>\s*(.+)$/)) return evalExpr(m[1]) > evalExpr(m[2]);
        if (m = expr.match(/^(.+)\s*<\s*(.+)$/)) return evalExpr(m[1]) < evalExpr(m[2]);
        throw new Error("Sintaxis no soportada en este ejercicio: " + expr);
      };
      const pyStr = (v) => { if (v === true) return 'True'; if (v === false) return 'False'; return String(v); };
      for (let i=0;i<lines.length;i++){
        let line = lines[i];
        if (!line.trim() || line.trim().startsWith('#')) continue;
        const indent = line.match(/^\s*/)[0].length;
        const t = line.trim();
        let m;
        if (m = t.match(/^print\((.*)\)$/)) { logs.push(pyStr(evalExpr(m[1]))); continue; }
        if (m = t.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/)) { env[m[1]] = evalExpr(m[2]); continue; }
        if (m = t.match(/^if\s+(.+):$/)) {
          const cond = !!evalExpr(m[1]);
          // collect block
          const takeBlock = (start) => { const block=[]; let j=start; while(j<lines.length){ const L=lines[j]; if(!L.trim()){j++; continue;} const ind=L.match(/^\s*/)[0].length; if(ind<=indent) break; block.push(L); j++; } return {block, next:j}; };
          const {block: ifBlock, next} = takeBlock(i+1);
          let j = next; let elseBlock=[];
          if (j < lines.length && lines[j].trim().match(/^else:$/) && lines[j].match(/^\s*/)[0].length===indent) { const r=takeBlock(j+1); elseBlock=r.block; j=r.next; }
          const runBlock = (block) => { for(const bl of block){ const bt=bl.trim(); let mm; if(mm=bt.match(/^print\((.*)\)$/)){ logs.push(String(evalExpr(mm[1]))); continue; } if(mm=bt.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/)){ env[mm[1]]=evalExpr(mm[2]); continue; } throw new Error('Línea no soportada: '+bt); } };
          runBlock(cond?ifBlock:elseBlock); i = j-1; continue;
        }
        throw new Error('Línea no soportada: ' + t);
      }
      return {ok:true, output: logs.join('\n'), error:null};
    } catch(e){ return {ok:false, output:'', error: e.message||String(e)}; }
  }

  function normalizeOutput(s){ return String(s).replace(/\r\n/g,'\n').trim(); }

  function runTests(){
    const l=currentLesson(); const code=ui.editor.value;
    state.codeByLesson[l.id]=code; save();
    const run=runCode(code,l);
    const output=normalizeOutput(run.output);
    const results=[]; let allPass=true;
    (l.tests||[]).forEach(t=>{
      let pass=false; let detail='';
      if(t.type==='output'){ pass = output === normalizeOutput(t.expected); detail = pass? 'Salida correcta.' : `Esperado: "${t.expected}" · Tu salida: "${output || '(vacía)'}"`; }
      else if(t.type==='code'){ pass = t.pattern.test(code); detail = pass? 'Encontrado en tu código.' : (t.hint||'No encontrado.'); }
      else if(t.type==='contains'){ pass = output.includes(t.expected); detail = pass? 'Contiene lo esperado.' : `Debe contener: "${t.expected}"`; }
      if(!pass) allPass=false;
      results.push({name:t.name, pass, detail, hint:t.hint});
    });
    lastRun = { output: run.output, code, passed: allPass && run.ok, results, error: run.error, ok: run.ok };
    renderRunResult(run, results, allPass);
    return lastRun;
  }

  function renderRunResult(run, results, allPass){
    if(run.error){ ui.consoleOut.textContent=(run.output?run.output+'\n\n':'')+'❌ Error: '+run.error; ui.consoleOut.style.color='#ffb0b6'; }
    else { ui.consoleOut.textContent = run.output || '(sin salida) — muestra algo con print()/console.log()'; ui.consoleOut.style.color = run.output ? '#cfe0f2' : '#93a6bc'; }
    ui.testBadge.textContent = results.filter(r=>r.pass).length + '/' + results.length;
    ui.testsOut.innerHTML='';
    if(run.error){ const d=document.createElement('div'); d.className='test-item fail'; d.innerHTML=`<div class="tname">Error de ejecución</div><div class="small">${escapeHtml(run.error)}</div>`; ui.testsOut.appendChild(d); }
    results.forEach(r=>{ const d=document.createElement('div'); d.className='test-item '+(r.pass?'pass':'fail'); d.innerHTML=`<div class="tname">${r.pass?'✓':'✗'} ${escapeHtml(r.name)}</div><div class="small">${escapeHtml(r.detail)}</div>${(!r.pass&&r.hint?`<div class="small" style="margin-top:4px;opacity:.85">Pista: ${escapeHtml(r.hint)}</div>`:'')}`; ui.testsOut.appendChild(d); });
    if(allPass && run.ok){ ui.feedback.textContent='¡Todo correcto! Puedes continuar.'; ui.feedback.className='feedback good'; }
    else if(run.error){ ui.feedback.textContent='Hay un error. Léelo y corrige.'; ui.feedback.className='feedback bad'; }
    else { const firstFail=results.find(r=>!r.pass); ui.feedback.textContent = firstFail? ('Aún falta: '+firstFail.hint) : 'Revisa tu solución.'; ui.feedback.className='feedback bad'; setCtab('tests'); }
  }

  function checkAndNext(){
    const l=currentLesson(); const res=runTests(); if(!res.passed) return;
    const wasDone=!!state.done[l.id];
    if(!wasDone){ state.done[l.id]=true; state.xp+=l.xp; state.todayDone=(state.todayDone||0)+1; markActivity(); toast('+'+l.xp+' XP · ¡Lección completada!'); }
    else { toast('Lección ya completada. ¡Bien repasada!'); }
    const idx=lessonIndex(l.id); const next=currentLessons()[idx+1];
    if(next){ state.current=next.id; save(); render(); }
    else { save(); renderProfile(); renderPath(); ui.feedback.textContent='🎉 ¡Completaste esta ruta! Elige otra ruta para seguir.'; ui.feedback.className='feedback good'; }
  }

  function setPtab(name){ document.querySelectorAll('.ptab').forEach(b=>b.classList.toggle('active', b.dataset.ptab===name)); const learn=document.getElementById('learnPane'); const hints=document.getElementById('hintsPane'); if(learn) learn.classList.toggle('hidden', name!=='learn'); if(hints) hints.classList.toggle('hidden', name!=='hints'); }
  function setCtab(name){ document.querySelectorAll('.ctab').forEach(b=>b.classList.toggle('active', b.dataset.ctab===name)); $('consolePane').classList.toggle('hidden', name!=='console'); $('testsPane').classList.toggle('hidden', name!=='tests'); }

  function bind(){
    ui.editor.addEventListener('input', ()=>{ syncLineNums(); state.codeByLesson[state.current]=ui.editor.value; save(); });
    ui.editor.addEventListener('keydown', (e)=>{ if(e.key==='Tab'){ e.preventDefault(); const start=ui.editor.selectionStart,end=ui.editor.selectionEnd; ui.editor.value=ui.editor.value.substring(0,start)+'  '+ui.editor.value.substring(end); ui.editor.selectionStart=ui.editor.selectionEnd=start+2; syncLineNums(); } if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){ e.preventDefault(); runTests(); } });
    ui.btnRun.addEventListener('click', runTests);
    ui.btnCheck.addEventListener('click', checkAndNext);
    ui.btnResetCode.addEventListener('click', ()=>{ const l=currentLesson(); ui.editor.value=l.starter||''; syncLineNums(); state.codeByLesson[l.id]=ui.editor.value; save(); toast('Código restaurado.'); });
    ui.btnClearConsole.addEventListener('click', ()=>{ ui.consoleOut.textContent='(consola limpia)'; ui.consoleOut.style.color=''; });
    ui.btnReset.addEventListener('click', ()=>{ if(!confirm('Esto borrará tu progreso local. ¿Continuar?')) return; localStorage.removeItem(STORE_KEY); state=defaultState(); render(); toast('Progreso reiniciado.'); });
    document.querySelectorAll('.ptab').forEach(b=>b.addEventListener('click', ()=>setPtab(b.dataset.ptab)));
    document.querySelectorAll('.ctab').forEach(b=>b.addEventListener('click', ()=>setCtab(b.dataset.ctab)));
    ui.showHint2.addEventListener('click', ()=>{ ui.hint2.classList.remove('blurred'); ui.hint2Box.classList.remove('locked'); ui.showHint2.style.display='none'; });
    ui.showSolution.addEventListener('click', ()=>{ ui.solutionCode.classList.remove('blurred'); ui.solutionBox.classList.remove('locked'); ui.showSolution.style.display='none'; });
  }

  function init(){
    if(!TRACKS.length){ ui.lessonTitle.textContent='Sin rutas'; return; }
    if(!state.track || !LESSONS_BY_TRACK[state.track]) state.track = TRACKS[0].id;
    const lessons=currentLessons();
    if(!state.current || !getLesson(state.current)) state.current = lessons[0]?.id;
    ensureDay(); bind(); render();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

