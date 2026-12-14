
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const { promisify } = require('util');
const { MongoClient } = require('mongodb');
const seed = require('./seed.json');

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static(__dirname));

const scryptAsync = promisify(crypto.scrypt);
const PORT = Number(process.env.PORT || 3000);
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.MONGO_DB || 'bytecoffee';

let db, clientes, sessoes, produtos, categorias, pedidos, avaliacoes, tokensRecuperacao;

function obterToken(req) {
  const h = req.headers.authorization || '';
  return h.startsWith('Bearer ') ? h.slice(7) : '';
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function gerarHashSenha(senha) {
  const salt = crypto.randomBytes(16);
  const hash = await scryptAsync(senha, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

async function verificarSenha(senha, armazenada) {
  if (!armazenada || !armazenada.startsWith('scrypt$')) return false;

  const p = armazenada.split('$');
  const esperado = Buffer.from(p[2], 'hex');
  const atual = await scryptAsync(senha, Buffer.from(p[1], 'hex'), esperado.length);

  return esperado.length === atual.length &&
    crypto.timingSafeEqual(esperado, atual);
}

async function clienteAutenticado(req) {
  const token = obterToken(req);
  if (!token) return null;

  const sessao = await sessoes.findOne({
    token_hash: hashToken(token),
    expira_em: { $gt: new Date() }
  });

  if (!sessao) return null;

  const c = await clientes.findOne(
    { _id: sessao.cliente_id },
    { projection: { senha_hash: 0 } }
  );

  return c || null;
}

function criarTokenAdmin() {
  const payload = Buffer.from(JSON.stringify({
    admin: true,
    exp: Date.now() + 8 * 60 * 60 * 1000
  })).toString('base64url');

  const segredo = process.env.ADMIN_TOKEN_SECRET ||
    process.env.ADMIN_PASSWORD || '';

  const assinatura = crypto
    .createHmac('sha256', segredo)
    .update(payload)
    .digest('hex');

  return `${payload}.${assinatura}`;
}

function adminAutenticado(req) {
  const token = obterToken(req);
  const [payload, assinatura] = token.split('.');

  const segredo = process.env.ADMIN_TOKEN_SECRET ||
    process.env.ADMIN_PASSWORD || '';

  if (!payload || !assinatura || !segredo) return false;

  const esperada = crypto
    .createHmac('sha256', segredo)
    .update(payload)
    .digest('hex');

  const a = Buffer.from(assinatura);
  const b = Buffer.from(esperada);

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const dados = JSON.parse(
      Buffer.from(payload, 'base64url').toString()
    );

    return dados.admin === true && dados.exp > Date.now();
  } catch {
    return false;
  }
}

// ENVIO DE E-MAIL PELO RESEND
async function enviarEmail(destinatario, assunto, html) {
  const { RESEND_API_KEY, EMAIL_FROM } = process.env;

  if (!RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY não configurada no servidor.');
  }

  if (!EMAIL_FROM) {
    throw new Error('EMAIL_FROM não configurado no servidor.');
  }

  const resposta = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: EMAIL_FROM,
      to: [destinatario],
      subject: assunto,
      html: html
    }),
    signal: AbortSignal.timeout(15000)
  });

  const resultado = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    console.error('Erro da API Resend:', resultado);

    throw new Error(
      resultado.message ||
      `Falha no envio do e-mail: HTTP ${resposta.status}`
    );
  }

  console.log('E-mail enviado com sucesso:', resultado.id);
  return resultado;
}

