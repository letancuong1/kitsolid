import { record } from '../lib/log.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control','private, no-store');
  if (!['GET','HEAD'].includes(req.method)) return res.status(405).end();
  const asset = req.query.asset;
  const channels = {
    'KitSolid_V9_Setup.zip': 'download/v9-desktop-9.0.25-addin-9.0.48',
    'KitSolid_V9_SOLIDWORKS_Addin_Setup.zip': 'download/v9-desktop-9.0.24-addin-9.0.48',
    'KitSolid_V9_Setup.exe': 'download/v9-desktop',
    'KitSolid_V7_Setup.zip': 'download/v7.0.13',
    'KitSolid_V7_Setup.exe': 'download/v7.0.13'
  };
  if (!Object.hasOwn(channels, asset)) return res.status(404).end();
  if (req.method === 'GET' && !/prefetch/i.test(String(req.headers.purpose || req.headers['sec-purpose'] || ''))) {
    try { await record(req, 'download', asset); }
    catch { console.error('download storage unavailable'); }
  }
  res.setHeader('Location', 'https://github.com/letancuong1/kitsolid/releases/' + channels[asset] + '/' + asset);
  return res.status(302).end();
}
