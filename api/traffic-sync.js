import { timingSafeEqual, createHash } from 'node:crypto';
import { get, list, del } from '@vercel/blob';

const digest = value => createHash('sha256').update(value).digest();
const validKey = /^traffic\/\d{10,11}-[0-9a-f-]{36}\.json$/;
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  const token = process.env.KS_TRAFFIC_READ_KEY;
  if (!token || !timingSafeEqual(digest(String(req.headers.authorization || '')), digest('Bearer ' + token))) return res.status(403).end();
  if (req.method === 'POST') {
    const keys = req.body?.ack;
    if (!Array.isArray(keys) || !keys.length || keys.length > 40 || !keys.every(k => typeof k === 'string' && validKey.test(k))) return res.status(400).end();
    await del(keys);
    return res.status(204).end();
  }
  if (req.method !== 'GET') return res.status(405).end();
  const batch = await list({prefix:'traffic/',limit:40});
  const events = await Promise.all(batch.blobs.map(async b => {
    const item = await get(b.pathname, {access:'private',useCache:false});
    if (!item || item.statusCode !== 200) throw new Error('Unable to read event');
    return {key:b.pathname,event:await new Response(item.stream).json()};
  }));
  return res.json({events,more:batch.hasMore});
}
