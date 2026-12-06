import { record, pages } from '../lib/log.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control','private, no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!['https://kitsyapp.com','https://kitsolid.kitsyapp.com','https://www.kitsyapp.com','https://kitsolid.vercel.app'].includes(req.headers.origin)) return res.status(403).end();
  const path = req.body;
  if (typeof path !== 'string' || !pages.has(path)) return res.status(400).end();
  try { await record(req, 'visit', path === '/index.html' ? '/' : path); }
  catch { console.error('visit storage unavailable'); return res.status(503).end(); }
  return res.status(204).end();
}
