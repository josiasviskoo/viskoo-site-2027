import { SITE, waPage, PROOFS, YEARS, yrs } from '../site.mjs';
import { hero, stats, features, split, steps, proofs, cases, gallery, plans, faq, cta, founder, band } from '../ui.mjs';

const P = 'Marketing';
const w = (x) => waPage(P, x);
const social = ['bikelink-1', 'brsementes-1', 'catarino-1', 'colethae-1', 'harmos-2', 'kapblackimob-1', 'mariana-1', 'onii-1', 'ramarmoraria-1', 'redriver-1', 'rtsementes-2', 'safra-1', 'shoppingtemperos-1', 'stylehair-1', 'trevoautopecas-1'].map((n) => `/marketing/assets/img/portfolio-social-media/${n}.png`);

export default {
  path: '/marketing/',
  priority: 0.9,
  crumb: 'Marketing',
  title: 'Marketing de resultado em São Carlos | Viskoo',
  description: `Marketing que aparece no faturamento: estratégia, posicionamento, tráfego pago, páginas, conteúdo e dados com o método OPlanoÚnico™. Mais de ${YEARS} anos de experiência em São Carlos e região.`,
  waText: 'Olá! Estou na página Marketing e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Marketing em São Carlos',
      title: 'Marketing precisa aparecer<br>no faturamento.',
      sub: 'Se não aparece na conversa comercial, no pipeline e no caixa, é só despesa. A Viskoo estrutura o caminho inteiro da venda.',
      ctas: [{ label: 'Agendar diagnóstico', href: SITE.calendar }, { label: 'Quero estruturar meu marketing', href: w('quero estruturar meu marketing') }],
      img: '/assets/img/heroes/metodo.webp',
      frame: 'funil',
      alt: 'Prisma de vidro em cinco camadas refratando luz quente',
    }),
    stats({ items: ['milhoes', 'anos', 'parceria'] }),
    features({
      eyebrow: 'Posicionamento',
      title: 'Conteúdo sozinho não vende.<br><span class="muted">Estrutura vende.</span>',
      sub: 'Publicar mais só ocupa agenda. Um plano organiza oferta, canal, conversão e acompanhamento para transformar atenção em oportunidade comercial.',
      items: [
        { k: '01', t: 'Estratégia local', d: 'Clareza de público, oferta, canais, mensagem e prioridade antes de criar qualquer campanha ou post.' },
        { k: '02', t: 'Aquisição regional', d: 'Anúncios, Google, redes e páginas conectados a um objetivo: demanda qualificada em São Carlos e região.' },
        { k: '03', t: 'Conversão e dados', d: 'Rotina de leitura para entender o que traz lead, oportunidade, cliente e faturamento.' },
      ],
    }),
    split({
      tone: 'coal',
      eyebrow: 'Funil de vendas',
      title: 'Funil organizado vende.<br><span class="muted">Conteúdo solto só engaja.</span>',
      body: ['Atraímos o visitante certo, qualificamos quem tem intenção de compra, convertemos em oportunidade e nutrimos quem ainda não decidiu, até chegar pronto para o seu comercial fechar.'],
      bullets: ['<strong>Estrutura:</strong> etapas, oferta e próximo passo definidos do clique ao fechamento', '<strong>Atrai:</strong> tráfego pago, SEO e conteúdo levam o público certo ao topo', '<strong>Converte:</strong> página, oferta e gatilho certo transformam visita em lead', '<strong>Nutre:</strong> relacionamento mantém quem ainda não decidiu até virar oportunidade'],
      img: '/marketing/assets/img/funil-de-vendas-inbound-marketing-viskoo.png',
      alt: 'Funil: atrair, converter, relacionar, vender e encantar',
      imgFit: 'contain',
    }),
    cases({ tone: '' }),
    proofs({ tone: 'coal', withStats: null, title: 'Cliente todo dia.<br><span class="muted">Com print.</span>' }),
    gallery({ eyebrow: 'Nas redes', title: 'Comunicação com função,<br><span class="muted">em vários segmentos.</span>', images: social, ratio: 'square' }),
    gallery({ tone: 'coal', eyebrow: 'Na web', title: 'Páginas que recebem,<br><span class="muted">explicam e convertem.</span>', images: Array.from({ length: 33 }, (_, i) => `/marketing/assets/img/portfolio-web/layout-site-${i + 1}-min.jpg`) }),
    steps({
      eyebrow: 'Passo a passo',
      title: 'Do primeiro contato<br><span class="muted">à operação rodando.</span>',
      items: [
        { t: 'Entrevista inicial', d: 'Entendemos o negócio, o cliente e coletamos o que importa.' },
        { t: 'Criação estratégica', d: 'Estratégia de atração e geração de clientes, com posicionamento definido.' },
        { t: 'Apresentação e aprovação', d: 'O plano é apresentado e aprovado antes de ir para o ar.' },
        { t: 'Otimização constante', d: 'Monitoramos e ajustamos campanhas e canais toda semana.' },
      ],
    }),
    band({
      kicker: 'Fornecedor de marketing tem aos montes.',
      title: 'O que falta é um <span class="ember">plano único</span> para tudo.',
      sub: 'Por isso a gente começa pelo seu cliente e só depois escolhe as ferramentas.',
    }),
    plans({
      tone: 'coal',
      title: 'Estrutura que aparece no faturamento.',
      sub: 'Sem fidelidade. Você sobe de nível quando o resultado pedir.',
      items: [
        { name: 'Essencial', tag: 'Para começar com direção.', price: { gated: 'R$ 1.200' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: w('quero falar sobre o plano Essencial') },
          features: ['Planejamento estratégico mensal', 'Gestão de 1 canal de aquisição', 'Métricas básicas acompanhadas', 'Relatório mensal de resultados', 'Reunião mensal de alinhamento'], off: ['Múltiplos canais simultâneos', 'Produção de conteúdo'] },
        { name: 'Marketing Completo', featured: true, tag: 'Para crescer em mais de um canal.', price: { gated: 'R$ 2.400' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: w('quero falar sobre o plano Marketing Completo') },
          features: ['Estratégia integrada multicanal', 'Tráfego pago (Meta ou Google) + redes sociais', 'Otimização semanal de campanhas', 'Conversão e dados acompanhados', 'Relatório quinzenal com análise', '2 reuniões mensais de estratégia', 'Produção de conteúdo inclusa'] },
        { name: 'Full Service', tag: 'A operação de marketing inteira.', price: { gated: 'R$ 4.000' }, period: '/mês', cta: { label: 'Falar sobre esse plano', href: w('quero falar sobre o plano Full Service') },
          features: ['Operação completa de marketing digital', 'Tráfego pago Meta + Google Ads', 'Social media + produção de conteúdo', 'Estratégia de conversão e funil', 'Relatório semanal de performance', 'Reunião semanal de acompanhamento', 'Atendimento prioritário com SLA'] },
      ],
    }),
    founder({ tone: '', title: 'Quem lê os seus números<br><span class="muted">é quem decide com você.</span>', body: [`Josias Viskoo conduz pessoalmente a estratégia. Mais de ${yrs()} anos montando estruturas de marketing que viraram faturamento, de lançamentos milionários a clientes atendidos há mais de uma década.`], ctas: [{ label: 'Agendar diagnóstico', href: SITE.calendar }] }),
    cta({ kicker: 'Marketing não é opinião.', title: 'É decisão.', sub: 'Vamos olhar os seus números juntos.', ctas: [{ label: 'Agendar diagnóstico', href: SITE.calendar }, { label: 'Conversar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
