// 美好蒔光：LINE 登入回來 → 換 token → 建/找 Supabase 使用者 → 給前端一次性登入碼
const SB = 'https://guzsacdlwxbiqnxhxmqg.supabase.co';

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const back = msg => Response.redirect(`${url.origin}/#line_error=${encodeURIComponent(msg)}`, 302);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const ck = (request.headers.get('Cookie') || '').match(/bl_line=([^;]+)/);
  if (!code || !ck) return back('cancel');
  const [st, nonce, h] = ck[1].split('.');
  if (st !== state) return back('state');

  // 1. code → id_token
  const tok = await fetch('https://api.line.me/oauth2/v2.1/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code', code,
      redirect_uri: `${url.origin}/api/line/callback`,
      client_id: env.LINE_CHANNEL_ID || '2013007202', client_secret: env.LINE_CHANNEL_SECRET
    })
  }).then(r => r.json());
  if (!tok.id_token) return back('token');

  // 2. 驗證 id_token
  const v = await fetch('https://api.line.me/oauth2/v2.1/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ id_token: tok.id_token, client_id: env.LINE_CHANNEL_ID || '2013007202', nonce })
  }).then(r => r.json());
  if (!v.sub) return back('verify');

  // 3. 以 LINE 使用者編號做固定的帳號信箱（不寄信），沒有就建立
  const email = `line_${v.sub.toLowerCase()}@line.meihao-shiguang.app`;
  const K = env.SUPABASE_SERVICE_KEY;
  const H = { apikey: K, 'Content-Type': 'application/json' };
  if (!K.startsWith('sb_secret_')) H.Authorization = `Bearer ${K}`; // 舊版 service_role 金鑰才需要
  const meta = { full_name: v.name || 'LINE', avatar_url: v.picture || '', provider: 'line', line_email: v.email || '' };
  await fetch(`${SB}/auth/v1/admin/users`, {
    method: 'POST', headers: H,
    body: JSON.stringify({ email, email_confirm: true, user_metadata: meta })
  }); // 已存在會回錯誤，忽略

  // 4. 產生一次性登入碼
  const link = await fetch(`${SB}/auth/v1/admin/generate_link`, {
    method: 'POST', headers: H,
    body: JSON.stringify({ type: 'magiclink', email, data: meta })
  }).then(r => r.json());
  const th = link.hashed_token || link.properties?.hashed_token;
  if (!th) return back('link');

  const clear = 'bl_line=; Path=/api/line; Max-Age=0; HttpOnly; Secure; SameSite=Lax';
  if (h) {
    // 桌面 App 模式：暫存 10 分鐘，讓 App 回來領取
    await caches.default.put(new Request(`${url.origin}/api/line/h/${h}`),
      new Response(th, { headers: { 'Cache-Control': 'max-age=600' } }));
    const page = `<!DOCTYPE html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>美好蒔光</title>
<body style="margin:0;font-family:-apple-system,'PingFang TC',sans-serif;background:#f6f1e7;color:#1f3a44;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center">
<div style="padding:32px"><img src="/icon-192.png" width="96" height="96" style="border-radius:22px"><h2 style="margin:18px 0 8px">LINE 登入成功！</h2>
<p style="line-height:1.6;color:#4d6670">請關掉這個頁面，<br>回到手機桌面上的「美好蒔光」，<br>會自動完成登入。</p>
<p style="margin-top:28px;font-size:14px"><a href="/#line_token=${encodeURIComponent(th)}" style="color:#1f8f94">或在這個瀏覽器裡繼續使用</a></p></div></body></html>`;
    return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': clear } });
  }
  return new Response(null, {
    status: 302,
    headers: {
      Location: `${url.origin}/#line_token=${encodeURIComponent(th)}`,
      'Set-Cookie': 'bl_line=; Path=/api/line; Max-Age=0; HttpOnly; Secure; SameSite=Lax'
    }
  });
}
