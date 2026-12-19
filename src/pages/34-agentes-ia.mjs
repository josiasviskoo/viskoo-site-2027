import { waPage } from '../site.mjs';
import { hero, pillarBand, features, split, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Agentes IA', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/agentes-ia/',
  priority: 0.8,
  crumb: 'Agentes IA',
  title: 'Agentes de IA para Atendimento e Vendas | Viskoo',
  description: 'Agentes de IA treinados com o DNA do seu negócio para responder, agendar, qualificar leads e apoiar cobranças no WhatsApp e no site, 24 horas por dia.',
  waText: 'Olá! Estou na página Agentes IA e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Agentes IA',
      title: 'Atendimento<br>que não dorme.',
      sub: 'Assistentes treinados com o DNA do seu negócio para responder, agendar, qualificar e cobrar. 24 horas por dia.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Quero meu agente', href: w('quero meu agente de IA') }],
    }),
    pillarBand('03', 'Quem responde primeiro, vende primeiro.'),
    split({
      eyebrow: 'Equipe digital',
      title: 'IA personalizada<br><span class="muted">para a sua operação.</span>',
      body: ['Agentes para WhatsApp, site e rotinas internas, com o tom de voz da sua marca e a base de conhecimento do seu negócio.'],
      bullets: ['<strong>Vendas:</strong> tira dúvidas e explica produtos com raciocínio comercial', '<strong>Agenda:</strong> marca, remarca e organiza compromissos', '<strong>Financeiro:</strong> apoia cobranças, boletos, Pix e consultas', '<strong>Qualificação:</strong> separa curioso de comprador e encaminha ao time'],
      img: '/assets/img/heroes/ia.webp', alt: 'Esfera de luz fluida em tons de laranja', imgFit: 'contain',
    }),
    band({
      kicker: 'Chatbot todo mundo tem.',
      title: 'O que falta é um agente que <span class="ember">conhece o seu negócio</span>.',
      sub: 'Por isso ele aprende a sua oferta e o seu jeito de vender, e passa para uma pessoa quando precisa.',
    }),
    plans({
      tone: 'coal',
      title: 'Equipe digital 24 horas.',
      items: [
        { name: '1 Agente', tag: 'Um atendente que nunca falta.', price: { gated: 'R$ 1.200' }, period: 'pagamento único', cta: pl('1 Agente'), features: ['1 agente configurado e treinado', 'Base de conhecimento do negócio', 'WhatsApp ou site', 'Fluxo de atendimento personalizado'], off: ['Múltiplos agentes', 'Integração com CRM'] },
        { name: 'Multi-agente', featured: true, tag: 'Atendimento, vendas e suporte.', price: { gated: 'R$ 2.500' }, period: 'pagamento único', cta: pl('Multi-agente'), features: ['Até 3 agentes (atendimento, vendas, suporte)', 'Base de conhecimento estratégica', 'Múltiplos canais', 'Qualificação e roteamento de leads', 'Integração com CRM ou planilhas', 'Ajustes por 30 dias'] },
        { name: 'Manutenção', tag: 'Agente sempre afiado.', price: { gated: 'R$ 500' }, period: '/mês', cta: pl('Manutenção'), features: ['Base de conhecimento atualizada', 'Ajustes de fluxo e comportamento', 'Relatório de atendimentos e conversões', 'Suporte técnico'] },
      ],
    }),
    faq({ items: [
      { q: 'O agente substitui minha equipe?', a: 'Não. Ele responde na hora, qualifica e organiza; o fechamento continua com pessoas, agora com leads mais quentes.' },
      { q: 'E se o cliente perguntar algo que o agente não sabe?', a: 'Ele encaminha para um humano, sem inventar resposta.' },
    ] }),
    cta({ title: 'Responda primeiro.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
