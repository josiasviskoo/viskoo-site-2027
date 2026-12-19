import { SITE, waPage } from '../site.mjs';
import { hero, pillarBand, features, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('UI/UX', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/ui-ux/',
  priority: 0.6,
  crumb: 'UI/UX',
  title: 'Design UI/UX para Apps, Sites e Sistemas | Viskoo',
  description: 'Auditoria UX, redesign e design de produto digital: telas e fluxos que reduzem atrito, aumentam conversão e melhoram a percepção do seu produto.',
  waText: 'Olá! Estou na página UI/UX e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'UI/UX',
      title: 'Menos atrito.<br>Mais ação.',
      sub: 'Interfaces que ajudam pessoas a decidir. Cada clique a menos é uma conversão a mais.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Melhorar minha experiência', href: w('quero melhorar a experiência do meu produto') }],
    }),
    pillarBand('03'),
    features({
      eyebrow: 'Experiência',
      title: 'Clareza visual.<br><span class="muted">Uso simples.</span>',
      items: [
        { t: 'Fluxos', d: 'Caminhos mais naturais para as tarefas que importam.' },
        { t: 'Interface', d: 'Telas organizadas, consistentes e fáceis de entender.' },
        { t: 'Conversão', d: 'Menos atrito entre a intenção e a ação.' },
      ],
    }),
    band({
      kicker: 'Tela bonita qualquer um desenha.',
      title: 'O que falta é uma tela que <span class="ember">facilita a decisão</span>.',
      sub: 'Por isso o design começa no que o usuário precisa fazer, e só depois no visual.',
    }),
    plans({
      tone: 'coal',
      title: 'Design que ajuda a decidir.',
      sub: 'Pagamento único.',
      items: [
        { name: 'Auditoria UX', kicker: '7 dias úteis', tag: 'Descubra o que trava o seu produto.', price: { gated: 'R$ 1.200' }, period: 'pagamento único', cta: pl('Auditoria UX'), features: ['Análise completa da interface', 'Problemas priorizados', 'Sugestões acionáveis', 'PDF visual e detalhado'], off: ['Redesign de telas', 'Protótipo navegável'] },
        { name: 'Redesign', featured: true, tag: 'Da auditoria ao protótipo.', price: { gated: 'R$ 3.000' }, period: 'pagamento único', cta: pl('Redesign'), features: ['Auditoria UX inclusa', 'Redesign das telas principais', 'Protótipo navegável no Figma', 'Design system básico', '2 rodadas de revisão', 'Handoff para desenvolvimento'] },
        { name: 'Produto Digital', tag: 'O produto inteiro, do zero.', price: { gated: 'R$ 6.000' }, period: 'pagamento único', cta: pl('Produto Digital'), features: ['UX research e discovery', 'Fluxos completos mapeados', 'Todas as telas do produto', 'Design system documentado', 'Protótipo de alta fidelidade', 'Handoff com acompanhamento'] },
      ],
    }),
    faq({ items: [
      { q: 'Vocês também desenvolvem?', a: 'Sim. Veja <a href="/apps/">Apps</a> e <a href="/site/">Sites</a>.' },
    ] }),
    cta({ title: 'Decisão mais fácil.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