// Avisa o administrador quando uma venda deixa um produto sem nenhuma unidade.
// O aviso é disparado somente na transição de estoque positivo para zero.
async function avisarAdminEstoqueZerado(item) {
  const destinatario = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();

  if (!destinatario) {
    console.warn('Aviso de estoque zerado não enviado: ADMIN_EMAIL não configurado.');
    return false;
  }

  const escaparEmail = valor =>
    String(valor ?? '').replace(/[&<>"']/g, caractere => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[caractere]);

  await enviarEmail(
    destinatario,
    `ByteCoffee: produto sem estoque — ${item.nome_produto}`,
    `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#172438">
        <h2>Produto sem estoque</h2>
        <p>Olá, administrador!</p>
        <p>O produto abaixo acabou após uma venda e precisa ser reabastecido:</p>
        <ul>
          <li><strong>Produto:</strong> ${escaparEmail(item.nome_produto)}</li>
          <li><strong>Código:</strong> ${escaparEmail(item.produto_id)}</li>
          <li><strong>Estoque atual:</strong> 0 unidade(s)</li>
        </ul>
        <p>Acesse a área administrativa do ByteCoffee e atualize o estoque quando houver reposição.</p>
        <p>Este aviso é automático.</p>
      </div>
    `
  );

  return true;
}

async function criarSessao(clienteId) {
  const token = crypto.randomBytes(32).toString('hex');

  await sessoes.insertOne({
    cliente_id: clienteId,
    token_hash: hashToken(token),
    criado_em: new Date(),
    expira_em: new Date(Date.now() + 7 * 86400000)
  });

  return token;
}

function clientePublico(c) {
  return {
    id: String(c._id),
    nome: c.nome,
    email: c.email,
    telefone: c.telefone || '',
    vip: !!c.vip
  };
}

function arredondar(n) {
  return Number(Number(n).toFixed(2));
}

const ORDEM_STATUS = [
  'aguardando_pagamento',
  'pago',
  'em_separacao',
  'enviado',
  'em_rota',
  'entregue'
];

const INTERVALO_ETAPA_MS = 60 * 1000;
const PRAZO_PAGAMENTO_MS = 5 * 60 * 1000;

const NOMES_STATUS = {
  aguardando_pagamento: 'Aguardando pagamento',
  pago: 'Pagamento confirmado',
  em_separacao: 'Em separação',
  enviado: 'Enviado',
  em_rota: 'Em rota de entrega',
  entregue: 'Entregue',
  cancelado: 'Cancelado'
};

function calcularFreteSimulado(cepInformado, uf, quantidade, subtotal) {
  const cep = String(cepInformado || '').replace(/\D/g, '');
  const estado = String(uf || '').trim().toUpperCase();

  if (!/^\d{8}$/.test(cep)) {
    throw new Error('Informe um CEP com 8 números para calcular o frete.');
  }

  // Faixas aproximadas a partir do CEP, usando Campinas/SP como origem.
  // São valores acadêmicos de demonstração, não distâncias rodoviárias reais.
  const prefixo = Number(cep.slice(0, 2));
  let faixa;

  if (estado === 'SP' && prefixo === 13) {
    faixa = { regiao: 'Campinas e região', distancia: '0 a 120 km (estimativa)', base: 12.90, prazo: '1 a 3 dias úteis' };
  } else if (estado === 'SP' && [12, 14].includes(prefixo)) {
    faixa = { regiao: 'Interior próximo de São Paulo', distancia: '120 a 300 km (estimativa)', base: 19.90, prazo: '2 a 4 dias úteis' };
  } else if (estado === 'SP') {
    faixa = { regiao: 'Demais regiões de São Paulo', distancia: '150 a 650 km (estimativa)', base: 24.90, prazo: '2 a 5 dias úteis' };
  } else {
    const faixasPorEstado = {
      RJ: { regiao: 'Rio de Janeiro', distancia: '350 a 700 km (estimativa)', base: 29.90, prazo: '3 a 6 dias úteis' },
      MG: { regiao: 'Minas Gerais', distancia: '250 a 900 km (estimativa)', base: 29.90, prazo: '3 a 6 dias úteis' },
      ES: { regiao: 'Espírito Santo', distancia: '650 a 950 km (estimativa)', base: 34.90, prazo: '4 a 7 dias úteis' },
      PR: { regiao: 'Região Sul - Paraná', distancia: '400 a 850 km (estimativa)', base: 34.90, prazo: '4 a 7 dias úteis' },
      SC: { regiao: 'Região Sul - Santa Catarina', distancia: '650 a 1.050 km (estimativa)', base: 39.90, prazo: '5 a 8 dias úteis' },
      RS: { regiao: 'Região Sul - Rio Grande do Sul', distancia: '900 a 1.350 km (estimativa)', base: 44.90, prazo: '5 a 9 dias úteis' },
      DF: { regiao: 'Centro-Oeste - Distrito Federal', distancia: '700 a 1.000 km (estimativa)', base: 39.90, prazo: '5 a 8 dias úteis' },
      GO: { regiao: 'Centro-Oeste - Goiás', distancia: '650 a 1.100 km (estimativa)', base: 39.90, prazo: '5 a 8 dias úteis' },
      MT: { regiao: 'Centro-Oeste - Mato Grosso', distancia: '1.000 a 1.600 km (estimativa)', base: 49.90, prazo: '6 a 10 dias úteis' },
      MS: { regiao: 'Centro-Oeste - Mato Grosso do Sul', distancia: '700 a 1.200 km (estimativa)', base: 44.90, prazo: '5 a 9 dias úteis' },
      BA: { regiao: 'Nordeste - Bahia', distancia: '1.000 a 1.700 km (estimativa)', base: 49.90, prazo: '6 a 10 dias úteis' },
      SE: { regiao: 'Nordeste - Sergipe', distancia: '1.600 a 1.900 km (estimativa)', base: 54.90, prazo: '7 a 11 dias úteis' },
      AL: { regiao: 'Nordeste - Alagoas', distancia: '1.700 a 2.000 km (estimativa)', base: 54.90, prazo: '7 a 11 dias úteis' },
      PE: { regiao: 'Nordeste - Pernambuco', distancia: '1.800 a 2.200 km (estimativa)', base: 54.90, prazo: '7 a 11 dias úteis' },
      PB: { regiao: 'Nordeste - Paraíba', distancia: '2.000 a 2.300 km (estimativa)', base: 59.90, prazo: '8 a 12 dias úteis' },
      RN: { regiao: 'Nordeste - Rio Grande do Norte', distancia: '2.100 a 2.400 km (estimativa)', base: 59.90, prazo: '8 a 12 dias úteis' },
      CE: { regiao: 'Nordeste - Ceará', distancia: '2.200 a 2.600 km (estimativa)', base: 59.90, prazo: '8 a 12 dias úteis' },
      PI: { regiao: 'Nordeste - Piauí', distancia: '1.700 a 2.200 km (estimativa)', base: 59.90, prazo: '8 a 12 dias úteis' },
      MA: { regiao: 'Nordeste - Maranhão', distancia: '2.000 a 2.500 km (estimativa)', base: 64.90, prazo: '9 a 13 dias úteis' },
      AC: { regiao: 'Norte - Acre', distancia: '2.800 a 3.300 km (estimativa)', base: 69.90, prazo: '10 a 15 dias úteis' },
      AP: { regiao: 'Norte - Amapá', distancia: '2.600 a 3.100 km (estimativa)', base: 69.90, prazo: '10 a 15 dias úteis' },
      AM: { regiao: 'Norte - Amazonas', distancia: '2.600 a 3.200 km (estimativa)', base: 69.90, prazo: '10 a 15 dias úteis' },
      PA: { regiao: 'Norte - Pará', distancia: '2.000 a 2.700 km (estimativa)', base: 64.90, prazo: '9 a 14 dias úteis' },
      RO: { regiao: 'Norte - Rondônia', distancia: '2.000 a 2.600 km (estimativa)', base: 64.90, prazo: '9 a 14 dias úteis' },
      RR: { regiao: 'Norte - Roraima', distancia: '3.000 a 3.500 km (estimativa)', base: 74.90, prazo: '11 a 16 dias úteis' },
      TO: { regiao: 'Norte - Tocantins', distancia: '1.500 a 2.100 km (estimativa)', base: 59.90, prazo: '8 a 12 dias úteis' }
    };
    faixa = faixasPorEstado[estado];
  }

  if (!faixa) throw new Error('Informe uma UF brasileira válida para calcular o frete.');

  const qtd = Math.max(1, Math.min(99, Number(quantidade) || 1));
  const freteGratis = Number(subtotal) >= 400;
  const valor = freteGratis ? 0 : arredondar(faixa.base + Math.max(0, qtd - 1) * 3.50);

  return {
    valor,
    regiao: faixa.regiao,
    distancia_estimada: faixa.distancia,
    prazo_estimado: faixa.prazo,
    modalidade: freteGratis ? 'Frete grátis demonstrativo' : 'Entrega padrão demonstrativa',
    aviso: 'Simulação acadêmica baseada em faixas de CEP e distância aproximada a partir de Campinas/SP. Não é cotação de transportadora.'
  };
}

async function prepararBanco() {
  await Promise.all([
    clientes.createIndex({ email: 1 }, { unique: true }),
    sessoes.createIndex({ token_hash: 1 }, { unique: true }),
    sessoes.createIndex({ expira_em: 1 }, { expireAfterSeconds: 0 }),
    produtos.createIndex({ id: 1 }, { unique: true }),
    produtos.createIndex({ ativo: 1, categoria_id: 1 }),
    pedidos.createIndex({ codigo: 1 }, { unique: true }),
    pedidos.createIndex({ cliente_id: 1, criado_em: -1 }),
    avaliacoes.createIndex({ pedido_codigo: 1 }, { unique: true }),
    tokensRecuperacao.createIndex({ expira_em: 1 }, { expireAfterSeconds: 0 }),
    tokensRecuperacao.createIndex({ token_hash: 1 }, { unique: true })
  ]);

  if (seed.categories.length) {
    await categorias.bulkWrite(
      seed.categories.map(item => ({
        updateOne: {
          filter: { id: item.id },
          update: { $setOnInsert: item },
          upsert: true
        }
      })),
      { ordered: false }
    );
  }

  if (seed.products.length) {
    await produtos.bulkWrite(
      seed.products.map(item => ({
        updateOne: {
          filter: { id: item.id },
          // Atualiza os dados do catálogo sem sobrescrever o estoque existente.
          // Produtos novos começam sem estoque até o administrador cadastrar a quantidade.
          update: {
            $set: {
              nome: item.nome,
              descricao: item.descricao || '',
              categoria_id: item.categoria_id,
              preco: item.preco,
              imagem: item.imagem,
              ativo: item.ativo !== false
            },
            $setOnInsert: {
              estoque: Number.isSafeInteger(item.estoque) ? item.estoque : 0
            }
          },
          upsert: true
        }
      })),
      { ordered: false }
    );
  }

  console.log(
    `MongoDB conectado! Catálogo: ${await produtos.countDocuments({ ativo: true })} produtos ativos.`
  );
}

app.post('/api/clientes/cadastro', async (req, res) => {
  const { nome, email, telefone, senha } = req.body || {};
  const e = String(email || '').trim().toLowerCase();

  if (!String(nome || '').trim() ||
      !/^\S+@\S+\.\S+$/.test(e) ||
      String(senha || '').length < 8) {
    return res.status(400).json({
      erro: 'Informe nome, e-mail válido e senha com pelo menos 8 caracteres.'
    });
  }

  try {
    const existente = await clientes.findOne({ email: e });

    if (existente) {
      return res.status(409).json({
        erro: 'Este e-mail já possui uma conta. Entre com sua senha.'
      });
    }

    const c = {
      nome: String(nome).trim(),
      email: e,
      telefone: String(telefone || '').trim(),
      senha_hash: await gerarHashSenha(String(senha)),
      vip: false,
      criado_em: new Date()
    };

    const r = await clientes.insertOne(c);
    c._id = r.insertedId;

    const token = await criarSessao(c._id);

    res.status(201).json({
      token,
      cliente: clientePublico(c)
    });
  } catch (e) {
    console.error('Cadastro:', e);

    res.status(500).json({
      erro: e.code === 11000
        ? 'Este e-mail já possui uma conta.'
        : 'Não foi possível criar a conta.'
    });
  }
});

app.post('/api/clientes/login', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const senha = String(req.body?.senha || '');

  try {
    const c = await clientes.findOne({ email });

    if (!c || !(await verificarSenha(senha, c.senha_hash))) {
      return res.status(401).json({
        erro: 'E-mail ou senha incorretos.'
      });
    }

    const token = await criarSessao(c._id);

    res.json({
      token,
      cliente: clientePublico(c)
    });
  } catch (e) {
    console.error('Login:', e);

    res.status(500).json({
      erro: 'Não foi possível entrar na conta.'
    });
  }
});

// Recuperação de senha: token aleatório, armazenado somente como hash.
app.post('/api/clientes/recuperar-senha', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      erro: 'Informe um e-mail válido.'
    });
  }

  try {
    const conta = await clientes.findOne({ email });

    if (conta) {
      const token = crypto.randomBytes(32).toString('hex');

      await tokensRecuperacao.deleteMany({
        cliente_id: conta._id
      });

      await tokensRecuperacao.insertOne({
        cliente_id: conta._id,
        token_hash: hashToken(token),
        criado_em: new Date(),
        expira_em: new Date(Date.now() + 30 * 60 * 1000)
      });

      const baseUrl = String(
        process.env.BASE_URL || `http://localhost:${PORT}`
      ).replace(/\/$/, '');

      const link = `${baseUrl}/?redefinir=${encodeURIComponent(token)}#area-cliente`;

      await enviarEmail(
        email,
        'Redefinição de senha - ByteCoffee',
        `<div style="font-family:Arial,sans-serif">
          <h2>Redefinir senha</h2>
          <p>Recebemos uma solicitação para alterar a senha da sua conta ByteCoffee.</p>
          <p><a href="${link}">Criar nova senha</a></p>
          <p>Este link expira em 30 minutos. Se você não solicitou, ignore este e-mail.</p>
        </div>`
      );
    }

    res.json({
      mensagem: 'Se o e-mail estiver cadastrado, enviaremos um link de recuperação.'
    });
  } catch (e) {
    console.error('E-mail de recuperação:', e.message);

    res.status(503).json({
      erro: 'Não foi possível enviar o e-mail. Confira as configurações de e-mail do servidor.'
    });
  }
});

