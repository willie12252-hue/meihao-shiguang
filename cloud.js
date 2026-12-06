// 美好蒔光：雲端登入與同步（Supabase，共用 magic-coloring-park，表 bl_*）
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SB_URL = 'https://guzsacdlwxbiqnxhxmqg.supabase.co';
const SB_KEY = 'sb_publishable_s8QxEQmy57oV9YvzNRfPPA_9ooJmdSA';
const sb = createClient(SB_URL, SB_KEY, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'bl-auth' } });
const BUCKET = 'bl-photos';
const { save, render, L, toast, esc } = window.BL;
const st = new Proxy({}, { get: (_, k) => window.BL.st[k], set: (_, k, v) => { window.BL.st[k] = v; return true; } });
const SYNC_KEY = 'bucketlist.sync';

const W = {
  zh: { title: '登入同步', sub: '登入後，清單會存到雲端，換手機也不會不見。', google: '用 Google 登入', line: '用 LINE 登入', lineSoon: 'LINE 登入準備中，先用 Google 登入', out: '登出', who: '已登入：{n}', synced: '已同步到雲端', syncing: '同步中…', fail: '同步失敗，稍後會再試', welcome: '登入成功，資料已同步', bye: '已登出，資料仍保留在這支手機', close: '關閉', preview: '登入要在正式網址使用', me: '帳號' },
  en: { title: 'Sign in to sync', sub: 'Your list is saved to the cloud, so it stays with you on any phone.', google: 'Continue with Google', line: 'Continue with LINE', lineSoon: 'LINE sign-in is coming soon — please use Google', out: 'Sign out', who: 'Signed in: {n}', synced: 'Synced', syncing: 'Syncing…', fail: 'Sync failed, will retry', welcome: 'Signed in and synced', bye: 'Signed out — data stays on this phone', close: 'Close', preview: 'Sign-in works on the live site', me: 'Account' },
  ja: { title: 'ログインして同期', sub: 'リストをクラウドに保存。機種変更しても消えません。', google: 'Google でログイン', line: 'LINE でログイン', lineSoon: 'LINE ログインは準備中です。Google をご利用ください', out: 'ログアウト', who: 'ログイン中：{n}', synced: '同期しました', syncing: '同期中…', fail: '同期に失敗しました', welcome: 'ログインして同期しました', bye: 'ログアウトしました（データは端末に残ります）', close: '閉じる', preview: 'ログインは公開サイトで利用できます', me: 'アカウント' },
  ko: { title: '로그인하고 동기화', sub: '리스트가 클라우드에 저장되어 휴대폰을 바꿔도 남아 있어요.', google: 'Google로 로그인', line: 'LINE으로 로그인', lineSoon: 'LINE 로그인은 준비 중이에요. Google을 이용해 주세요', out: '로그아웃', who: '로그인됨: {n}', synced: '동기화됨', syncing: '동기화 중…', fail: '동기화 실패, 다시 시도할게요', welcome: '로그인 및 동기화 완료', bye: '로그아웃했어요 (데이터는 이 기기에 남아요)', close: '닫기', preview: '로그인은 정식 사이트에서 가능해요', me: '계정' }
};
const w = () => W[st.lang] || W.zh;
const fm = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? '');
let LINE_READY = false;
fetch('/api/line/ready').then(r => r.json()).then(j => { LINE_READY = !!j.ok; }).catch(() => {});

let user = null, pushing = false, again = false, timer = null;
let sync = { known: {}, prof: '' }; // known: id -> hash 已上傳的版本
try { const s = JSON.parse(localStorage.getItem(SYNC_KEY)); if (s) sync = Object.assign(sync, s); } catch (e) {}
const keepSync = () => { try { localStorage.setItem(SYNC_KEY, JSON.stringify(sync)); } catch (e) {} };
const hash = o => { const s = JSON.stringify(o); let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h); };
const SLOTS = ['img', 'img2', 'img3'];
const sig = d => d.length + ':' + d.slice(-40);
const clean = i => { const o = { ...i }; SLOTS.forEach(s => delete o[s]); if (o.draft) { o.draft = { ...o.draft }; delete o.draft.photos; } return o; };

