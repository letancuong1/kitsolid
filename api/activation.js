import { record } from '../lib/log.js';

export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  if (req.method !== 'POST') return res.status(405).end();
  const { machine, digest, started, sig } = req.body || {};
  if (typeof machine !== 'string' || !/^KS-(?:[A-Z0-9]{4}-){4}[A-Z0-9]{4}$/.test(machine)) return res.status(400).end();
  let proof;
  if (typeof digest === 'string' && /^[a-f0-9]{64}$/.test(digest)) proof = {machine,digest};
  else if (Number.isSafeInteger(started) && started > 0 && started <= Date.now()/1000+300 && typeof sig === 'string' && /^[a-f0-9]{64}$/.test(sig)) proof = {machine,started,sig};
  else return res.status(400).end();
  try { await record(req, 'receipt', proof); }
  catch { return res.status(503).end(); }
  return res.status(204).end();
}
