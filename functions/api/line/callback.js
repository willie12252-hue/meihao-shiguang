// 美好蒔光：LINE 登入回來 → 換 token → 建/找 Supabase 使用者 → 給前端一次性登入碼
const SB = 'https://guzsacdlwxbiqnxhxmqg.supabase.co';

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const back = msg => Response.redirect(`${url.origin}/#line_error=${encodeURIComponent(msg)}`, 302);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const ck = (request.headers.get('Cookie') || '').match(/bl_line=([^;]+)/);
  if (!code || !ck) return back('cancel');
  const [st, nonce] = ck[1].split('.');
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

  return new Response(null, {
    status: 302,
    headers: {
      Location: `${url.origin}/#line_token=${encodeURIComponent(th)}`,
      'Set-Cookie': 'bl_line=; Path=/api/line; Max-Age=0; HttpOnly; Secure; SameSite=Lax'
    }
  });
}