// ---- 登入面板 ----
const css = document.createElement('style');
css.textContent = `
#dlgLogin .sheet{text-align:center}
#dlgLogin h3{font-size:22px;margin:4px 0 6px}
#dlgLogin .hint{margin:0 0 18px}
.lgbtn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:52px;border-radius:16px;font-size:17px;font-weight:700;margin-top:10px;border:1px solid var(--line);background:#fff;color:#1f3a44}
.lgbtn.line{background:#06C755;color:#fff;border:0}
.lgbtn svg{width:22px;height:22px;flex:none}
.lgbtn.out{background:transparent}
#lgWho{font-size:15px;color:var(--soft);margin:0 0 6px}
#loginBtn.on{background:var(--card);color:var(--ink);border:1px solid var(--line)}
`;
document.head.appendChild(css);
const dlg = document.createElement('div');
dlg.className = 'dlg'; dlg.id = 'dlgLogin'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
dlg.innerHTML = `<div class="sheet"><div id="lgBody"></div><div class="btns" style="justify-content:center"><button class="btn ghost" data-close id="lgClose"></button></div></div>`;
document.body.appendChild(dlg);
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.classList.remove('on'); });

const G_ICON = '<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const L_ICON = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2.5C6.2 2.5 1.5 6.3 1.5 11c0 4.2 3.7 7.7 8.8 8.4.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s6-3.5 8.2-6c1.5-1.7 2.3-3.4 2.3-5.3C22.5 6.3 17.8 2.5 12 2.5z"/></svg>';

function paint() {
  const t = w(), b = document.querySelector('#loginBtn');
  if (b) { b.textContent = user ? t.me : (L().login || t.title); b.classList.toggle('on', !!user); }
  document.querySelector('#lgClose').textContent = t.close;
  const name = user ? (user.user_metadata?.full_name || user.user_metadata?.name || user.email || '') : '';
  document.querySelector('#lgBody').innerHTML = user
    ? `<h3>${esc(t.me)}</h3><p id="lgWho">${esc(fm(t.who, { n: name }))}</p><p class="hint">${esc(t.synced)}</p><button class="lgbtn out" id="lgOut">${esc(t.out)}</button>`
    : `<h3>${esc(t.title)}</h3><p class="hint">${esc(t.sub)}</p><div id="lgGis" style="display:flex;justify-content:center;min-height:44px;margin-top:10px"><button class="lgbtn" id="lgG" style="margin:0">${G_ICON}${esc(t.google)}</button></div><button class="lgbtn line" id="lgL">${L_ICON}${esc(t.line)}</button>`;
  const g = document.querySelector('#lgG'), l = document.querySelector('#lgL'), o = document.querySelector('#lgOut');
  if (g) g.onclick = google;
  const gb = document.querySelector('#lgGis'); if (gb && dlg.classList.contains('on')) mountGoogle(gb);
  if (l) l.onclick = line;
  if (o) o.onclick = logout;
}
const inPreview = () => location.protocol !== 'https:' || /claude\.ai|claudeusercontent/.test(location.host);

// Google 官方登入按鈕（畫面顯示 meihao-shiguang.pages.dev，不是 supabase 網址）
const G_CLIENT = '743348212365-kinqm6i5ktgmlic05klci2d86hpicbqt.apps.googleusercontent.com';
let gReady = null, gNonce = '';
function loadGis() {
  if (gReady) return gReady;
  gReady = new Promise((ok, bad) => { const sc = document.createElement('script'); sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.onload = ok; sc.onerror = bad; document.head.appendChild(sc); });
  return gReady;
}
async function sha256hex(t) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
async function mountGoogle(box) {
  if (inPreview()) return;
  try {
    await loadGis();
    gNonce = crypto.randomUUID() + crypto.randomUUID();
    const hashed = await sha256hex(gNonce);
    google.accounts.id.initialize({
      client_id: G_CLIENT, nonce: hashed, ux_mode: 'popup', auto_select: false, use_fedcm_for_button: true,
      callback: async r => {
        const { error } = await sb.auth.signInWithIdToken({ provider: 'google', token: r.credential, nonce: gNonce });
        if (error) toast(error.message); else dlg.classList.remove('on');
      }
    });
    box.innerHTML = '';
    const w = Math.min(box.clientWidth || 320, 400);
    google.accounts.id.renderButton(box, { type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', width: w, locale: { zh: 'zh-TW', en: 'en', ja: 'ja', ko: 'ko' }[st.lang] || 'zh-TW' });
    box.dataset.gis = '1';
  } catch (e) { console.warn('[bl] gis', e); }
}
async function google() {
  if (inPreview()) return toast(w().preview);
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
  if (error) toast(error.message);
}
function line() {
  if (inPreview()) return toast(w().preview);
  if (!LINE_READY) return toast(w().lineSoon);
  const u = '/api/line/login?lang=' + encodeURIComponent(st.lang);
  if (!(navigator.standalone || matchMedia('(display-mode: standalone)').matches)) { location.href = u; return; }
  // 手機桌面 App：iPhone 會把 LINE 登入開到瀏覽器，登入完由 App 自己來領結果
  const h = crypto.randomUUID() + '-' + crypto.randomUUID();
  try { localStorage.setItem('bl-line-h', JSON.stringify({ h, t: Date.now() })); } catch (e) {}
  window.open(u + '&h=' + h, '_blank');
  dlg.classList.remove('on');
  waitLine();
}
let lineTimer = null;
async function claimLine() {
  let o = null; try { o = JSON.parse(localStorage.getItem('bl-line-h')); } catch (e) {}
  if (!o || Date.now() - o.t > 600000) { localStorage.removeItem('bl-line-h'); clearInterval(lineTimer); return; }
  try {
    const r = await fetch('/api/line/claim?h=' + encodeURIComponent(o.h), { cache: 'no-store' });
    if (r.status !== 200) return;
    const { token } = await r.json(); if (!token) return;
    localStorage.removeItem('bl-line-h'); clearInterval(lineTimer);
    const { error } = await sb.auth.verifyOtp({ token_hash: token, type: 'magiclink' });
    if (error) toast(error.message);
  } catch (e) {}
}
function waitLine() { clearInterval(lineTimer); lineTimer = setInterval(claimLine, 2000); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && localStorage.getItem('bl-line-h')) { claimLine(); waitLine(); } });
async function logout() {
  await sb.auth.signOut();
  user = null; sync = { known: {}, prof: '' }; keepSync();
  dlg.classList.remove('on'); paint(); toast(w().bye);
}

