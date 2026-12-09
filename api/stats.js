// Dados para o painel /admin. Protegido pela senha ADMIN_KEY (variável de ambiente na Vercel).
const crypto = require('crypto');
const { configured, pipeline, hash } = require('./_redis');

function same(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const pass = process.env.ADMIN_KEY;
  if (!pass) { res.status(500).json({ error: 'Falta configurar a variável ADMIN_KEY na Vercel.' }); return; }
  if (!same(req.headers['x-admin-key'] || '', pass)) { res.status(401).json({ error: 'Senha incorreta.' }); return; }
  if (!configured()) { res.status(500).json({ error: 'Falta conectar o banco Upstash Redis ao projeto na Vercel (Storage).' }); return; }

  try {
    const ip = req.query && req.query.ip;
    if (ip) {
      const [info, evs] = await pipeline([['HGETALL', 'ip:' + ip], ['LRANGE', 'ev:' + ip, 0, 1999]]);
      res.status(200).json({ ip, info: hash(info), eventos: (evs || []).map((x) => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean) });
      return;
    }
    const hoje = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
    const [lista, total, tot, ativosHoje] = await pipeline([['ZREVRANGE', 'ips', 0, 299, 'WITHSCORES'], ['ZCARD', 'ips'], ['HGETALL', 'totais'], ['ZCARD', 'dias:' + hoje]]);
    const ips = [];
    for (let i = 0; i < (lista || []).length; i += 2) ips.push(lista[i]);
    const infos = ips.length ? await pipeline(ips.map((x) => ['HGETALL', 'ip:' + x])) : [];
    res.status(200).json({
      total: total || 0, ativosHoje: ativosHoje || 0, totais: hash(tot),
      ips: ips.map((x, i) => Object.assign({ ip: x }, hash(infos[i])))
    });
  } catch (e) {
    res.status(500).json({ error: 'Erro ao ler o banco: ' + e.message });
  }
};
