import { SITE, wa, SERVICES } from '../site.mjs';
import { hero, linkCards, stats, cta, band } from '../ui.mjs';

const groups = [
  ['Método', 'O método'],
  ['Atrair', 'Atrair: ser encontrado e lembrado'],
  ['Converter', 'Converter: transformar visita em contato'],
  ['Escalar', 'Escalar: vender mais sem inchar a equipe'],
  ['Marca', 'Marca e estrutura'],
  ['Agências', 'Para agências e criadores'],
];

export default {
  path: '/produtos/',
  priority: 0.9,
  crumb: 'Serviços',
  title: 'Serviços e ferramentas | Viskoo',
  description: 'Todos os serviços da Viskoo organizados pelo resultado que entregam: atrair, converter, escalar e fortalecer a marca. Tráfego pago, SEO/GEO, sites, CRM, agentes de IA e mais.',
  waText: 'Olá! Estou na página de Serviços e quero saber por onde começar.',
  body: [
    hero({
      eyebrow: 'Serviços',
      title: 'Ferramentas a serviço<br>do resultado.',
      sub: 'Não vendemos site, anúncio ou CRM. Vendemos cliente chegando. Cada ferramenta entra quando o seu resultado precisa dela.',
      ctas: [{ label: 'Descobrir por onde começar', href: wa('Olá! Quero descobrir por onde começar com a Viskoo.') }, { label: 'Montar orçamento', href: '/calculadora/' }],
    }),
    stats({ items: ['anos', 'milhoes', 'clientes'] }),
    linkCards({
      title: 'Escolha pelo que você<br><span class="muted">precisa resolver.</span>',
      groups: groups.map(([g, label]) => ({ label, items: SERVICES.filter((s) => s.group === g) })),
    }),
    band({
      kicker: 'Ferramenta todo mundo vende.',
      title: 'O que falta é saber <span class="ember">qual delas o seu resultado pede</span>.',
      sub: 'Por isso tudo começa pelo diagnóstico, e a ferramenta entra só quando faz sentido.',
    }),
    cta({ kicker: 'Não sabe qual peça falta?', title: 'O diagnóstico mostra.', ctas: [{ label: 'Agendar diagnóstico', href: SITE.calendar }, { label: 'Montar orçamento', href: '/calculadora/' }] }),
  ].join('\n'),
};