document.querySelector('#loginBtn').onclick = () => { dlg.classList.add('on'); paint(); };

// ---- 照片 ----
// 每個願望最多 3 張：img / img2 / img3，對應 imgPath / img2Path / img3Path
async function upPhotos(i) {
  for (const [k, s] of SLOTS.entries()) {
    const v = i[s], P = s + 'Path';
    if (!v) { if (i[P]) { delete i[P]; delete i[s + 'Sig']; } continue; }
    if (!v.startsWith('data:') || i[s + 'Sig'] === sig(v)) continue;
    const blob = await (await fetch(v)).blob();
    const path = `${user.id}/${i.id}${k ? '_' + (k + 1) : ''}.jpg`;
    const { error } = await sb.storage.from(BUCKET).upload(path, blob, { upsert: true, contentType: 'image/jpeg' });
    if (error) throw error;
    i[P] = path; i[s + 'Sig'] = sig(v); i[s + 'At'] = Date.now();
  }
}
async function downPhotos(list) {
  const need = [];
  for (const i of list) for (const s of SLOTS) if (i[s + 'Path'] && (!i[s] || !i[s].startsWith('data:'))) need.push([i, s]);
  if (!need.length) return;
  const { data } = await sb.storage.from(BUCKET).createSignedUrls(need.map(([i, s]) => i[s + 'Path']), 60 * 60 * 24 * 7);
  (data || []).forEach((d, k) => { if (d.signedUrl) need[k][0][need[k][1]] = d.signedUrl; });
}

// ---- 上傳（本機 → 雲端）----
async function push() {
  if (!user || st.sample) return;
  if (pushing) { again = true; return; }
  pushing = true;
  try {
    const now = new Date().toISOString(), rows = [], ids = new Set();
    for (const i of st.items) {
      ids.add(i.id);
      await upPhotos(i);
      const d = clean(i), h = hash(d);
      if (sync.known[i.id] !== h) rows.push({ id: i.id, user_id: user.id, data: d, deleted: false, updated_at: now, _h: h });
    }
    for (const id of Object.keys(sync.known)) if (!ids.has(id)) rows.push({ id, user_id: user.id, data: {}, deleted: true, updated_at: now, _h: null });
    if (rows.length) {
      const { error } = await sb.from('bl_items').upsert(rows.map(({ _h, ...r }) => r), { onConflict: 'user_id,id' });
      if (error) throw error;
      rows.forEach(r => { if (r.deleted) delete sync.known[r.id]; else sync.known[r.id] = r._h; });
    }
    const prof = { id: user.id, nick: st.nick || null, bday: st.bday || null, life: st.life || null, lang: st.lang, badges: st.badges || [], avatar: st.avatar || null, updated_at: now };
    const ph = hash({ ...prof, updated_at: 0 });
    if (ph !== sync.prof) {
      const { error } = await sb.from('bl_profiles').upsert(prof);
      if (error) throw error;
      sync.prof = ph;
    }
    keepSync(); _save();
  } catch (e) { console.warn('[bl] push', e); toast(w().fail); }
  pushing = false;
  if (again) { again = false; push(); }
}
const later = () => { clearTimeout(timer); timer = setTimeout(push, 1200); };

