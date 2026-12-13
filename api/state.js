import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();
const CHAVE_DADOS = 'organizacao_nathan_estado_v2';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const dados = await redis.get(CHAVE_DADOS);
      return res.status(200).json({ ok: true, dados: dados || null });
    }

    if (req.method === 'POST') {
      const payload = req.body;
      if (!payload || !Array.isArray(payload.months)) {
        return res.status(400).json({ ok: false, erro: 'Dados inválidos' });
      }
      payload.exportedAt = new Date().toISOString();
      await redis.set(CHAVE_DADOS, payload);
      return res.status(200).json({ ok: true, exportedAt: payload.exportedAt });
    }

    return res.status(405).json({ ok: false, erro: 'Método não permitido' });
  } catch (erro) {
    return res.status(500).json({ ok: false, erro: erro.message });
  }
}
