// Recebe as ações do app e guarda por IP.
const { configured, pipeline, clientIp } = require('./_redis');

const TIPOS = new Set(['abriu', 'iniciar', 'treino_inicio', 'resposta', 'treino_fim', 'prova_inicio', 'prova_pausou', 'prova_continuou', 'prova_descartada', 'prova_fim']);

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).end(); return; }
  if (!configured()) { res.status(204).end(); return; }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  const evs = body && Array.isArray(body.e) ? body.e.slice(0, 50) : [];
  if (!evs.length) { res.status(204).end(); return; }

  const ip = clientIp(req).slice(0, 64);
  const h = req.headers;
  const dec = (v) => { try { return decodeURIComponent(v || ''); } catch (e) { return String(v || ''); } };
  const now = Date.now();
  const key = 'ev:' + ip, info = 'ip:' + ip;
  const cmds = [];
  let ok = 0, err = 0;

  for (const e of evs) {
    const t = String(e && e.t || '');
    if (!TIPOS.has(t)) continue;
    let d = e.d && typeof e.d === 'object' ? e.d : {};
    let ds = JSON.stringify(d); if (ds.length > 600) ds = '{}';
    cmds.push(['LPUSH', key, JSON.stringify({ ts: now, at: Number(e.at) || now, t, s: String(e.s || '').slice(0, 16), d: JSON.parse(ds) })]);
    cmds.push(['HINCRBY', info, 'c_' + t, 1]);
    cmds.push(['HINCRBY', 'totais', t, 1]);
    if (t === 'resposta') { if (d.ok) ok++; else err++; }
    if (t === 'prova_fim') cmds.push(['HSET', info, 'ultima_prova', (d.acertos | 0) + '/' + (d.total | 0)]);
  }
  if (!cmds.length) { res.status(204).end(); return; }

  cmds.push(['LTRIM', key, 0, 1999]);
  cmds.push(['ZADD', 'ips', now, ip]);
  cmds.push(['HSETNX', info, 'primeiro', now]);
  cmds.push(['HSET', info, 'ultimo', now,
    'cidade', dec(h['x-vercel-ip-city']).slice(0, 60),
    'estado', String(h['x-vercel-ip-country-region'] || '').slice(0, 10),
    'pais', String(h['x-vercel-ip-country'] || '').slice(0, 4),
    'ua', String(h['user-agent'] || '').slice(0, 220)]);
  if (ok) cmds.push(['HINCRBY', info, 'acertos', ok]);
  if (err) cmds.push(['HINCRBY', info, 'erros', err]);
  cmds.push(['HINCRBY', info, 'eventos', evs.length]);
  cmds.push(['ZADD', 'dias:' + new Date(now - 3 * 3600e3).toISOString().slice(0, 10), now, ip]); // dia no horário de Brasília

  try { await pipeline(cmds); } catch (e) { /* não atrapalha o app se o banco falhar */ }
  res.status(204).end();
};
