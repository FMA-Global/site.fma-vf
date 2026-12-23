// Formulário de contato do site: valida e envia para a diretoria pela Resend.
// Precisa da variável RESEND_API_KEY na Vercel. Sem ela responde 503 e o site avisa a pessoa.
const PARA = [
  'th@fma-global.com',
  'operations@fma-global.com',
  'financeiro@fma-global.com',
  'growth@fma-global.com',
];
const DE = 'Site FMA <site@fma-global.com>';
const LIMITE = { nome: 120, email: 200, empresa: 160, mensagem: 4000, servicos: 400 };

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const linha = (s) => s.replace(/[\r\n\t]+/g, ' ').trim();

// freio simples por IP (vale por instância da função)
const vistos = new Map();
function demais(ip) {
  const agora = Date.now();
  const lista = (vistos.get(ip) || []).filter((t) => agora - t < 10 * 60 * 1000);
  lista.push(agora);
  vistos.set(ip, lista);
  if (vistos.size > 2000) vistos.clear();
  return lista.length > 5;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, erro: 'metodo' });
  }
  // só aceita envio feito pelo próprio site
  const origem = req.headers.origin;
  if (origem) {
    let host = '';
    try { host = new URL(origem).host; } catch { /* origem inválida */ }
    if (host !== req.headers.host) return res.status(403).json({ ok: false, erro: 'origem' });
  }

  let corpo;
  try { corpo = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch { corpo = null; }
  if (!corpo || typeof corpo !== 'object') return res.status(400).json({ ok: false, erro: 'corpo' });

  // campo escondido: gente não preenche, robô preenche
  if (corpo.site) return res.status(200).json({ ok: true });

  const d = {};
  for (const [campo, max] of Object.entries(LIMITE)) {
    d[campo] = (typeof corpo[campo] === 'string' ? corpo[campo] : '').trim().slice(0, max);
    if (campo !== 'mensagem') d[campo] = linha(d[campo]);
  }
  if (!d.nome || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(d.email)) {
    return res.status(400).json({ ok: false, erro: 'campos' });
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'sem-ip';
  if (demais(ip)) return res.status(429).json({ ok: false, erro: 'limite' });

  const chave = process.env.RESEND_API_KEY;
  if (!chave) {
    console.error('contato: falta RESEND_API_KEY');
    return res.status(503).json({ ok: false, erro: 'indisponivel' });
  }

  const itens = [
    ['Nome', d.nome],
    ['E-mail', d.email],
    ['Empresa', d.empresa || 'Não informada'],
    ['Serviços de interesse', d.servicos || 'Nenhum marcado'],
    ['Mensagem', d.mensagem || 'Sem mensagem'],
  ];
  const text = itens.map(([k, v]) => `${k}: ${v}`).join('\n\n') + '\n\nResponda este e-mail para falar direto com a pessoa.';
  const html = `<div style="font-family:Arial,sans-serif;color:#141416;max-width:560px">
<p style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#8a6838">Contato pelo site</p>
${itens.map(([k, v]) => `<p style="margin:0 0 14px"><span style="display:block;font-size:12px;color:#626266">${k}</span><span style="font-size:16px;white-space:pre-wrap">${esc(v)}</span></p>`).join('\n')}
<p style="font-size:13px;color:#626266;border-top:1px solid #e6dccf;padding-top:14px">Responda este e-mail para falar direto com a pessoa.</p></div>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${chave}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: DE,
        to: PARA,
        reply_to: d.email,
        subject: `Contato pelo site: ${d.nome}${d.empresa ? ' · ' + d.empresa : ''}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) {
      console.error('contato: Resend respondeu', r.status);
      return res.status(502).json({ ok: false, erro: 'envio' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('contato: falha no envio', e.name);
    return res.status(502).json({ ok: false, erro: 'envio' });
  }
}
