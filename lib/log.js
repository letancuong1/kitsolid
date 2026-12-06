import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { isIP } from 'node:net';

export const pages = new Set(['/', '/index.html', '/huong-dan.html', '/kiem-tra-file.html', '/ariadne/Press_cutter_Ariadnev3_2V4__.html']);

export async function record(req, kind, target) {
  const addr = String(req.headers['x-vercel-forwarded-for'] || '').split(',')[0].trim();
  let city = String(req.headers['x-vercel-ip-city'] || '');
  try { city = decodeURIComponent(city); } catch { city = ''; }
  const id = randomUUID();
  const at = Math.floor(Date.now() / 1000);
  const event = { id, at, kind, target, ip: isIP(addr) ? addr : '',
    city: city.slice(0, 100), country: String(req.headers['x-vercel-ip-country'] || '').slice(0, 2),
    region: String(req.headers['x-vercel-ip-country-region'] || '').slice(0, 20) };
  await put(`traffic/${at}-${id}.json`, JSON.stringify(event), { access: 'private', contentType: 'application/json',
    abortSignal: AbortSignal.timeout(4000) });
}
