// 美好蒔光：LINE 登入第一步 → 轉到 LINE 授權頁
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const nonce = crypto.randomUUID();
  const lang = url.searchParams.get('lang') || 'zh';
  // 從手機桌面 App 開啟時帶 h：登入完把結果交回 App（App 會來領）
  const h = /^[a-zA-Z0-9-]{20,80}$/.test(url.searchParams.get('h') || '') ? url.searchParams.get('h') : '';
  const auth = new URL('https://access.line.me/oauth2/v2.1/authorize');
  auth.search = new URLSearchParams({
    response_type: 'code',
    client_id: env.LINE_CHANNEL_ID || '2013007202',
    redirect_uri: `${url.origin}/api/line/callback`,
    state, nonce,
    scope: 'profile openid',
    ui_locales: { zh: 'zh-TW', en: 'en', ja: 'ja', ko: 'ko' }[lang] || 'zh-TW'
  });
  return new Response(null, {
    status: 302,
    headers: {
      Location: auth.toString(),
      'Set-Cookie': `bl_line=${state}.${nonce}.${h}; Path=/api/line; Max-Age=600; HttpOnly; Secure; SameSite=Lax`
    }
  });
}
