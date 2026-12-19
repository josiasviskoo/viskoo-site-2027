import { SITE, waPage, wa } from '../site.mjs';
import { hero, pillarBand, features, steps, split, plans, compare, faq, cta, proofs, stats, band } from '../ui.mjs';

const P = 'de Tráfego Pago';
const w = (x) => waPage(P, x);
const c = (x) => wa(`Olá! Tenho interesse no plano ${x} e gostaria de saber o valor.`);
const pc = (x) => wa(`Olá! Sou parceiro e quero falar sobre o plano ${x}.`);

export default {
  path: '/anuncios/',
  priority: 0.9,
  crumb: 'Anúncios',
  title: 'Gestão de Tráfego Pago, Google Ads e Meta Ads | Viskoo',
  description: 'Tráfego pago com estrutura: Google Ads e Meta Ads otimizados toda semana, com dashboard de resultados, sem fidelidade. Gestão em 3 níveis e planos para parceiros.',
  waText: 'Olá! Vim pela página de Tráfego Pago e quero entender os planos.',
  body: [
    hero({
      eyebrow: 'Anúncios · Tráfego Pago',
      title: 'Cada real,<br>com destino.',
      sub: 'Google Ads e Meta Ads configurados, otimizados e lidos toda semana, do primeiro clique até a decisão de compra.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Pedir diagnóstico da conta', href: w('quero um diagnóstico da minha conta') }],
      img: '/assets/img/heroes/anuncios.webp',
      alt: 'Anéis de vidro concêntricos com um ponto laranja no centro',
      note: 'Sem fidelidade. A verba de mídia é paga direto à plataforma.',
    }),
    pillarBand('04', 'Anúncio é a última peça. Antes dele vêm mensagem, página e atendimento.'),
    stats({ items: [NUM('88', 'leads em uma semana para um único cliente'), NUM('52', 'desses leads qualificados', '%'), NUM('3', 'níveis de gestão, do tráfego ao criativo mensal')] }),
    features({
      eyebrow: 'Por que gestão',
      title: 'Anúncio bom não é sorte.<br><span class="muted">É rotina.</span>',
      items: [
        { t: 'Google Ads', d: 'Presença no exato momento em que alguém pesquisa pela solução que você vende.' },
        { t: 'Meta Ads', d: 'Descoberta e remarketing no Instagram e Facebook, para quem ainda não te conhece e para quem quase decidiu.' },
        { t: 'Otimização semanal', d: 'Segmentação, verba e criativos ajustados toda semana, não só no fim do mês.' },
      ],
    }),
    features({
      tone: 'coal', cols: 4,
      eyebrow: 'Estratégias sob medida',
      title: 'Vai muito além de<br><span class="muted">“impulsionar post”.</span>',
      items: [
        { t: 'Feiras de segmento', d: 'Campanhas para datas e públicos de feiras e eventos do seu setor.' },
        { t: 'Negócios locais', d: 'Estratégia de bairro e região para quem vende para quem está perto.' },
        { t: 'Geolocalização', d: 'Anúncios para quem está fisicamente perto de um ponto de interesse.' },
        { t: 'Prospecção por cidade', d: 'Abrir mercado e conquistar clientes em outras cidades.' },
      ],
    }),
    split({
      eyebrow: 'Painel de Decisão',
      title: 'Tráfego não é opinião.<br><span class="muted">É decisão.</span>',
      body: ['Cada métrica das suas campanhas em uma dashboard exclusiva, atualizada. Você vê o custo por lead e decide onde cortar e onde escalar.'],
      bullets: ['Dados atualizados', 'Clareza sobre o custo por lead', 'Decisões focadas no que funciona'],
      img: '/assets/img/dashboard-2026-01.png',
      alt: 'Dashboard Viskoo com funil de impressões até resultados',
    }),
    band({
      kicker: 'Anúncio qualquer um sobe.',
      title: 'O que falta é saber <span class="ember">de onde vem a venda</span>.',
      sub: 'Por isso cada campanha nasce da sua Mensagem Base e termina num número que você entende.',
    }),
    plans({
      tone: 'coal',
      title: 'Escolha o nível de gestão.',
      sub: 'Todos incluem configuração, otimização e relatório. Muda o quanto de acompanhamento e produção entra junto.',
      groups: [
        {
          label: 'Para empresas',
          items: [
            { kicker: 'Nível 01', name: 'Tráfego Pago', tag: 'Para quem já sabe o que anunciar e precisa de execução técnica.', price: { gated: 'R$ 797' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: c('Tráfego Pago') },
              features: ['Google Ads ou Meta Ads (1 canal)', 'Configuração e segmentação', 'Otimização semanal', 'Relatório mensal', 'Atendimento via WhatsApp'] },
            { kicker: 'Nível 02', name: 'Tráfego + Diagnóstico', featured: true, tag: 'Google e Meta juntos, com diagnóstico recorrente da conta.', price: { gated: 'R$ 897' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: c('Tráfego + Diagnóstico') },
              features: ['Google Ads e Meta Ads (2 canais)', 'Diagnóstico periódico da conta', 'Canal direto para ajustes', 'Acompanhamento mais próximo', 'Relatório quinzenal com leitura estratégica'] },
            { kicker: 'Nível 03', name: 'Tráfego + Criativo', tag: 'Campanhas sempre com material novo.', price: { gated: 'R$ 2.200' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: c('Tráfego + Criativo Mensal') },
              features: ['Tudo do Nível 02', '1 criativo novo por mês, usado até saturar', 'Relatório e acompanhamento semanal', 'Prioridade de atendimento'] },
          ],
          note: 'Valores referentes à gestão. O investimento em mídia é separado e pago direto ao Google ou à Meta.',
        },
        {
          label: 'Para parceiros',
          items: [
            { name: '1 Cliente', tag: 'Para começar a parceria.', price: { gated: 'R$ 350' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: pc('1 Cliente') }, features: ['Relatório mensal ou quinzenal', 'Grupo de WhatsApp de gestão', 'Reunião estratégica mensal com o dono (1 pessoa)', 'Atendimento programado'] },
            { name: 'Até 3 Clientes', tag: 'Carteira pequena.', price: { gated: 'R$ 1.000' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: pc('Até 3 Clientes') }, features: ['Relatório semanal, quinzenal ou mensal', 'Grupo de WhatsApp de gestão', 'Reunião estratégica mensal com o dono (1 pessoa)', 'Atendimento programado'] },
            { name: 'Até 5 Clientes', featured: true, tag: 'O ponto ideal para agências.', price: { gated: 'R$ 1.600' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: pc('Até 5 Clientes') }, features: ['Relatório por cliente', 'Grupo de WhatsApp exclusivo', 'Reunião estratégica mensal com o dono (1 pessoa)', 'Atendimento programado'] },
            { name: 'Até 10 Clientes', tag: 'Escala com processo.', price: { gated: 'R$ 2.800' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: pc('Até 10 Clientes') }, features: ['Relatório por cliente', 'Grupo de WhatsApp exclusivo', 'Reunião estratégica mensal com o dono (1 pessoa)', 'Atendimento programado'] },
          ],
          note: 'A reunião estratégica é com o dono do negócio parceiro, uma pessoa, e não com cada empresa atendida. Acima de 10 clientes, sob consulta. Conheça também o <a href="/white-label/">modelo White Label</a>.',
        },
      ],
    }),
    compare({
      title: 'O que muda entre os níveis.',
      cols: ['Tráfego Pago', 'Tráfego + Diagnóstico', 'Tráfego + Criativo'],
      rows: [
        ['Canais', 'Google ou Meta', 'Google e Meta', 'Google e Meta'],
        ['Diagnóstico periódico', false, true, true],
        ['Canal direto para ajustes', false, true, true],
        ['Criativo novo', false, false, '1 por mês'],
        ['Relatório', 'Mensal', 'Quinzenal', 'Semanal'],
        ['Prioridade de atendimento', false, false, true],
      ],
    }),
    features({
      tone: 'coal', cols: 4, id: 'previsao',
      eyebrow: 'Previsão de verba',
      title: 'Começa enxuto.<br><span class="muted">Escala com resultado.</span>',
      sub: 'Estimativa, não regra. A verba é paga direto à plataforma e só sobe quando o retorno confirma, sempre decidido junto com você.',
      items: [
        { k: 'Início', t: 'R$ 6 + R$ 6', d: 'por dia, Meta + Google.' },
        { k: 'Dando resultado', t: 'R$ 12', d: 'por dia, em cada canal.' },
        { k: 'Escalando', t: 'R$ 20', d: 'por dia, em cada canal.' },
        { k: 'Performando', t: 'Sem teto', d: 'Se dá retorno, a verba acompanha o negócio.' },
      ],
    }),
    faq({
      items: [
        { q: 'Preciso ter site ou landing page para anunciar?', a: 'Ajuda muito ter um destino preparado para converter, mas dá para começar levando para WhatsApp, Instagram ou um formulário simples enquanto a página é construída. Veja <a href="/landing-page/">Landing Page</a>.' },
        { q: 'Qual a diferença entre o Nível 01 e o Nível 02?', a: 'O Nível 01 é a gestão técnica em um canal. O Nível 02 roda Google e Meta juntos, com diagnóstico recorrente da conta, canal aberto para ajustes e relatório quinzenal.' },
        { q: 'O criativo mensal substitui um social media?', a: 'Não. O criativo também vai para o feed, mas para manter o perfil pronto para receber quem chega pelo anúncio. Para conteúdo de relacionamento, veja <a href="/social-media/">Social Media</a>.' },
        { q: 'Posso trocar de plano depois?', a: 'Sim. Sem fidelidade, a mudança de nível acontece quando fizer sentido para a verba e a fase do negócio.' },
      ],
    }),
    cta({ kicker: 'Qual nível é o certo para o seu momento?', title: 'Vamos ver juntos.', sub: 'Conte como estão suas campanhas hoje. A gente indica o plano certo.', ctas: [{ label: 'Falar no WhatsApp', href: w('quero saber qual plano combina com meu momento') }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};

function NUM(count, label, suffix = '') { return { count: Number(count), label, suffix }; }