app.post('/api/clientes/redefinir-senha', async (req, res) => {
  const token = String(req.body?.token || '');
  const senha = String(req.body?.senha || '');

  if (senha.length < 8) {
    return res.status(400).json({
      erro: 'A nova senha precisa ter pelo menos 8 caracteres.'
    });
  }

  const registro = await tokensRecuperacao.findOne({
    token_hash: hashToken(token),
    expira_em: { $gt: new Date() }
  });

  if (!registro) {
    return res.status(400).json({
      erro: 'Link inválido ou expirado. Solicite outro e-mail de recuperação.'
    });
  }

  await clientes.updateOne(
    { _id: registro.cliente_id },
    {
      $set: {
        senha_hash: await gerarHashSenha(senha),
        senha_atualizada_em: new Date()
      }
    }
  );

  await tokensRecuperacao.deleteMany({
    cliente_id: registro.cliente_id
  });

  await sessoes.deleteMany({
    cliente_id: registro.cliente_id
  });

  res.json({
    mensagem: 'Senha alterada com sucesso. Entre novamente na sua conta.'
  });
});

app.get('/api/clientes/me', async (req, res) => {
  const c = await clienteAutenticado(req);

  if (!c) {
    return res.status(401).json({
      erro: 'Faça login novamente.'
    });
  }

  res.json({
    cliente: clientePublico(c)
  });
});

