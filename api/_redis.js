// Acesso ao banco Upstash Redis pela API REST (sem dependências).
// A Vercel cria estas variáveis ao conectar o banco em Storage.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

function configured() { return !!(URL_ && TOKEN); }

async function pipeline(cmds) {
  const r = await fetch(URL_ + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds.map((c) => c.map(String)))
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  const j = await r.json();
  return j.map((x) => (x && 'result' in x ? x.result : null));
}

function hash(arr) { const o = {}; if (Array.isArray(arr)) for (let i = 0; i < arr.length; i += 2) o[arr[i]] = arr[i + 1]; return o; }

function clientIp(req) {
  const xf = req.headers['x-forwarded-for'];
  return ((xf ? String(xf).split(',')[0] : '') || req.headers['x-real-ip'] || (req.socket && req.socket.remoteAddress) || 'desconhecido').trim();
}

module.exports = { configured, pipeline, hash, clientIp };
