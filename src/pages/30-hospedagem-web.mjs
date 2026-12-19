import { SITE, waPage, YEARS, yrs } from '../site.mjs';
import { hero, stats, features, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Hospedagem Web', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });
const base = ['Painel Viskoo incluso', 'E-mails ilimitados', 'SSL gratuito', 'Suporte técnico especializado', 'Backups automáticos'];

export default {
  path: '/hospedagem-web/',
  priority: 0.6,
  crumb: 'Hospedagem Web',
  title: 'Hospedagem Web Rápida com Suporte Direto | Viskoo',
  description: `Hospedagem para sites e sistemas com SSD, SSL, e-mails ilimitados, backups automáticos e suporte de quem tem mais de ${YEARS} anos de experiência. A partir de R$ 79/mês.`,
  waText: 'Olá! Estou na página Hospedagem Web e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Hospedagem Web',
      title: 'No ar. Sempre.',
      sub: 'Site fora do ar é venda perdida. Servidor rápido, sem dividir espaço com sites ruins, e suporte de verdade.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Falar sobre hospedagem', href: w('quero falar sobre hospedagem') }],
      img: '/assets/img/heroes/hospedagem.webp', alt: 'Servidores de vidro empilhados com luzes laranja',
    }),
    stats({ items: ['anos', 'clientes', { count: 24, suffix: '/7', label: 'monitoramento e backups automáticos' }] }),
    features({
      eyebrow: 'Agência pequena, qualidade de grande',
      title: 'Infraestrutura com<br><span class="muted">quem entende de solução.</span>',
      items: [
        { t: 'Experiência', d: `Mais de ${yrs()} anos tratando cada chamado como solução, não como ticket.` },
        { t: 'Painel ou suporte', d: 'Gerencie pelo painel ou peça para a gente fazer por você.' },
        { t: 'Suporte especializado', d: 'Equipe treinada em cada produto, com canal direto.' },
      ],
    }),
    band({
      kicker: 'Hospedagem barata tem em todo lugar.',
      title: 'O que falta é <span class="ember">alguém que atende</span> quando o site cai.',
      sub: 'Por isso o suporte é direto, com gente que conhece o seu site pelo nome.',
    }),
    plans({
      tone: 'coal',
      title: 'Hospedagem rápida com suporte direto.',
      sub: 'Renovação mensal.',
      gatedNote: false,
      items: [
        { name: 'Starter', kicker: '15 GB SSD', price: 'R$ 79', period: '/mês', cta: pl('Starter'), features: base },
        { name: 'Plus', kicker: '60 GB SSD', featured: true, price: 'R$ 119', period: '/mês', cta: pl('Plus'), features: base },
        { name: 'Pro', kicker: '80 GB SSD', price: 'R$ 149', period: '/mês', cta: pl('Pro'), features: base },
      ],
    }),
    faq({ items: [
      { q: 'Vocês migram meu site atual?', a: 'Sim. Fale com o suporte e organizamos a migração com você.' },
      { q: 'Prefere um site que não depende de servidor tradicional?', a: 'Conheça o <a href="/site-ultra-rapido/">Site Ultra Rápido</a>, servido de CDN global.' },
    ] }),
    cta({ title: 'Seu site no ar.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