app.post('/api/clientes/sair', async (req, res) => {
  const token = obterToken(req);

  if (token) {
    await sessoes.deleteOne({
      token_hash: hashToken(token)
    });
  }

  res.json({
    mensagem: 'Sessão encerrada.'
  });
});

app.post('/api/clientes/vip', async (req, res) => {
  const c = await clienteAutenticado(req);

  if (!c) {
    return res.status(401).json({
      erro: 'Entre na sua conta para participar do VIP.'
    });
  }

  const emailInformado = String(req.body?.email || '')
    .trim()
    .toLowerCase();

  if (emailInformado && emailInformado !== c.email) {
    return res.status(400).json({
      erro: 'O e-mail informado precisa ser o mesmo da conta conectada.'
    });
  }

  if (c.vip) {
    return res.json({
      mensagem: 'Esta conta já faz parte do Grupo VIP. O cupom VIP10 está liberado.',
      vip: true,
      cliente: clientePublico(c)
    });
  }

  await clientes.updateOne(
    { _id: c._id },
    {
      $set: {
        vip: true,
        vip_desde: new Date()
      }
    }
  );

  const atualizado = { ...c, vip: true };

  res.json({
    mensagem: 'Cadastro VIP confirmado! O cupom VIP10 está liberado.',
    vip: true,
    cliente: clientePublico(atualizado)
  });
});

app.get('/api/clientes/pedidos', async (req, res) => {
  const c = await clienteAutenticado(req);

  if (!c) {
    return res.status(401).json({
      erro: 'Entre na sua conta para ver suas compras.'
    });
  }

  const lista = await pedidos
    .find({ cliente_id: c._id })
    .sort({ criado_em: -1 })
    .toArray();

  const codigos = lista.map(p => p.codigo);

  const avaliadas = new Set(
    (await avaliacoes.find(
      { pedido_codigo: { $in: codigos } },
      { projection: { pedido_codigo: 1 } }
    ).toArray()).map(a => a.pedido_codigo)
  );

  res.json({
    vip: !!c.vip,
    pedidos: lista.map(p => ({
      codigo: p.codigo,
      subtotal: p.subtotal,
      frete: p.frete,
      total: p.total,
      status: p.status,
      pagamento_expira_em: p.pagamento_expira_em || null,
      avaliado: avaliadas.has(p.codigo),
      historico_status: p.historico_status || [],
      criado_em: p.criado_em,
      metodo: p.pagamento?.metodo,
      status_pagamento: p.pagamento?.status === 'aprovado_simulado'
        ? 'Confirmado (simulação)'
        : p.pagamento?.status,
      itens: p.itens || []
    }))
  });
});

// Avaliações fictícias para demonstração.
const avaliacoesDemonstrativas = [
  {
    nome: 'Marina S.',
    nota: 5,
    comentario: 'Gostei da organização da loja e da facilidade para encontrar os produtos. A navegação ficou bem simples.',
    produto: 'Processador Ryzen 5 5600'
  },
  {
    nome: 'Rafael M.',
    nota: 4,
    comentario: 'Boa variedade de peças e periféricos. Consegui comparar as opções antes de escolher.',
    produto: 'Placa de vídeo RTX 4090'
  },
  {
    nome: 'Camila R.',
    nota: 5,
    comentario: 'A página é fácil de usar e as informações dos produtos estão bem organizadas.',
    produto: 'Memória RAM'
  },
  {
    nome: 'Lucas P.',
    nota: 3,
    comentario: 'O catálogo é interessante, mas senti falta de mais detalhes em alguns produtos.',
    produto: 'Teclado gamer'
  },
  {
    nome: 'Beatriz A.',
    nota: 2,
    comentario: 'O visual é bonito, mas algumas informações poderiam estar mais claras para ajudar na escolha.',
    produto: 'Monitor'
  }
].map((a, i) => ({
  ...a,
  demonstrativa: true,
  data: new Date(Date.UTC(2026, 10, 25 - i * 3))
}));

app.get('/api/avaliacoes', async (req, res) => {
  const reais = await avaliacoes
    .find({})
    .sort({ criada_em: -1 })
    .limit(100)
    .toArray();

  const listaReais = reais.map(a => ({
    nome: a.nome,
    nota: a.nota,
    comentario: a.comentario,
    produto: a.produto || 'Produto da compra',
    data: a.criada_em,
    demonstrativa: false,
    verificada: true
  }));

  res.json([...listaReais, ...avaliacoesDemonstrativas]);
});

app.post('/api/avaliacoes', async (req, res) => {
  const usuario = await clienteAutenticado(req);

  if (!usuario) {
    return res.status(401).json({
      erro: 'Entre na sua conta para avaliar uma compra.'
    });
  }

  const codigo = String(req.body?.codigo_pedido || '').trim();
  const nota = Number(req.body?.nota);
  const comentario = String(req.body?.comentario || '').trim();

  if (
    !codigo ||
    !Number.isInteger(nota) ||
    nota < 1 ||
    nota > 5 ||
    comentario.length < 5 ||
    comentario.length > 500
  ) {
    return res.status(400).json({
      erro: 'Escolha uma compra entregue, uma nota de 1 a 5 e escreva um comentário de 5 a 500 caracteres.'
    });
  }

  const pedido = await pedidos.findOne({
    codigo,
    cliente_id: usuario._id,
    status: 'entregue'
  });

  if (!pedido) {
    return res.status(400).json({
      erro: 'A avaliação só fica disponível para pedidos entregues que pertencem à sua conta.'
    });
  }

  try {
    await avaliacoes.insertOne({
      pedido_codigo: codigo,
      cliente_id: usuario._id,
      nome: usuario.nome,
      produto: (pedido.itens || [])
        .map(i => i.nome_produto)
        .join(', '),
      nota,
      comentario,
      criada_em: new Date()
    });

    res.status(201).json({
      mensagem: 'Obrigado! Sua avaliação da compra foi registrada.'
    });
  } catch (e) {
    if (e.code === 11000) {
      return res.status(409).json({
        erro: 'Este pedido já recebeu uma avaliação.'
      });
    }

    console.error('Avaliação:', e);

    res.status(500).json({
      erro: 'Não foi possível salvar sua avaliação.'
    });
  }
});

