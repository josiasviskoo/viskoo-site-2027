import { SITE, waPage } from '../site.mjs';
import { hero, pillarBand, steps, plans, faq, cta, split, band } from '../ui.mjs';
const w = (x) => waPage('Site Institucional Express', x);

export default {
  path: '/site-institucional-express/',
  priority: 0.6,
  crumb: 'Site Express',
  title: 'Site Institucional Express em 7 dias úteis | Viskoo',
  description: 'Site institucional profissional no ar em até 7 dias úteis: até 4 seções, identidade da marca, WhatsApp, SEO básico e suporte por 30 dias.',
  waText: 'Olá! Estou na página Site Institucional Express e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Site Express',
      title: 'No ar em<br>7 dias úteis.',
      sub: 'Presença profissional rápida, sem abrir mão de qualidade. Você escolhe o estilo, a gente publica.',
      ctas: [{ label: 'Quero meu site express', href: w('quero meu site express') }, { label: 'Ver o plano', href: '#planos' }],
    }),
    pillarBand('02'),
    steps({
      eyebrow: 'Briefing guiado',
      title: 'Cinco escolhas.<br><span class="muted">Um site pronto.</span>',
      items: [
        { t: 'Modelo', d: 'Institucional direto, premium visual ou comercial objetivo.' },
        { t: 'Cores', d: 'A base de cor que guia botões, destaques e detalhes.' },
        { t: 'Empresa', d: 'Nome, serviços e WhatsApp.' },
        { t: 'Logo', d: 'Sua marca em boa qualidade (PNG, SVG ou JPG).' },
        { t: 'Publicação', d: 'Revisão e site no ar em até 7 dias úteis.' },
      ],
    }),
    band({
      kicker: 'Site feito às pressas tem em todo lugar.',
      title: 'O que falta é sair rápido <span class="ember">e bem posicionado</span>.',
      sub: 'Por isso o Express usa uma estrutura testada e começa pela sua mensagem.',
    }),
    plans({
      tone: 'coal',
      title: 'Site Express. Plano único.',
      items: [
        { name: 'Express', featured: true, badge: 'Plano único', kicker: '7 dias úteis', tag: 'Você envia textos e imagens, nós entregamos publicado.', price: { gated: 'R$ 1.200' }, period: 'pagamento único', cta: { label: 'Quero esse', href: w('quero contratar o Site Express') },
          features: ['Até 4 seções (início, sobre, serviços, contato)', 'Design com a identidade da marca', 'Responsivo', 'Formulário e botão de WhatsApp', 'Google Analytics', 'SEO básico', '1 rodada de revisão', 'Suporte por 30 dias'] },
      ],
    }),
    faq({ items: [
      { q: 'E se eu precisar de mais páginas?', a: 'Veja os planos de <a href="/site/">Sites</a> ou o <a href="/site-ultra-rapido/">Site Ultra Rápido</a> por assinatura.' },
      { q: 'O prazo conta a partir de quando?', a: 'A partir do recebimento completo de textos, imagens e logo.' },
    ] }),
    cta({ title: 'Rápido e profissional.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
