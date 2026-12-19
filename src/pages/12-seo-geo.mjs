import { SITE, waPage } from '../site.mjs';
import { hero, pillarBand, features, split, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('SEO/GEO', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/seo-geo/',
  priority: 0.8,
  crumb: 'SEO/GEO',
  title: 'SEO e GEO: apareça no Google e nas IAs | Viskoo',
  description: 'SEO e GEO para empresas: seja encontrado no Google, no ChatGPT, no Gemini e no Perplexity quando o cliente procura pelo que você vende.',
  waText: 'Olá! Estou na página SEO/GEO e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'SEO · GEO',
      title: 'Seja a resposta.',
      sub: 'Quando o cliente pergunta ao Google ou à IA quem resolve o problema dele, o seu nome precisa aparecer.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Otimizar minha presença', href: w('quero otimizar minha presença') }],
      img: '/assets/img/heroes/seo.webp', alt: 'Lente de vidro sobre um campo de pontos, um deles laranja',
    }),
    pillarBand('02', 'Quem procura e encontra você já chega com intenção de compra.'),
    features({
      eyebrow: 'Busca orgânica e IA',
      title: 'Conteúdo com arquitetura.<br><span class="muted">Não conteúdo por volume.</span>',
      items: [
        { t: 'SEO', d: 'Páginas preparadas para ranquear e converter, com estrutura técnica e intenção de busca.' },
        { t: 'GEO', d: 'Conteúdo pensado para ser citado nas respostas do ChatGPT, Gemini e Perplexity.' },
        { t: 'Autoridade', d: 'Serviços, provas e diferenciais claros para quem pesquisa e para quem ranqueia.' },
      ],
    }),
    split({
      tone: 'coal',
      eyebrow: 'Por que agora',
      title: 'A busca mudou.<br><span class="muted">O cliente pergunta para a IA.</span>',
      body: ['Cada vez mais decisões começam numa conversa com uma inteligência artificial. Ela cita quem tem conteúdo claro, estruturado e confiável. SEO clássico + GEO garantem presença nos dois mundos.'],
      bullets: ['Schema e dados estruturados', 'Páginas por intenção de busca', 'Arquivo llms.txt e conteúdo extraível', 'Monitoramento de posição'],
      img: '/site/assets/img/google-viskoo-seo-organico.png', alt: 'Resultado de busca no Google',
      ctas: [{ label: 'Ver o mapa de ofertas', href: '/seo-geo/ofertas/' }],
      imgFit: 'contain',
    }),
    band({
      kicker: 'Site no Google todo mundo tem.',
      title: 'O que falta é ser <span class="ember">a resposta escolhida</span>.',
      sub: 'Por isso a gente organiza o seu conteúdo para o Google e as IAs entenderem quem você é e para quem.',
    }),
    plans({
      title: 'Seja encontrado no Google e nas IAs.',
      sub: 'Mínimo de 3 meses: SEO é construção, não interruptor.',
      items: [
        { name: 'SEO Local', tag: 'Para dominar a sua cidade.', price: { gated: 'R$ 700' }, period: '/mês', cta: pl('SEO Local'), features: ['SEO técnico e on-page completo', 'Google Search Console configurado', '2 artigos por mês', 'Palavras-chave locais', 'Relatório mensal de posição'], off: ['GEO (otimização para IA)', 'Link building'] },
        { name: 'Regional + GEO', featured: true, tag: 'Google e IAs, na sua região.', price: { gated: 'R$ 1.400' }, period: '/mês', cta: pl('Regional + GEO'), features: ['SEO técnico completo + monitoramento', 'GEO para ChatGPT, Gemini e Perplexity', '4 artigos por mês com foco em autoridade', 'Link building local e regional', 'Relatório quinzenal', 'Reunião mensal de estratégia'] },
        { name: 'Nacional', tag: 'Autoridade no país inteiro.', price: { gated: 'R$ 2.500' }, period: '/mês', cta: pl('Nacional'), features: ['SEO avançado e auditoria mensal', 'GEO avançado em todas as IAs', '8 artigos por mês + conteúdo pilar', 'Link building nacional', 'Relatório semanal', '2 reuniões mensais', 'Auditoria de concorrência'] },
      ],
    }),
    faq({ tone: 'coal', items: [
      { q: 'O que é GEO?', a: 'Generative Engine Optimization: organizar conteúdo e sinais para que ferramentas de IA entendam e citem a sua empresa nas respostas.' },
      { q: 'Em quanto tempo aparece resultado?', a: 'Ajustes técnicos têm efeito em semanas; autoridade se constrói em meses. Por isso o mínimo é de 3 meses, com relatório de posição desde o primeiro.' },
      { q: 'Preciso ter site?', a: 'Sim, o SEO trabalha sobre páginas. Se ainda não tem, veja <a href="/site/">Sites</a> ou <a href="/site-ultra-rapido/">Site Ultra Rápido</a>.' },
    ] }),
    cta({ title: 'Seja encontrado.', sub: 'Quando o cliente procura, quem aparece leva.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};
