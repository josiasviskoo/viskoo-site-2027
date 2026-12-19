import { waPage } from '../site.mjs';
import { hero, features, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Apps', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/apps/',
  priority: 0.6,
  crumb: 'Apps',
  title: 'Apps e Soluções Digitais para Empresas | Viskoo',
  description: 'Aplicativos e ferramentas sob medida para automatizar, vender e fidelizar clientes. Do MVP em até 60 dias ao produto completo.',
  waText: 'Olá! Estou na página Apps e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Apps',
      title: 'Seu cliente com você<br>no bolso.',
      sub: 'Apps e ferramentas sob medida para simplificar atendimento, operação e venda.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Planejar um app', href: w('quero planejar um app') }],
      img: '/assets/img/heroes/apps.webp', alt: 'Smartphone de vidro com blocos de luz na tela',
    }),
    features({
      eyebrow: 'Produto digital',
      title: 'Resolve problema real.<br><span class="muted">Não é app por vaidade.</span>',
      items: [
        { t: 'Atendimento', d: 'Canais e recursos para facilitar pedidos e solicitações.' },
        { t: 'Operação', d: 'Fluxos internos mais organizados e acessíveis à equipe.' },
        { t: 'Venda', d: 'Catálogo, pedido e relacionamento na mão do cliente.' },
      ],
    }),
    band({
      kicker: 'Ideia de app todo mundo tem.',
      title: 'O que falta é um app que <span class="ember">as pessoas usam</span>.',
      sub: 'Por isso a gente começa pelo menor produto que resolve o problema e cresce com dado real.',
    }),
    plans({
      tone: 'coal',
      title: 'Seu negócio com um app próprio.',
      items: [
        { name: 'MVP', featured: true, tag: 'Valide rápido, com o essencial.', price: { gated: 'R$ 5.000' }, period: 'pagamento único', cta: pl('MVP'), features: ['Escopo definido em conjunto', 'Design UI/UX das telas principais', 'Funcionalidades essenciais', 'Entrega em até 60 dias', 'Suporte por 30 dias', 'Código-fonte entregue'] },
        { name: 'Produto Completo', tag: 'Para escalar a operação.', price: { gated: 'R$ 12.000+' }, period: 'sob escopo', cta: pl('Produto Completo'), features: ['Funcionalidades avançadas', 'Integrações com APIs', 'Painel administrativo', 'Design system completo', 'Suporte pós-entrega', 'Cronograma definido em reunião'] },
      ],
      note: 'O valor final do Produto Completo depende do escopo levantado em reunião.',
    }),
    faq({ items: [{ q: 'O código é meu?', a: 'Sim. No MVP o código-fonte é entregue.' }] }),
    cta({ title: 'Do rascunho ao app.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
