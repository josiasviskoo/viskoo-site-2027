import { SITE, waPage, PROOFS } from '../site.mjs';
import { hero, pillarBand, features, steps, compare, plans, stats, faq, cta, founder, band } from '../ui.mjs';
const w = (x) => waPage('Site Ultra Rápido', x);

export default {
  path: '/site-ultra-rapido/',
  priority: 0.8,
  crumb: 'Site Ultra Rápido',
  title: 'Site Ultra Rápido por Assinatura | Viskoo',
  description: 'Site que carrega em menos de 1 segundo, servido de CDN global, sem plugin para invadir. Assinatura a partir de R$ 97/mês, sem fidelidade.',
  waText: 'Olá! Estou na página Site Ultra Rápido e gostaria de tirar dúvidas.',
  body: [
    hero({
      eyebrow: 'Site Ultra Rápido',
      title: 'Carrega antes<br>do clique.',
      sub: 'Montado do jeito certo e servido de uma rede global. Cada página já chega pronta. Visita que não espera, não vai embora.',
      ctas: [{ label: 'Ver planos e assinar', href: '#planos' }, { label: 'Tirar dúvidas', href: w('quero tirar dúvidas') }],
      img: '/assets/img/heroes/velocidade.webp', alt: 'Túnel de vidro com feixes de luz em alta velocidade',
      note: 'A partir de R$ 97/mês · cancela quando quiser, sem multa',
    }),
    stats({ items: [{ count: 1, prefix: '< ', suffix: 's', label: 'tempo de carregamento típico' }, 'clientes', { count: 0, label: 'plugins para invadir ou atualizar' }] }),
    pillarBand('02', 'Cada segundo de espera é um cliente que desiste antes de ver a oferta.'),
    features({
      eyebrow: 'O que te faz perder visita',
      title: 'Site lento não recebe reclamação.<br><span class="muted">A pessoa só sai.</span>',
      sub: 'WordPress, plugins, banco de dados e construtores carregam um sistema inteiro para mostrar um texto e uma foto. Até sites feitos com IA saem pesados e parecidos.',
      items: [
        { k: 'Velocidade', t: 'Cada segundo custa visita', d: 'Quem espera no celular, com internet ruim, desiste antes de ver o conteúdo.' },
        { k: 'Segurança', t: 'Plugin é porta aberta', d: 'Cada plugin desatualizado é um ponto de invasão. Aqui essa porta não existe.' },
        { k: 'Ranking', t: 'O Google mede velocidade', d: 'Carregamento é fator direto de posição. Conteúdo bom não compensa site lento.' },
      ],
    }),
    steps({
      tone: 'coal',
      eyebrow: 'Por que é mais rápido',
      title: 'Pronto antes do clique.',
      items: [
        { t: 'Página já pronta', d: 'Nada é montado na hora do acesso. Isso sozinho resolve a maior causa de lentidão.' },
        { t: 'CDN global', d: 'Seu site replicado pelo mundo, sempre carregando do ponto mais perto do visitante.' },
        { t: 'Código e imagens enxutos', d: 'Tudo comprimido, sem o excesso que temas de WordPress carregam escondido.' },
      ],
    }),
    compare({
      title: 'Site Ultra × tradicional.',
      cols: ['WordPress', 'Site Ultra'],
      rows: [
        ['Velocidade', 'Depende de plugin', 'Ultra rápido'],
        ['Risco de invasão por plugin', 'Existe', 'Não existe'],
        ['Atualização constante', 'Sim', 'Não'],
        ['Custo de hospedagem', 'Mais alto', 'Mais baixo'],
        ['Pico de acesso', 'Pode travar', 'Aguenta'],
      ],
    }),
    band({
      kicker: 'Site no ar todo mundo tem.',
      title: 'O que falta é um site que <span class="ember">abre antes do cliente desistir</span>.',
      sub: 'Por isso a velocidade vem por padrão, com hospedagem e ajustes inclusos.',
    }),
    plans({
      tone: 'coal',
      title: 'Escolha o seu nível.',
      sub: 'Todos rodam na mesma estrutura ultra rápida. Assinatura ativa logo após o pagamento.',
      gatedNote: false,
      items: [
        { name: 'Ultra Básico', tag: 'Presença rápida e segura.', price: 'R$ 97', period: '/mês', cta: { label: 'Quero esse', href: 'https://pay.kiwify.com.br/eyClQGi' }, features: ['Site de até 3 páginas', 'Serve para landing e página de vendas', 'Hospedagem em CDN global', 'Certificado de segurança', 'Monitoramento de disponibilidade', '1º mês com diagnóstico de velocidade'] },
        { name: 'Ultra Plus', featured: true, badge: 'Mais escolhido', tag: 'Institucional completo e rápido.', price: 'R$ 197', period: '/mês', cta: { label: 'Quero esse', href: 'https://pay.kiwify.com.br/iYv6rko' }, features: ['Site de até 8 páginas', 'Tudo do Ultra Básico', 'Atualização de conteúdo sazonal', '1º mês com diagnóstico de velocidade'] },
        { name: 'Ultra Prioritário', tag: 'Para quem vende pelo site todo dia.', price: 'R$ 297', period: '/mês', cta: { label: 'Quero esse', href: 'https://pay.kiwify.com.br/yUZGP38' }, features: ['Tudo do Ultra Plus', 'Atualização de conteúdo todo mês', 'Atendimento prioritário', 'Otimização contínua de performance', 'Canal direto para urgências'] },
      ],
      note: 'O site é construído e hospedado pela Viskoo enquanto a assinatura estiver ativa.',
    }),
    founder({ tone: '', title: 'Mesma estrutura que já roda<br><span class="muted">mais de 100 clientes.</span>', body: ['Não é tecnologia sendo testada. É a base que hoje sustenta a hospedagem de mais de 100 clientes ativos da Viskoo. Eu, Josias, acompanho de perto cada site que vai ao ar.'] }),
    faq({ tone: 'coal', items: [
      { q: 'Por que carrega mais rápido que WordPress?', a: 'Porque a página já é entregue pronta, sem ser montada na hora do acesso. É a diferença entre entregar algo pronto e montar na hora.' },
      { q: 'Dá para ter formulário e blog?', a: 'Sim, os dois funcionam normalmente, sem perder velocidade.' },
      { q: 'Já tenho um site em WordPress.', a: 'A gente migra o conteúdo. O visual pode ficar igual ou ser refeito, você decide.' },
      { q: 'Posso cancelar quando quiser?', a: 'Sim, é assinatura mensal sem fidelidade. Importante: o site fica hospedado pela Viskoo enquanto a assinatura estiver ativa; se cancelar, ele sai do ar.' },
      { q: 'Preciso saber programar para pedir alterações?', a: 'Não. Você pede o que precisa mudar e a gente ajusta dentro do plano.' },
    ] }),
    cta({ title: 'Na velocidade certa.', sub: 'Sem formulário longo, sem espera.', ctas: [{ label: 'Ver planos e assinar', href: '#planos' }, { label: 'Tirar dúvidas no WhatsApp', href: w('quero tirar dúvidas') }] }),
  ].join('\n'),
};
