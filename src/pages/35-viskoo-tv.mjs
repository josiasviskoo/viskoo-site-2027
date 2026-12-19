import { waPage } from '../site.mjs';
import { hero, pillarBand, features, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Viskoo TV', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/viskoo-tv/',
  priority: 0.6,
  crumb: 'Viskoo TV',
  title: 'Viskoo TV: TV Corporativa e Comunicação Visual | Viskoo',
  description: 'TV corporativa gerenciada remotamente para destacar ofertas, avisos e posicionamento no ponto físico, em recepções e salas de espera.',
  waText: 'Olá! Estou na página Viskoo TV e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Viskoo TV',
      title: 'Vendendo dentro<br>da sua loja.',
      sub: 'Quem está esperando está olhando. Ofertas, avisos e posicionamento nas telas do seu espaço, atualizados remotamente.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Conhecer a Viskoo TV', href: w('quero conhecer a Viskoo TV') }],
      img: '/assets/img/heroes/tv.webp', alt: 'Tela fina de vidro com gradiente laranja',
    }),
    pillarBand('03', 'No ponto físico, a decisão acontece ali. A tela certa empurra o “vou levar”.'),
    features({
      eyebrow: 'Comunicação visual',
      title: 'Conteúdo certo,<br><span class="muted">no lugar certo.</span>',
      items: [
        { t: 'Ofertas', d: 'Destaque produtos, campanhas e novidades no momento da compra.' },
        { t: 'Ambiente', d: 'Telas que reforçam a experiência e a percepção da marca.' },
        { t: 'Rotina', d: 'Atualização remota, sem pen drive e sem ninguém mexer na TV.' },
      ],
    }),
    band({
      kicker: 'TV na parede todo mundo tem.',
      title: 'O que falta é uma tela que <span class="ember">vende enquanto o cliente espera</span>.',
      sub: 'Por isso a programação é pensada como campanha: oferta, prova e chamada.',
    }),
    plans({
      tone: 'coal',
      title: 'Sua marca em cartaz.',
      items: [
        { name: 'Starter', kicker: '1 tela', price: { gated: 'R$ 250' }, period: '/mês', cta: pl('Starter'), features: ['1 tela gerenciada remotamente', 'Conteúdo atualizado todo mês', 'Layout e peças personalizados', 'Suporte remoto'], off: ['Múltiplas telas', 'Vídeo e motion'] },
        { name: 'Plus', kicker: 'Até 3 telas', featured: true, price: { gated: 'R$ 450' }, period: '/mês', cta: pl('Plus'), features: ['Até 3 telas', 'Atualização quinzenal', 'Agendamento de exibição', 'Alinhamento mensal de campanhas', 'Suporte prioritário'] },
        { name: 'Pro', kicker: 'Telas ilimitadas', price: { gated: 'R$ 700' }, period: '/mês', cta: pl('Pro'), features: ['Telas ilimitadas', 'Atualização semanal', 'Vídeo e motion gráfico', 'Estratégia por setor e por tela', 'Suporte com SLA', 'Reunião mensal'] },
      ],
    }),
    faq({ items: [{ q: 'Preciso comprar equipamento especial?', a: 'Normalmente basta uma TV com acesso à internet. Avaliamos o seu espaço antes de começar.' }] }),
    cta({ title: 'Sua marca em cartaz.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
