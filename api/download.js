import { record } from '../lib/log.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control','private, no-store');
  if (!['GET','HEAD'].includes(req.method)) return res.status(405).end();
  const asset = req.query.asset;
  if (!['KitSolid_V7_Setup.zip','KitSolid_V7_Setup.exe'].includes(asset)) return res.status(404).end();
  if (req.method === 'GET' && !/prefetch/i.test(String(req.headers.purpose || req.headers['sec-purpose'] || ''))) {
    try { await record(req, 'download', asset); }
    catch { console.error('download storage unavailable'); }
  }
  res.setHeader('Location','https://github.com/letancuong1/kitsolid/releases/latest/download/' + asset);
  return res.status(302).end();
}
