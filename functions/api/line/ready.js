export const onRequestGet = ({ env }) =>
  Response.json({ ok: !!(env.LINE_CHANNEL_ID && env.LINE_CHANNEL_SECRET && env.SUPABASE_SERVICE_KEY) });