app.post('/api/frete', async (req, res) => {
  try {
    const cep = String(req.body?.cep || '').replace(/\D/g, '');
    const uf = String(req.body?.estado || '').trim().toUpperCase();
    const quantidade = Number(req.body?.quantidade || 1);
    const subtotal = Number(req.body?.subtotal || 0);

    if (!/^\d{8}$/.test(cep)) {
      return res.status(400).json({
        erro: 'Informe um CEP com 8 números.'
      });
    }

    if (
      !Number.isFinite(subtotal) ||
      subtotal < 0 ||
      !Number.isSafeInteger(quantidade) ||
      quantidade < 1
    ) {
      return res.status(400).json({
        erro: 'Dados da compra inválidos para calcular o frete.'
      });
    }

    res.json(calcularFreteSimulado(cep, uf, quantidade, subtotal));
  } catch (e) {
    res.status(400).json({
      erro: e.message
    });
  }
});

// ADMINISTRAÇÃO
app.post('/api/admin/login', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const senha = String(req.body?.senha || '');

  const adminEmail = String(process.env.ADMIN_EMAIL || '')
    .trim()
    .toLowerCase();

  const adminSenha = String(process.env.ADMIN_PASSWORD || '');

  if (!adminEmail || !adminSenha) {
    return res.status(503).json({
      erro: 'Configure ADMIN_EMAIL e ADMIN_PASSWORD no ambiente do servidor.'
    });
  }

  if (email !== adminEmail || senha !== adminSenha) {
    return res.status(401).json({
      erro: 'E-mail ou senha administrativa incorretos.'
    });
  }

  res.json({
    token: criarTokenAdmin(),
    mensagem: 'Acesso administrativo autorizado.'
  });
});

app.get('/api/admin/produtos', async (req, res) => {
  if (!adminAutenticado(req)) {
    return res.status(401).json({
      erro: 'Acesso administrativo necessário.'
    });
  }

  const lista = await produtos
    .find({ ativo: true })
    .sort({ id: 1 })
    .toArray();

  res.json(lista.map(p => ({
    id: p.id,
    nome: p.nome,
    estoque: Number(p.estoque) || 0,
    ativo: p.ativo
  })));
});

app.patch('/api/admin/produtos/:id/estoque', async (req, res) => {
  if (!adminAutenticado(req)) {
    return res.status(401).json({
      erro: 'Acesso administrativo necessário.'
    });
  }

  const id = Number(req.params.id);
  const estoque = Number(req.body?.estoque);

  if (
    !Number.isSafeInteger(id) ||
    !Number.isSafeInteger(estoque) ||
    estoque < 0 ||
    estoque > 100000
  ) {
    return res.status(400).json({
      erro: 'Informe uma quantidade inteira entre 0 e 100.000.'
    });
  }

  const resultado = await produtos.updateOne(
    { id, ativo: true },
    {
      $set: {
        estoque,
        atualizado_em: new Date()
      }
    }
  );

  if (!resultado.matchedCount) {
    return res.status(404).json({
      erro: 'Produto não encontrado.'
    });
  }

  res.json({
    mensagem: 'Estoque atualizado com sucesso.',
    id,
    estoque
  });
});

// CATÁLOGO DE PRODUTOS
app.get('/api/produtos', async (req, res) => {
  try {
    const lista = await produtos
      .find({ ativo: true })
      .sort({ id: 1 })
      .toArray();

    res.json(lista.map(p => ({
      id: p.id,
      nome: p.nome,
      descricao: p.descricao,
      preco: p.preco,
      imagem: p.imagem,
      estoque: p.estoque,
      ativo: p.ativo,
      categoria_id: p.categoria_id,
      categoria: seed.categories.find(
        c => c.id === p.categoria_id
      )?.nome || 'Outros'
    })));
  } catch (e) {
    console.error(e);

    res.status(500).json({
      erro: 'Não foi possível buscar os produtos.'
    });
  }
});

