// 刀戰方案 B 房號(12/3):每一房固定房名「TMD刀戰A/B/C…」,固定的 3 隻肉只找自己那房的房名。
// 發 Key 機器人把「哪一房現在給哪個機器碼」寫進來,客人的刀戰程式定時來問自己在哪一房。
//   GET  /api/knife-room?code=XXXX-XXXX-XXXX-XXXX   -> { room: "B" } 或 { room: null }(不在任何一房 = 房名用 TMD)
//   POST /api/knife-room  標頭 x-knife-key: <KNIFE_ROOM_KEY>,內容 { "rooms": { "A": "機器碼", "B": null, ... } }  -> 整份換掉
// 機器碼不公開列出(GET 只回自己那一房),寫入要密鑰(Netlify 環境變數 KNIFE_ROOM_KEY,機器人那邊放同一串)。
import { getStore } from '@netlify/blobs';

export const config = { path: '/api/knife-room' };

const ROOM = /^[A-Z]$/;
const CODE = /^[0-9A-F]{4}(-[0-9A-F]{4}){3}$/;

export default async (req) => {
  const store = getStore('knife');
  const noCache = { 'Cache-Control': 'no-store' };

  if (req.method === 'GET') {
    const code = (new URL(req.url).searchParams.get('code') || '').trim().toUpperCase();
    if (!CODE.test(code)) return Response.json({ error: 'code 格式不對' }, { status: 400, headers: noCache });
    const rooms = (await store.get('rooms', { type: 'json' })) || {};
    const room = Object.keys(rooms).find((k) => rooms[k] === code) || null;
    return Response.json({ room }, { headers: noCache });
  }

  if (req.method === 'POST') {
    const key = process.env.KNIFE_ROOM_KEY;
    if (!key || req.headers.get('x-knife-key') !== key) return Response.json({ error: '沒有權限' }, { status: 401, headers: noCache });
    let body;
    try { body = await req.json(); } catch { return Response.json({ error: '內容不是 JSON' }, { status: 400, headers: noCache }); }
    const rooms = {};
    for (const [k, v] of Object.entries(body?.rooms || {})) {
      if (!ROOM.test(k)) continue;
      const c = typeof v === 'string' ? v.trim().toUpperCase() : null;
      rooms[k] = c && CODE.test(c) ? c : null;
    }
    await store.setJSON('rooms', rooms);
    return Response.json({ ok: true, rooms: Object.keys(rooms).length }, { headers: noCache });
  }

  return Response.json({ error: '只接受 GET / POST' }, { status: 405, headers: noCache });
};
