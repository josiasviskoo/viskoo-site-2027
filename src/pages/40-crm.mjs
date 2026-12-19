import { waPage } from '../site.mjs';
import { hero, pillarBand, features, split, steps, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Viskoo CRM', x);

export default {
  path: '/crm/',
  priority: 0.7,
  crumb: 'Viskoo CRM',
  title: 'Viskoo CRM: Funil de Vendas com WhatsApp Integrado',
  description: 'CRM com funil Kanban e WhatsApp integrado por lead: etapas personalizáveis, notas, listas, importação e exportação. Nenhum lead esquecido.',
  waText: 'Olá! Estou na página Viskoo CRM e quero conhecer.',
  body: [
    hero({
      eyebrow: 'Viskoo CRM',
      title: 'Nenhum lead<br>esquecido.',
      sub: 'Funil visual e WhatsApp no mesmo lugar. Do primeiro contato ao fechamento, sem planilha e sem memória.',
      ctas: [{ label: 'Quero o Viskoo CRM', href: w('quero o Viskoo CRM') }, { label: 'Ver como funciona', href: '#como-funciona' }],
      img: '/assets/img/heroes/crm.webp', alt: 'Cartões de vidro organizados em colunas com brilho laranja',
    }),
    pillarBand('03', 'Lead sem dono e sem etapa é venda que esfria em silêncio.'),
    features({
      eyebrow: 'O problema',
      title: 'Lead no WhatsApp, na planilha<br><span class="muted">e na memória de alguém.</span>',
      items: [
        { t: 'Leads perdidos', d: 'Entre conversas e planilhas, ninguém sabe em que etapa cada negociação está.' },
        { t: 'Histórico perdido', d: 'Trocou o atendente, perdeu o contexto da conversa.' },
        { t: 'Follow-up esquecido', d: 'Vendas paradas sem ninguém perceber.' },
      ],
    }),
    split({
      tone: 'coal',
      eyebrow: 'Solução',
      title: 'Funil e atendimento<br><span class="muted">no mesmo lugar.</span>',
      body: ['Cadastre o lead, acompanhe a etapa no Kanban e converse direto pelo WhatsApp integrado, sem trocar de ferramenta.'],
      bullets: ['Funil Kanban com etapas personalizáveis', 'Chat integrado com histórico no card', 'Notas por lead e listas por campanha', 'Importar e exportar sem ficar preso'],
      img: '/crm/assets/img/viskoo-crm-kanban.png', alt: 'Funil Kanban do Viskoo CRM', imgFit: 'contain',
    }),
    steps({
      id: 'como-funciona',
      eyebrow: 'Como funciona',
      title: 'Do primeiro contato<br><span class="muted">ao onboarding.</span>',
      items: [
        { t: 'Monte o funil', d: 'Crie sua lista e as etapas do seu processo comercial.' },
        { t: 'Cadastre o lead', d: 'Pelo botão “+ Lead” ou importando uma planilha.' },
        { t: 'Converse', d: 'Direto pelo WhatsApp integrado ao card.' },
        { t: 'Avance a etapa', d: 'Arraste o card conforme a negociação anda.' },
        { t: 'Registre', d: 'Notas e histórico de cada lead, para qualquer atendente.' },
        { t: 'Feche e acompanhe', d: 'Siga o cliente até o onboarding no mesmo funil.' },
      ],
    }),
    features({
      tone: 'coal',
      eyebrow: 'Para quem é',
      title: 'Feito para quem vende conversando.',
      items: [
        { t: 'Times comerciais', d: 'Distribua leads e acompanhe cada negociação.' },
        { t: 'Consultores e serviços', d: 'Contatos, propostas e follow-ups sem planilhas soltas.' },
        { t: 'Lojas e e-commerces', d: 'Atendimento de vendas pelo WhatsApp com visão do funil.' },
      ],
    }),
    band({
      kicker: 'Planilha de contatos todo mundo tem.',
      title: 'O que falta é saber <span class="ember">quem está perto de comprar</span>.',
      sub: 'Por isso cada lead tem dono, etapa e próximo passo, com o WhatsApp no mesmo lugar.',
    }),
    faq({ items: [
      { q: 'Quanto custa?', a: 'Os planos e condições são apresentados na conversa, conforme o tamanho do time. <a href="' + w('quero conhecer planos e condições do CRM') + '">Falar com a equipe</a>.' },
      { q: 'Integra com automações e agentes de IA?', a: 'Sim. Veja <a href="/automacoes/">Automações</a> e <a href="/agentes-ia/">Agentes IA</a>.' },
    ] }),
    cta({ title: 'Funil com visibilidade.', ctas: [{ label: 'Quero o Viskoo CRM', href: w('quero o Viskoo CRM') }] }),
  ].join('\n'),
};
