(() => {
  const cfg = window.OXYLAB_SUPABASE || {};
  const state = { mode: 'local', token: localStorage.getItem('oxylab_token') || null, user: null };

  const isLocalHost = () => {
    const h = location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h.startsWith('192.168.') || h.startsWith('10.') || h.endsWith('.local');
  };

  async function tryPHP() {
    try {
      const r = await fetch('./api/health.php', { cache: 'no-store' });
      if (!r.ok) return false;
      const j = await r.json();
      return !!j.ok;
    } catch { return false; }
  }

  async function api(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    if (state.token) headers.Authorization = 'Bearer ' + state.token;
    const r = await fetch(path, { ...opts, headers });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.ok === false) throw new Error(j.error || 'Error de servidor');
    return j;
  }

  function sbHeaders(token) {
    return { 'apikey': cfg.anonKey, 'Authorization': 'Bearer ' + (token || state.token || cfg.anonKey), 'Content-Type': 'application/json' };
  }
  async function sb(path, opts={}) {
    const r = await fetch(cfg.url + path, { ...opts, headers: { ...sbHeaders(opts.token), ...(opts.headers||{}) } });
    const j = await r.json().catch(()=> ({}));
    if (!r.ok) {
      const msg = j.error_description || j.msg || j.message || j.error || (typeof j === 'string' ? j : '') || Error Supabase ();
      throw new Error(msg);
    }
    return j;
  }

  async function init() {
    if (isLocalHost() && await tryPHP()) { state.mode = 'php'; return state.mode; }
    if (cfg.enabled && cfg.url && cfg.anonKey && !cfg.url.includes('TU-PROYECTO')) { state.mode = 'supabase'; return state.mode; }
    if (await tryPHP()) { state.mode = 'php'; return state.mode; }
    state.mode = 'local';
    return state.mode;
  }

  async function registerStudent(payload) {
    if (state.mode === 'php') {
      const j = await api('./api/auth.php?action=register_student', { method:'POST', body: JSON.stringify(payload) });
      state.token = j.token; localStorage.setItem('oxylab_token', j.token); state.user = j.user; return j.user;
    }
    if (state.mode === 'supabase') {
      const email = payload.email.toLowerCase().trim();
      const password = payload.password || ('Oxylab!' + email);
      let auth;
      try {
        auth = await sb('/auth/v1/signup', { method:'POST', body: JSON.stringify({email, password, data:{full_name: payload.last_name1+' '+payload.last_name2+' '+payload.first_name, grade_group: payload.grade_group, role:'student', last_name1:payload.last_name1,last_name2:payload.last_name2,first_name:payload.first_name, username:payload.username}}) });
        if (!auth.access_token) {
          // email confirmation may be enabled; try sign in anyway
          auth = await sb('/auth/v1/token?grant_type=password', { method:'POST', body: JSON.stringify({email, password}) });
        }
      } catch (e) {
        // maybe already exists -> try login
        try {
          auth = await sb('/auth/v1/token?grant_type=password', { method:'POST', body: JSON.stringify({email, password}) });
        } catch(e2) {
          throw new Error(e2.message || e.message || 'No se pudo registrar en Supabase');
        }
      }
      state.token = auth.access_token; localStorage.setItem('oxylab_token', state.token);
      const userId = auth.user?.id;
      const profile = {id:userId, role:'student', last_name1:payload.last_name1,last_name2:payload.last_name2,first_name:payload.first_name, full_name: payload.last_name1+' '+payload.last_name2+' '+payload.first_name, grade_group:payload.grade_group, email, username: payload.username||'', last_seen:new Date().toISOString()};
      try {
        await sb('/rest/v1/profiles', { method:'POST', headers:{'Prefer':'resolution=merge-duplicates'}, body: JSON.stringify(profile) });
      } catch(e) {
        // retry without username if column missing
        const p2 = {...profile}; delete p2.username;
        try { await sb('/rest/v1/profiles', { method:'POST', headers:{'Prefer':'resolution=merge-duplicates'}, body: JSON.stringify(p2) }); } catch(e2) { console.warn('profile upsert', e2.message); }
      }
      state.user = { id:userId, ...profile };
      return state.user;
    }
    return null;
  }

  async function loginStudent({ username, password }) {
    if (state.mode === 'php') {
      const j = await api('./api/auth.php?action=login_student', { method:'POST', body: JSON.stringify({username, password}) });
      state.token = j.token; localStorage.setItem('oxylab_token', j.token); state.user = j.user; return j.user;
    }
    if (state.mode === 'supabase') {
      // resolve username -> email via RPC (if exists) else assume username is email
      let email = username;
      if (!username.includes('@')) {
        try {
          const rows = await sb('/rest/v1/rpc/get_email_by_username', { method:'POST', body: JSON.stringify({uname: username}) });
          if (typeof rows === 'string' && rows) email = rows;
          else if (Array.isArray(rows) && rows[0]?.email) email = rows[0].email;
          else if (rows?.email) email = rows.email;
          else throw new Error('Usuario no encontrado.');
        } catch(e) {
          // fallback: try profiles query (may be blocked by RLS)
          try {
            const prof = await sb('/rest/v1/profiles?username=eq.' + encodeURIComponent(username) + '&select=email');
            if (prof && prof[0]?.email) email = prof[0].email; else throw new Error('Usuario no encontrado.');
          } catch(e2) { throw new Error('Usuario no encontrado.'); }
        }
      }
      const auth = await sb('/auth/v1/token?grant_type=password', { method:'POST', body: JSON.stringify({email, password}) });
      state.token = auth.access_token; localStorage.setItem('oxylab_token', state.token);
      const prof = await sb('/rest/v1/profiles?id=eq.'+auth.user.id+'&select=*');
      const p = prof[0] || { role:'student', email };
      state.user = p; return p;
    }
    return null;
  }

  async function loginAdmin(username, password) {
    if (state.mode === 'php') {
      const j = await api('./api/auth.php?action=login_admin', { method:'POST', body: JSON.stringify({username,password}) });
      state.token = j.token; localStorage.setItem('oxylab_token', j.token); state.user = j.user; return j.user;
    }
    if (state.mode === 'supabase') {
      const email = username.includes('@') ? username : 'admin@oxylab.local';
      const auth = await sb('/auth/v1/token?grant_type=password', { method:'POST', body: JSON.stringify({email, password}) });
      state.token = auth.access_token; localStorage.setItem('oxylab_token', state.token);
      const prof = await sb('/rest/v1/profiles?id=eq.'+auth.user.id+'&select=*');
      const p = prof[0] || { role:'admin', full_name:'Administrador', email };
      if (p.role !== 'admin') throw new Error('No es cuenta de administrador.');
      state.user = p; return p;
    }
    return null;
  }

  async function loadProgress() {
    if (state.mode === 'php') { const j = await api('./api/progress.php', { method:'GET' }); return j.progress; }
    if (state.mode === 'supabase') {
      const rows = await sb('/rest/v1/progress?user_id=eq.'+state.user.id+'&select=*');
      const p = rows[0]; if(!p) return null;
      return { xp:p.xp, streak:p.streak, dailyXp:p.daily_xp, dailyDate:p.daily_date, goal:p.goal, track:p.track, lessonIndex:p.lesson_index, completed:p.completed||{}, activity:p.activity||{} };
    }
    return null;
  }
  async function saveProgress(progress) {
    if (state.mode === 'php') { await api('./api/progress.php', { method:'POST', body: JSON.stringify(progress) }); return true; }
    if (state.mode === 'supabase') {
      const body = { user_id: state.user.id, xp:progress.xp, streak:progress.streak, daily_xp:progress.dailyXp, daily_date:progress.dailyDate||null, goal:progress.goal, track:progress.track, lesson_index:progress.lessonIndex, completed:progress.completed||{}, activity:progress.activity||{}, updated_at:new Date().toISOString() };
      await sb('/rest/v1/progress', { method:'POST', headers:{'Prefer':'resolution=merge-duplicates'}, body: JSON.stringify(body) }); return true;
    }
    return false;
  }

  async function listStudents() {
    if (state.mode === 'php') { const j = await api('./api/admin.php?action=students', { method:'GET' }); return j.students || []; }
    if (state.mode === 'supabase') {
      const prof = await sb('/rest/v1/profiles?role=eq.student&select=*');
      const prog = await sb('/rest/v1/progress?select=*');
      const map = {}; prog.forEach(p=>map[p.user_id]=p);
      return prof.map(p=>{ const pr=map[p.id]||{}; const completed=pr.completed||{}; return { ...p, nameFull:p.full_name, gradeGroup:p.grade_group, xp:pr.xp||0, streak:pr.streak||0, completedCount:Object.keys(completed).length, lastSeen:p.last_seen, completed, activity:pr.activity||{} }; });
    }
    return [];
  }
  async function resetStudent(email) {
    if (state.mode === 'php') { await api('./api/admin.php?action=reset', { method:'POST', body: JSON.stringify({email}) }); return; }
    if (state.mode === 'supabase') { const prof = await sb('/rest/v1/profiles?email=eq.'+encodeURIComponent(email)+'&select=id'); const id=prof[0]?.id; if(!id) return; await sb('/rest/v1/progress?user_id=eq.'+id, { method:'PATCH', body: JSON.stringify({xp:0,streak:0,daily_xp:0,daily_date:null,completed:{},activity:{}}) }); }
  }
  async function deleteStudent(email) {
    if (state.mode === 'php') { await api('./api/admin.php?action=delete', { method:'POST', body: JSON.stringify({email}) }); return; }
    if (state.mode === 'supabase') { await sb('/rest/v1/profiles?email=eq.'+encodeURIComponent(email), { method:'DELETE' }); }
  }
  async function resetAll() {
    if (state.mode === 'php') { await api('./api/admin.php?action=reset_all', { method:'POST', body: '{}' }); return; }
    if (state.mode === 'supabase') { await sb('/rest/v1/progress?user_id=not.is.null', { method:'PATCH', body: JSON.stringify({xp:0,streak:0,daily_xp:0,daily_date:null,completed:{},activity:{}}) }); }
  }

  window.OxyBackend = { state, init, registerStudent, loginStudent, loginAdmin, loadProgress, saveProgress, listStudents, resetStudent, deleteStudent, resetAll };
})();
