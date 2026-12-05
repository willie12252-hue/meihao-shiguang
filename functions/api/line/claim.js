// 美好蒔光：手機桌面 App 領取 LINE 登入結果（一次性，10 分鐘內有效）
export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const h = url.searchParams.get('h') || '';
  if (!/^[a-zA-Z0-9-]{20,80}$/.test(h)) return new Response('bad', { status: 400 });
  const key = new Request(`${url.origin}/api/line/h/${h}`);
  const hit = await caches.default.match(key);
  if (!hit) return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  const token = await hit.text();
  await caches.default.delete(key);
  return Response.json({ token }, { headers: { 'Cache-Control': 'no-store' } });
}
