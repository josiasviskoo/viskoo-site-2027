import { waPage } from '../site.mjs';
import { hero, pillarBand, features, split, steps, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Viskoo Dashboard', x);
const BUY = 'https://pay.kiwify.com.br/gAYDjbG';

export default {
  path: '/dashboard/',
  priority: 0.7,
  crumb: 'Viskoo Dashboard',
  title: 'Viskoo Dashboard: Plugin WordPress para Relatórios de Tráfego Pago',
  description: 'Dashboards profissionais de tráfego pago por cliente, dentro do WordPress, com links públicos que expiram. R$ 19,90/mês.',
  waText: 'Olá! Estou na página Viskoo Dashboard e gostaria de tirar dúvidas.',
  body: [
    hero({
      eyebrow: 'Viskoo Dashboard · Plugin WordPress',
      title: 'Relatório que<br>o cliente entende.',
      sub: 'Dashboards de tráfego pago por cliente, editados no WordPress e compartilhados por link que expira. Sem planilha, sem PDF confuso.',
      ctas: [{ label: 'Assinar por R$ 19,90/mês', href: BUY }, { label: 'Ver como funciona', href: '#como-funciona' }],
      img: '/assets/img/heroes/dashboard.webp', alt: 'Painéis de vidro com gráfico de barras ascendente',
    }),
    pillarBand('05', 'Resultado bem apresentado aumenta a percepção de valor e a renovação de contrato.'),
    split({
      eyebrow: 'Na prática',
      title: 'Funil, KPIs e performance<br><span class="muted">em uma tela.</span>',
      body: ['O mesmo painel que a Viskoo usa com os próprios clientes: impressões, alcance, cliques, resultados, investimento, custo por lead e performance diária.'],
      bullets: ['Dashboards individuais por cliente', 'Links públicos com expiração', 'Edição rápida em modo administrador', 'Instalação direta no WordPress'],
      img: '/assets/img/dashboard-2026-01.png', alt: 'Dashboard Viskoo com funil e KPIs', imgFit: 'contain',
    }),
    features({
      tone: 'coal', cols: 4,
      eyebrow: 'Recursos',
      title: 'Feito para quem mostra<br><span class="muted">resultado toda semana.</span>',
      items: [
        { t: 'Clientes', d: 'Uma área por cliente, relatórios organizados.' },
        { t: 'Cards de funil', d: 'Impressões, cliques, resultados, CPL e taxa geral.' },
        { t: 'Top palavras', d: 'Palavras-chave com cliques, CTR e custo.' },
        { t: 'Links com expiração', d: 'Validade definida; expirou, parou de funcionar.' },
      ],
    }),
    steps({
      id: 'como-funciona',
      eyebrow: 'Como funciona',
      title: 'Do WordPress para o cliente.',
      items: [
        { t: 'Instale o plugin', d: 'Direto no seu WordPress.' },
        { t: 'Crie o cliente', d: 'E os relatórios por período.' },
        { t: 'Atualize os dados', d: 'Em modo administrador, direto na dashboard.' },
        { t: 'Compartilhe o link', d: 'O cliente vê só o painel, sem acesso ao WordPress.' },
      ],
    }),
    band({
      kicker: 'Relatório todo mundo manda.',
      title: 'O que falta é o cliente <span class="ember">entender o resultado</span>.',
      sub: 'Por isso o painel mostra o que importa na língua do dono do negócio, com a marca da sua agência.',
    }),
    plans({
      tone: 'coal',
      title: 'Um plano. Tudo incluso.',
      gatedNote: false,
      items: [
        { name: 'Viskoo Dashboard', featured: true, badge: 'Assinatura', tag: 'Para agências, gestores de tráfego e consultores.', price: 'R$ 19,90', period: '/mês', cta: { label: 'Assinar agora', href: BUY },
          features: ['Dashboards ilimitados por cliente', 'Links públicos com expiração', 'Funil, KPIs, performance diária e top palavras', 'Modo administrador', 'Atualizações do plugin'] },
      ],
    }),
    faq({ items: [
      { q: 'Preciso de WordPress?', a: 'Sim, é um plugin WordPress. Se ainda não tem, a <a href="/hospedagem-web/">hospedagem Viskoo</a> resolve.' },
      { q: 'O cliente acessa meu painel?', a: 'Não. Ele recebe apenas o link público da dashboard, que pode expirar.' },
    ] }),
    cta({ title: 'Mostre o resultado.', ctas: [{ label: 'Assinar o Viskoo Dashboard', href: BUY }, { label: 'Tirar dúvidas', href: w('quero tirar dúvidas') }] }),
  ].join('\n'),
};