// ---- 下載＋合併（雲端 → 本機）----
async function pull(first) {
  const [{ data: rows, error }, { data: prof }] = await Promise.all([
    sb.from('bl_items').select('id,data,deleted,updated_at').eq('user_id', user.id),
    sb.from('bl_profiles').select('*').eq('id', user.id).maybeSingle()
  ]);
  if (error) throw error;
  const live = (rows || []).filter(r => !r.deleted);
  if (st.sample && live.length) { st.items = []; st.sample = false; }
  if (st.sample && !live.length && first) { /* 雲端是空的、本機還是範例：保留範例，不上傳 */ }
  const map = new Map(st.items.map(i => [i.id, i]));
  for (const r of rows || []) {
    const loc = map.get(r.id);
    if (r.deleted) { if (loc && sync.known[r.id] !== undefined) map.delete(r.id); delete sync.known[r.id]; continue; }
    const h = hash(r.data);
    if (!loc || sync.known[r.id] === hash(clean(loc))) { // 本機沒改過 → 用雲端
      const o = { ...r.data };
      if (loc) SLOTS.forEach(s => { if (loc[s] && loc[s + 'Path'] === r.data[s + 'Path']) o[s] = loc[s]; });
      if (loc && loc.draft && o.draft && loc.draft.photos) o.draft.photos = loc.draft.photos;
      map.set(r.id, o);
    }
    sync.known[r.id] = h;
  }
  st.items = [...map.values()];
  if (prof) {
    if (!st.nick && prof.nick) st.nick = prof.nick;
    if (!st.bday && prof.bday) st.bday = prof.bday;
    if (!st.life && prof.life) st.life = prof.life;
    st.badges = [...new Set([...(st.badges || []), ...(prof.badges || [])])];
    if (!st.avatar && prof.avatar) st.avatar = prof.avatar;
  }
  await downPhotos(st.items);
  keepSync(); _save();
  try { refreshMe(); window.BLAvatar && BLAvatar.paint(); } catch (e) {}
  render();
}
function refreshMe() {
  const q = s => document.querySelector(s);
  if (q('#nick')) q('#nick').value = st.nick || '';
  if (q('#bday')) q('#bday').value = st.bday || '';
  if (q('#life')) q('#life').value = st.life || 0;
}

// ---- 掛到原本的 save() ----
const _save = save;
let lastH = '';
const watch = () => {
  if (!user) return;
  const h = hash({ a: st.avatar, i: st.items.map(clean), n: st.nick, b: st.bday, l: st.life, g: st.lang, x: st.badges, s: st.sample });
  if (h !== lastH) { lastH = h; later(); }
};
setInterval(watch, 2000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') push(); else if (user) pull(false).catch(() => {}); });

// ---- LINE 回來的一次性登入碼 ----
async function lineReturn() {
  const p = new URLSearchParams(location.hash.slice(1));
  const th = p.get('line_token');
  if (p.get('line_error')) { history.replaceState(null, '', location.pathname); if (p.get('line_error') !== 'cancel') toast(w().fail); return; }
  if (!th) return;
  history.replaceState(null, '', location.pathname);
  const { error } = await sb.auth.verifyOtp({ token_hash: th, type: 'magiclink' });
  if (error) toast(error.message);
}

// ---- 啟動 ----
sb.auth.onAuthStateChange(async (ev, session) => {
  const was = user;
  user = session?.user || null;
  paint();
  if (user && (!was || was.id !== user.id)) {
    const loud = ev === 'SIGNED_IN' && !sessionStorage.getItem('bl-greeted');
    // 怪獸統計中心：帳號剛建立（2 分鐘內）＝新註冊
    try { if (ev === 'SIGNED_IN' && Date.now() - new Date(user.created_at).getTime() < 120000 && !localStorage.getItem('bl-signup-' + user.id)) { localStorage.setItem('bl-signup-' + user.id, '1'); window.MonsterStats?.signup(); } } catch (e) {}
    try { if (loud) toast(w().syncing); await pull(true); await push(); if (loud) { toast(w().welcome); sessionStorage.setItem('bl-greeted', '1'); } }
    catch (e) { console.warn('[bl] pull', e); toast(w().fail); }
  }
});
await lineReturn();
if (localStorage.getItem('bl-line-h')) { claimLine(); waitLine(); }
paint();
