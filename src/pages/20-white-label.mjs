import { SITE, wa } from '../site.mjs';
import { hero, stats, features, split, steps, compare, cases, faq, cta, founder, band } from '../ui.mjs';
const w = (x = 'quero saber mais sobre o modelo White Label') => wa(`Olá! Tenho uma agência e ${x}.`);

export default {
  path: '/white-label/',
  priority: 0.8,
  crumb: 'White Label',
  title: 'Marketing White Label para Agências com IA | Viskoo',
  description: 'Sua agência vende com a própria marca e a Viskoo entrega: criativos e vídeos com IA, sites, landing pages, infraestrutura, tráfego pago e análise de performance.',
  waText: 'Olá! Tenho uma agência e quero saber mais sobre o modelo White Label.',
  body: [
    hero({
      eyebrow: 'Para agências · White Label',
      title: 'Sua marca na frente.<br>A Viskoo na entrega.',
      sub: 'Venda mais sem inchar a equipe. Produção com IA, tráfego e análise de performance entregues com a identidade da sua agência.',
      ctas: [{ label: 'Quero ser parceiro', href: w() }, { label: 'Ver como funciona', href: '#como-funciona' }],
      img: '/assets/img/heroes/whitelabel.webp', alt: 'Dois cartões de vidro, o da frente com brilho laranja',
    }),
    stats({ items: ['milhoes', 'anos', 'clientes'] }),
    features({
      eyebrow: 'O que é white label',
      title: 'Você vende com a sua marca.<br><span class="muted">Eu produzo e opero por trás.</span>',
      sub: 'O cliente final só enxerga a sua agência. A Viskoo é o time de produção, tráfego e estratégia que você não precisa contratar.',
      items: [
        { t: '100% com a sua marca', d: 'Materiais, relatórios, apresentações e reuniões com a sua identidade. Nada leva o nome Viskoo.' },
        { t: 'Alta qualidade com IA', d: 'IA na produção, nos testes e na análise: mais variações, mais velocidade, acabamento profissional.' },
        { t: 'Foco em performance', d: 'Tráfego e análise de resultados para o seu cliente enxergar retorno, não só entregas.' },
      ],
    }),
    features({
      tone: 'coal',
      eyebrow: 'O que entrego para a sua agência',
      title: 'Do criativo à análise.',
      sub: 'Contrate a estrutura inteira ou só a parte que falta no seu time.',
      items: [
        { k: '01', t: 'Criativos com IA', d: 'Estáticos, carrosséis e variações para anúncios e redes, com direção estratégica.' },
        { k: '02', t: 'Vídeos e roteiros', d: 'Roteiros de anúncio, reels e VSLs editados com IA, prontos para campanha.' },
        { k: '03', t: 'Sites e landing pages', d: 'Páginas rápidas, com SEO e GEO, pensadas para converter.' },
        { k: '04', t: 'Infraestrutura', d: 'Domínio, hospedagem, pixel, tags, conversões, CRM e automações configurados.' },
        { k: '05', t: 'Tráfego pago', d: 'Meta Ads e Google Ads com otimização contínua, testes A/B e controle de custo por resultado.' },
        { k: '06', t: 'Análise de resultados', d: 'Dashboards e relatórios com a sua marca e próximos passos claros.' },
      ],
    }),
    split({
      eyebrow: 'Parte do seu time',
      title: 'Reunião com o cliente?<br><span class="muted">Eu entro com a sua marca.</span>',
      body: ['Quando o projeto pede, participo da reunião online com o fundo de vídeo da sua agência. Apresento estratégia, resultados e próximos passos como especialista do seu time.', 'O cliente recebe atendimento de especialista. Sua agência mantém o relacionamento, o contrato e a marca.'],
      img: '/assets/img/imagem-video-conferencia.png', alt: 'Reunião online com painel de performance', imgFit: 'contain',
    }),
    compare({
      tone: 'coal',
      title: 'A IA mudou a conta das agências.',
      sub: 'Designer, editor, gestor de tráfego, dev e analista custam caro e demoram. Um parceiro white label com IA escala sem aumentar a folha.',
      cols: ['Equipe interna tradicional', 'White label Viskoo com IA'],
      rows: [
        ['Custo', 'Vários salários e encargos', 'Por projeto ou mensal, sem vínculo'],
        ['Início', 'Semanas para contratar e treinar', 'Logo após o briefing'],
        ['Capacidade', 'Limitada ao tamanho do time', 'Escala conforme você vende'],
        ['Produção', 'Manual, poucas variações', 'IA gera variações e acelera testes'],
        ['Especialistas', 'Um para cada etapa', 'Estrutura completa, um parceiro'],
      ],
    }),
    steps({
      id: 'como-funciona',
      eyebrow: 'Passo a passo',
      title: 'Como funciona a parceria.',
      items: [
        { t: 'Alinhamento', d: 'Sua agência, seus clientes, padrões de marca e o que você quer revender.' },
        { t: 'Briefing do cliente', d: 'Você envia o briefing ou eu participo da reunião com a sua marca.' },
        { t: 'Produção com IA', d: 'Criativos, vídeos, páginas, infraestrutura e campanhas aprovados com você.' },
        { t: 'Performance e relatório', d: 'Otimização contínua e relatório pronto para o cliente, com a sua marca.' },
      ],
    }),
    cases({ title: 'Experiência que a sua agência<br><span class="muted">pode revender.</span>' }),
    features({
      eyebrow: 'Para quem é',
      title: 'Feito para agências que querem crescer.',
      items: [
        { t: 'Agências de marketing digital', d: 'Que vendem bem e precisam de capacidade de produção e tráfego para atender mais clientes.' },
        { t: 'Agências de publicidade e social', d: 'Que querem incluir sites, tráfego e performance no portfólio sem contratar.' },
        { t: 'Consultores e freelancers', d: 'Que fecham projetos maiores e precisam de um parceiro técnico confiável.' },
      ],
    }),
    band({
      kicker: 'Fornecedor barato tem em todo canto.',
      title: 'O que falta é um parceiro que <span class="ember">segura a sua entrega</span>.',
      sub: 'Por isso a Viskoo trabalha com a sua marca, no seu prazo, como parte do seu time.',
    }),
    faq({ tone: 'coal', items: [
      { q: 'Meu cliente vai saber que a Viskoo faz o trabalho?', a: 'Não. Materiais, relatórios e reuniões usam a marca da sua agência.' },
      { q: 'Quais serviços posso revender?', a: 'Criativos estáticos e em vídeo, roteiros, sites, landing pages, infraestrutura (domínio, hospedagem, pixel, tags e automações), tráfego pago em Meta e Google e análise de performance.' },
      { q: 'Existe contrato de confidencialidade?', a: 'Sim. A parceria pode ser formalizada com NDA e regra de não abordagem direta aos clientes da agência.' },
      { q: 'Tem plano específico de tráfego para parceiros?', a: 'Sim, de 1 a 10 clientes. Veja os <a href="/anuncios/#planos">planos para parceiros</a>.' },
    ] }),
    cta({ kicker: 'Sua agência vende.', title: 'Eu entrego com a sua marca.', ctas: [{ label: 'Quero ser parceiro', href: w() }, { label: 'Agendar conversa', href: SITE.calendar }] }),
  ].join('\n'),
};