// CRIAÇÃO DE PEDIDOS
app.post('/api/pedidos', async (req, res) => {
  const usuario = await clienteAutenticado(req);

  if (!usuario) {
    return res.status(401).json({
      erro: 'Entre na sua conta antes de finalizar a compra.'
    });
  }

  const dados = req.body || {};
  const cliente = dados.cliente || {};
  const endereco = dados.endereco || {};
  const itens = dados.itens;

  const metodos = {
    'PIX': 'pix',
    'Cartão de crédito': 'cartao_credito',
    'Boleto': 'boleto'
  };

  if (
    !cliente.nome ||
    !cliente.email ||
    !cliente.telefone ||
    !endereco.cep ||
    !endereco.logradouro ||
    !endereco.numero ||
    !endereco.bairro ||
    !endereco.cidade ||
    !endereco.estado ||
    !Array.isArray(itens) ||
    !itens.length ||
    !metodos[dados.pagamento]
  ) {
    return res.status(400).json({
      erro: 'Confira os dados do cliente, endereço, produtos e pagamento.'
    });
  }

  const email = String(cliente.email).trim().toLowerCase();

  if (email !== usuario.email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({
      erro: 'O e-mail da compra precisa ser o mesmo da conta conectada.'
    });
  }

  try {
    const quantidadesPorProduto = new Map();

    for (const item of itens) {
      const id = Number(item.produto_id);
      const quantidade = Number(item.quantidade);

      if (
        !Number.isSafeInteger(id) ||
        id <= 0 ||
        !Number.isSafeInteger(quantidade) ||
        quantidade <= 0 ||
        quantidade > 99
      ) {
        throw new Error(
          'Um dos produtos ou quantidades do carrinho é inválido.'
        );
      }

      const acumulada = (quantidadesPorProduto.get(id) || 0) + quantidade;

      if (acumulada > 99) {
        throw new Error(
          'A quantidade máxima por produto é 99 unidades.'
        );
      }

      quantidadesPorProduto.set(id, acumulada);
    }

    const conferidos = [];
    let subtotal = 0;

    for (const [id, quantidade] of quantidadesPorProduto) {
      const p = await produtos.findOne({
        id,
        ativo: true
      });

      if (!p) {
        throw new Error('Um produto do carrinho não está disponível.');
      }

      if (Number(p.estoque) < quantidade) {
        throw new Error(`Estoque insuficiente para ${p.nome}.`);
      }

      const totalItem = arredondar(Number(p.preco) * quantidade);
      subtotal += totalItem;

      conferidos.push({
        produto_id: p.id,
        nome_produto: p.nome,
        quantidade,
        preco_unitario: Number(p.preco),
        total_item: totalItem
      });
    }

    subtotal = arredondar(subtotal);

    const cupom = String(dados.cupom || '').trim().toUpperCase();
    let desconto = 0;

    if (cupom === 'BYTE5') {
      desconto = subtotal * 0.05;
    } else if (cupom === 'HARD30') {
      if (subtotal < 500) {
        throw new Error(
          'O cupom HARD30 exige compra mínima de R$ 500,00.'
        );
      }

      desconto = 30;
    } else if (cupom === 'VIP10') {
      if (!usuario.vip) {
        throw new Error(
          'O cupom VIP10 é exclusivo para clientes cadastrados no Grupo VIP.'
        );
      }

      desconto = subtotal * 0.10;
    } else if (cupom) {
      throw new Error('Cupom inválido.');
    }

    desconto = arredondar(Math.min(subtotal, desconto));

    const freteInfo = calcularFreteSimulado(
      endereco.cep,
      endereco.estado,
      conferidos.reduce((s, i) => s + i.quantidade, 0),
      subtotal
    );

    const frete = freteInfo.valor;
    const total = arredondar(subtotal - desconto + frete);

    const codigo = 'BC' +
      Date.now().toString().slice(-8) +
      crypto.randomBytes(2).toString('hex').toUpperCase();

    const pedido = {
      cliente_id: usuario._id,

      cliente: {
        nome: String(cliente.nome).trim(),
        email,
        telefone: String(cliente.telefone).trim()
      },

      endereco: {
        cep: String(endereco.cep),
        logradouro: String(endereco.logradouro),
        numero: String(endereco.numero),
        complemento: String(endereco.complemento || ''),
        bairro: String(endereco.bairro),
        cidade: String(endereco.cidade),
        estado: String(endereco.estado).toUpperCase()
      },

      codigo,
      subtotal,
      desconto,
      frete,
      frete_info: freteInfo,
      total,

      status: 'aguardando_pagamento',

      historico_status: [{
        status: 'aguardando_pagamento',
        em: new Date(),
        descricao: 'Pedido realizado e aguardando confirmação do pagamento.'
      }],

      observacoes: cupom ? `Cupom informado: ${cupom}` : '',

      itens: conferidos,

      pagamento: {
        metodo: metodos[dados.pagamento],
        valor: total,
        status: 'pendente'
      },

      criado_em: new Date(),
      atualizado_em: new Date(),
      pagamento_expira_em: new Date(Date.now() + PRAZO_PAGAMENTO_MS),
      estoque_reposto: false
    };

    // Reserva o estoque com atualização atômica.
    const reservas = [];

    try {
      for (const item of conferidos) {
        // Primeiro tenta consumir exatamente o saldo restante. Assim sabemos,
        // de forma atômica, quando esta venda acabou com o estoque.
        const reservaZerando = await produtos.updateOne(
          {
            id: item.produto_id,
            ativo: true,
            estoque: item.quantidade
          },
          { $inc: { estoque: -item.quantidade } }
        );

        if (reservaZerando.modifiedCount) {
          reservas.push(item);
          avisarAdminEstoqueZerado(item).catch(erroEmail => {
            console.error('Aviso de estoque zerado ao administrador:', erroEmail.message);
          });
          continue;
        }

        // Se havia mais unidades que a quantidade comprada, reserva normalmente.
        const reservaNormal = await produtos.updateOne(
          {
            id: item.produto_id,
            ativo: true,
            estoque: { $gt: item.quantidade }
          },
          { $inc: { estoque: -item.quantidade } }
        );

        if (!reservaNormal.modifiedCount) {
          throw new Error(
            `Estoque insuficiente para ${item.nome_produto}. Atualize o carrinho e tente novamente.`
          );
        }

        reservas.push(item);
      }

      await pedidos.insertOne(pedido);
    } catch (erroReserva) {
      for (const item of reservas) {
        await produtos.updateOne(
          { id: item.produto_id },
          { $inc: { estoque: item.quantidade } }
        );
      }

      throw erroReserva;
    }

    let emailPedidoEnviado = false;

    try {
      const escaparEmail = valor =>
        String(valor ?? '').replace(/[&<>"']/g, caractere => ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        }[caractere]));

      const listaItensEmail = conferidos.map(item =>
        `<li>${escaparEmail(item.nome_produto)} — ${Number(item.quantidade)} unidade(s) — ${Number(item.total_item).toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        })}</li>`
      ).join('');

      await enviarEmail(
        usuario.email,
        `Pedido recebido ${codigo} - aguardando pagamento | ByteCoffee`,
        `<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#172438">
          <h2>ByteCoffee</h2>
          <h3>Seu pedido foi registrado!</h3>
          <p>Olá, ${escaparEmail(usuario.nome)}! Recebemos seu pedido e ele está aguardando o pagamento.</p>
          <p><strong>Código do pedido:</strong> ${escaparEmail(codigo)}</p>
          <h3>Produtos</h3>
          <ul>${listaItensEmail}</ul>
          <p><strong>Total:</strong> ${total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
          <p><strong>Prazo para pagamento:</strong> 5 minutos, até ${pedido.pagamento_expira_em.toLocaleString('pt-BR')}.</p>
          <p>O estoque dos produtos foi reservado. Se o pagamento não for confirmado dentro do prazo, o pedido será cancelado e os itens voltarão ao estoque.</p>
          <p style="color:#667085;font-size:12px">Este é um e-mail automático do projeto demonstrativo ByteCoffee. O pagamento é simulado e nenhuma cobrança real foi realizada.</p>
        </div>`
      );
      emailPedidoEnviado = true;
      await pedidos.updateOne(
        { codigo },
        { $set: { email_pedido_enviado_em: new Date() } }
      );
    } catch (erroEmail) {
      console.error('E-mail de pedido aguardando pagamento:', erroEmail.message);
    }

    res.status(201).json({
      mensagem: emailPedidoEnviado
        ? 'Pedido registrado! Enviamos um e-mail com o prazo de 5 minutos para pagamento.'
        : 'Pedido registrado, mas não foi possível enviar o e-mail de aviso. O prazo de 5 minutos continua valendo.',
      emailPedidoEnviado,
      pedido: {
        codigo,
        subtotal,
        desconto,
        frete,
        frete_info: freteInfo,
        total,
        status: pedido.status,
        pagamento: 'pendente',
        criado_em: pedido.criado_em.toISOString(),
        pagamento_expira_em: pedido.pagamento_expira_em.toISOString()
      }
    });
  } catch (e) {
    console.error('Pedido:', e);

    res.status(400).json({
      erro: e.message || 'Não foi possível registrar o pedido.'
    });
  }
});

// Confirmação demonstrativa do pagamento.
// Não realiza cobrança real.
app.post('/api/clientes/pedidos/:codigo/confirmar-pagamento', async (req, res) => {
  const usuario = await clienteAutenticado(req);

  if (!usuario) {
    return res.status(401).json({
      erro: 'Entre na sua conta para confirmar o pagamento.'
    });
  }

  const pedido = await pedidos.findOne({
    codigo: String(req.params.codigo || '').trim(),
    cliente_id: usuario._id
  });

  if (!pedido) {
    return res.status(404).json({
      erro: 'Pedido não encontrado na sua conta.'
    });
  }

  if (pedido.status !== 'aguardando_pagamento') {
    return res.status(400).json({
      erro: 'Este pedido não está aguardando pagamento.'
    });
  }

  const agora = new Date();
  if (pedido.pagamento_expira_em && new Date(pedido.pagamento_expira_em) <= agora) {
    await cancelarPedidoVencido(pedido, agora);
    return res.status(400).json({ erro: 'O prazo de 5 minutos terminou. O pedido foi cancelado e o estoque voltou a ficar disponível.' });
  }

  const atualizacao = await pedidos.updateOne(
    {
      _id: pedido._id,
      status: 'aguardando_pagamento',
      pagamento_expira_em: { $gt: agora }
    },
    {
      $set: {
        status: 'pago',
        'pagamento.status': 'aprovado_simulado',
        atualizado_em: agora,
        proxima_etapa_em: new Date(
          agora.getTime() + INTERVALO_ETAPA_MS
        )
      },
      $push: {
        historico_status: {
          status: 'pago',
          em: agora,
          descricao: 'Pagamento confirmado (simulação acadêmica).'
        }
      }
    }
  );

  if (!atualizacao.modifiedCount) {
    return res.status(409).json({
      erro: 'Este pagamento já foi confirmado ou o pedido mudou de status.'
    });
  }

  let emailEnviado = false;

  try {
    const escaparEmail = valor =>
      String(valor ?? '').replace(/[&<>"']/g, caractere => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[caractere]));

    const listaItensEmail = (pedido.itens || [])
      .map(item =>
        `<li>${escaparEmail(item.nome_produto)} — ${Number(item.quantidade)} unidade(s) — ${Number(item.total_item).toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        })}</li>`
      )
      .join('');

    await enviarEmail(
      usuario.email,
      `Confirmação da compra ${pedido.codigo} - ByteCoffee`,
      `<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#172438">
        <h2>ByteCoffee</h2>
        <h3>Pagamento confirmado!</h3>
        <p>Olá, ${escaparEmail(usuario.nome)}! O pagamento do seu pedido foi confirmado.</p>
        <p><strong>Código do pedido:</strong> ${escaparEmail(pedido.codigo)}</p>
        <h3>Produtos</h3>
        <ul>${listaItensEmail}</ul>
        <p><strong>Total pago:</strong> ${Number(pedido.total).toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        })}</p>
        <p><strong>Pagamento:</strong> ${escaparEmail(pedido.pagamento?.metodo || 'Não informado')} — confirmado.</p>
        <p>Você pode acompanhar o andamento do pedido pela área de acompanhamento da ByteCoffee.</p>
        <p style="color:#667085;font-size:12px">
          Este é um e-mail automático do projeto demonstrativo ByteCoffee.
          O pagamento foi confirmado em uma simulação acadêmica; nenhuma cobrança real foi realizada.
        </p>
      </div>`
    );

    emailEnviado = true;

    await pedidos.updateOne(
      { _id: pedido._id },
      {
        $set: {
          email_confirmacao_enviado_em: new Date()
        }
      }
    );
  } catch (erroEmail) {
    console.error(
      'E-mail de confirmação após pagamento:',
      erroEmail.message
    );
  }

  res.json({
    mensagem: emailEnviado
      ? 'Pagamento confirmado na simulação. A confirmação da compra foi enviada para seu e-mail.'
      : 'Pagamento confirmado na simulação, mas não foi possível enviar o e-mail. Confira as configurações de e-mail do servidor.',
    emailEnviado,
    status: 'pago'
  });
});

// Cancela pedidos sem pagamento após 5 minutos e devolve o estoque uma única vez.
async function cancelarPedidoVencido(pedido, agora = new Date()) {
  const resultado = await pedidos.updateOne(
    { _id: pedido._id, status: 'aguardando_pagamento', estoque_reposto: { $ne: true }, pagamento_expira_em: { $lte: agora } },
    { $set: { status: 'cancelado', 'pagamento.status': 'cancelado', estoque_reposto: true, atualizado_em: agora },
      $push: { historico_status: { status: 'cancelado', em: agora, descricao: 'Pedido cancelado automaticamente: prazo de pagamento de 5 minutos encerrado.' } } }
  );
  if (!resultado.modifiedCount) return false;
  for (const item of (pedido.itens || [])) {
    await produtos.updateOne(
      { id: item.produto_id },
      { $inc: { estoque: Number(item.quantidade) } }
    );
  }

  try {
    const escaparEmail = valor =>
      String(valor ?? '').replace(/[&<>"']/g, caractere => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[caractere]));

    await enviarEmail(
      pedido.cliente?.email,
      `Pedido ${pedido.codigo} cancelado - ByteCoffee`,
      `<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#172438">
        <h2>ByteCoffee</h2>
        <h3>Prazo de pagamento encerrado</h3>
        <p>Olá, ${escaparEmail(pedido.cliente?.nome || 'cliente')}! O pedido <strong>${escaparEmail(pedido.codigo)}</strong> foi cancelado porque o pagamento não foi confirmado dentro de 5 minutos.</p>
        <p>Os produtos reservados foram devolvidos ao estoque e estão disponíveis novamente na loja.</p>
        <p><strong>Valor do pedido:</strong> ${Number(pedido.total || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
        <p style="color:#667085;font-size:12px">Este é um aviso automático do projeto demonstrativo ByteCoffee. Nenhuma cobrança real foi realizada.</p>
      </div>`
    );
    await pedidos.updateOne(
      { _id: pedido._id },
      { $set: { email_cancelamento_enviado_em: new Date() } }
    );
  } catch (erroEmail) {
    console.error('E-mail de cancelamento automático:', erroEmail.message);
  }

  return true;
}

// Avanço automático das etapas de entrega.
async function processarEtapasAutomaticas() {
  if (!pedidos) return;

  const agora = new Date();

  const pagamentosVencidos = await pedidos.find({
    status: 'aguardando_pagamento',
    pagamento_expira_em: { $lte: agora },
    estoque_reposto: { $ne: true }
  }).toArray();
  for (const pedidoVencido of pagamentosVencidos) {
    await cancelarPedidoVencido(pedidoVencido, agora);
  }

  const pendentes = await pedidos.find({
    status: {
      $in: ['pago', 'em_separacao', 'enviado']
    },
    proxima_etapa_em: {
      $lte: agora
    }
  }).toArray();

  for (const pedido of pendentes) {
    const indice = ORDEM_STATUS.indexOf(pedido.status);
    const proximo = ORDEM_STATUS[indice + 1];

    if (!['em_separacao', 'enviado', 'em_rota'].includes(proximo)) {
      continue;
    }

    const atualizacao = {
      $set: {
        status: proximo,
        atualizado_em: agora
      },
      $push: {
        historico_status: {
          status: proximo,
          em: agora,
          descricao: NOMES_STATUS[proximo] + ' (simulação automática).'
        }
      }
    };

    if (proximo === 'em_rota') {
      atualizacao.$unset = {
        proxima_etapa_em: ''
      };
    } else {
      atualizacao.$set.proxima_etapa_em =
        new Date(agora.getTime() + INTERVALO_ETAPA_MS);
    }

    await pedidos.updateOne(
      {
        _id: pedido._id,
        status: pedido.status,
        proxima_etapa_em: { $lte: agora }
      },
      atualizacao
    );
  }
}

// Confirmação de recebimento pelo cliente.
app.post('/api/clientes/pedidos/:codigo/confirmar-entrega', async (req, res) => {
  const usuario = await clienteAutenticado(req);

  if (!usuario) {
    return res.status(401).json({
      erro: 'Entre na sua conta para confirmar o recebimento.'
    });
  }

  const pedido = await pedidos.findOne({
    codigo: String(req.params.codigo || '').trim(),
    cliente_id: usuario._id
  });

  if (!pedido) {
    return res.status(404).json({
      erro: 'Pedido não encontrado na sua conta.'
    });
  }

  if (pedido.status !== 'em_rota') {
    return res.status(400).json({
      erro: 'A confirmação só fica disponível quando o pedido estiver em rota de entrega.'
    });
  }

  const agora = new Date();

  const resultado = await pedidos.updateOne(
    {
      _id: pedido._id,
      status: 'em_rota'
    },
    {
      $set: {
        status: 'entregue',
        atualizado_em: agora,
        entregue_em: agora
      },
      $push: {
        historico_status: {
          status: 'entregue',
          em: agora,
          descricao: 'Recebimento confirmado pelo cliente.'
        }
      }
    }
  );

  if (!resultado.modifiedCount) {
    return res.status(409).json({
      erro: 'O status do pedido mudou. Atualize a página e tente novamente.'
    });
  }

  res.json({
    mensagem: 'Entrega confirmada! Agora você pode avaliar sua compra.',
    status: 'entregue'
  });
});

// Consulta de acompanhamento do pedido.
app.get('/api/pedidos/:codigo', async (req, res) => {
  const codigo = String(req.params.codigo || '').trim();
  const email = String(req.query.email || '').trim().toLowerCase();

  if (!codigo || !email) {
    return res.status(400).json({
      erro: 'Informe o código e o e-mail da compra.'
    });
  }

  const p = await pedidos.findOne({
    codigo,
    'cliente.email': email
  });

  if (!p) {
    return res.status(404).json({
      erro: 'Pedido não encontrado. Confira o código e o e-mail.'
    });
  }

  const status = {
    aguardando_pagamento: 'Aguardando pagamento',
    pago: 'Pagamento confirmado',
    em_separacao: 'Em separação',
    enviado: 'Enviado',
    em_rota: 'Pedido em rota de entrega',
    entregue: 'Entregue',
    cancelado: 'Cancelado'
  };

  const pagamentos = {
    pendente: 'Pendente',
    aprovado: 'Aprovado',
    aprovado_simulado: 'Confirmado (simulação)',
    recusado: 'Recusado',
    estornado: 'Estornado',
    cancelado: 'Cancelado'
  };

  const metodosNome = {
    pix: 'PIX',
    cartao_credito: 'Cartão de crédito',
    boleto: 'Boleto'
  };

  res.json({
    codigo: p.codigo,
    status: status[p.status] || p.status,
    statusPagamento: pagamentos[p.pagamento?.status] || 'Pendente',
    pagamento: metodosNome[p.pagamento?.metodo] || 'Não informado',
    subtotal: p.subtotal,
    frete: p.frete,
    desconto: p.desconto,
    total: p.total,
    prazoEstimado: p.frete_info?.prazo_estimado || 'Não informado',
    historico: p.historico_status || [],
    criadoEm: p.criado_em,
    itens: p.itens || []
  });
});

// Inicialização do servidor.
async function iniciar() {
  const client = new MongoClient(MONGO_URI);

  await client.connect();

  db = client.db(DB_NAME);

  clientes = db.collection('clientes');
  sessoes = db.collection('sessoes');
  produtos = db.collection('produtos');
  categorias = db.collection('categorias');
  pedidos = db.collection('pedidos');
  avaliacoes = db.collection('avaliacoes');
  tokensRecuperacao = db.collection('tokens_recuperacao');

  await prepararBanco();

  await processarEtapasAutomaticas();

  setInterval(() => {
    processarEtapasAutomaticas().catch(e =>
      console.error('Etapas automáticas:', e)
    );
  }, 5000);

  app.listen(PORT, () => {
    console.log(`ByteCoffee rodando na porta ${PORT}`);
  });
}

iniciar().catch(e => {
  console.error(
    'Não foi possível conectar ao MongoDB:',
    e.message
  );

  process.exit(1);
});
