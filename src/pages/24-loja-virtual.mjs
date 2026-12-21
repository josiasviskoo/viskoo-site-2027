import { SITE, waPage, yrs } from '../site.mjs';
import { hero, pillarBand, features, split, steps, plans, faq, cta, stats, band } from '../ui.mjs';
const w = (x) => waPage('Loja Virtual', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/loja-virtual/',
  priority: 0.8,
  crumb: 'Loja Virtual',
  title: 'Loja Virtual Pronta para Agentes de IA | Viskoo',
  description: 'Loja virtual exclusiva e agêntica: a IA lê o catálogo, sugere seus produtos e o agente consegue comprar. Sem taxa por venda, com Pix, frete e Bling.',
  waText: 'Olá! Estou na página Loja Virtual e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Loja Virtual',
      title: 'Vendendo enquanto<br>você dorme.',
      sub: 'Loja exclusiva, pronta para pessoas e para agentes de IA comprarem. Sem taxa por venda.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Criar minha loja', href: w('quero criar minha loja virtual') }],
      img: '/assets/img/heroes/loja.webp', alt: 'Sacola de compras de vidro com brilho laranja',
    }),
    pillarBand('03', 'Na loja, o Ponto de Decisão é o carrinho. Cada atrito custa um pedido.'),
    steps({
      id: 'agentica',
      eyebrow: 'Loja agêntica',
      title: 'Seu próximo cliente pode<br><span class="muted">mandar uma IA comprar.</span>',
      sub: 'Muita gente já pergunta para a IA o que comprar. A sua loja nasce preparada para participar dessa conversa, do pedido de sugestão até o carrinho.',
      items: [
        { t: 'O cliente pede', d: '“Encontre um tênis preto, número 40, até R$ 300.” A busca começa numa conversa, não numa vitrine.' },
        { t: 'A IA lê a loja', d: 'Preço, estoque, variações e detalhes de cada produto ficam em um formato que a máquina entende.' },
        { t: 'O produto é sugerido', d: 'Com a informação clara e atualizada, a IA tem o que precisa para indicar o seu produto a quem procura por ele.' },
        { t: 'O agente compra', d: 'Ele encontra o item, escolhe a variação, monta o carrinho e segue até o pedido, com a autorização do cliente.' },
      ],
    }),
    features({
      tone: 'coal',
      eyebrow: 'Leitura dinâmica',
      title: 'Uma loja.<br><span class="muted">Dois jeitos de ser lida.</span>',
      sub: 'A pessoa vê design, foto e marca. O agente vê dados organizados. Os dois chegam ao mesmo produto.',
      items: [
        { t: 'Catálogo que a IA entende', d: 'Nome, descrição, preço e disponibilidade identificados produto por produto.' },
        { t: 'Informação sempre atual', d: 'Mudou o preço ou o estoque na loja, muda também o que os agentes leem.' },
        { t: 'Compra sem barreira', d: 'Botões, opções e etapas claras, para a pessoa e para o agente concluírem o pedido.' },
      ],
    }),
    split({
      eyebrow: 'Desenvolvimento exclusivo',
      title: 'Nenhum template.<br><span class="muted">Nenhuma loja igual.</span>',
      body: [`Mais de ${yrs()} anos de presença digital resultam em lojas próprias, sem depender de plataformas que limitam produtos ou cobram por venda. Usamos IA como ferramenta, mas cada decisão passa por pessoas que entendem o seu negócio.`],
      bullets: ['Design exclusivo com a sua marca', 'Mobile first: a maioria compra pelo celular', 'SEO técnico desde o início', 'Rápida para reduzir abandono'],
      img: '/loja-virtual/assets/img/layout-loja-virtual-shoemix.png', alt: 'Layout de loja virtual desenvolvida pela Viskoo', imgFit: 'contain',
    }),
    features({
      tone: 'coal',
      id: 'operacao',
      eyebrow: 'Operação conectada',
      title: 'Venda, receba e entregue<br><span class="muted">sem trabalho manual.</span>',
      items: [
        { t: 'Pagamentos', d: 'Pix, cartão parcelado e boleto com os principais gateways do Brasil.' },
        { t: 'Logística', d: 'Correios, transportadoras e Melhor Envio: frete em tempo real e etiquetas na hora.' },
        { t: 'Bling ERP', d: 'Estoque, pedidos, clientes e nota fiscal sincronizados automaticamente.' },
      ],
    }),
    band({
      kicker: 'Loja online todo mundo abre.',
      title: 'O que falta é uma loja que <span class="ember">não parece a do concorrente</span>.',
      sub: 'Por isso cada loja é desenhada para o seu produto, com as suas regras e sem taxa por venda.',
    }),
    plans({
      title: 'Sua loja no ar, vendendo todo dia.',
      sub: 'Plataforma gerenciada, com hospedagem inclusa e evolução contínua.',
      items: [
        { name: 'Starter', tag: 'Tudo para começar a vender.', price: { gated: 'R$ 299' }, period: '/mês', cta: pl('Starter'), features: ['Loja configurada e publicada', 'Painel para cadastrar produtos', 'Pagamentos integrados', 'WhatsApp e redes integrados', 'SSL e backups automáticos', 'Suporte mensal'], off: ['Otimização contínua da loja'] },
        { name: 'Completo', featured: true, tag: 'Loja crescendo todo mês.', price: { gated: 'R$ 499' }, period: '/mês', cta: pl('Completo'), features: ['Tudo do Starter', 'Suporte ativo via WhatsApp', 'Treinamento ao vivo mensal', 'Otimizações e melhorias mensais', 'Relatório mensal de vendas e acessos', 'Até 30 novos produtos cadastrados por mês', 'Reunião mensal estratégica'] },
      ],
    }),
    faq({ tone: 'coal', items: [
      { q: 'O que é uma loja virtual agêntica?', a: 'É uma loja preparada para pessoas e para agentes de IA. O agente consegue ler o catálogo, comparar opções, sugerir produtos e avançar na compra a pedido do cliente.' },
      { q: 'Um agente de IA consegue mesmo comprar na loja?', a: 'Sim. A loja é construída para o agente encontrar o produto, escolher a variação e fazer o pedido. O que ele pode concluir sozinho depende da IA usada e da autorização do cliente, principalmente no pagamento.' },
      { q: 'A IA vai sempre recomendar os meus produtos?', a: 'Ninguém pode garantir isso: cada IA decide o que sugerir. A loja entrega informação clara e atualizada para seus produtos serem entendidos e considerados. Para ganhar mais presença nas respostas, existe o trabalho de <a href="/seo-geo/">SEO e GEO</a>.' },
      { q: 'Tem taxa sobre as vendas?', a: 'Não. A loja é sua; você paga apenas as taxas do meio de pagamento escolhido.' },
      { q: 'Funciona com o Bling?', a: 'Sim. Estoque, pedidos e nota fiscal integrados. <a href="' + w('quero saber mais sobre o Bling integrado à loja virtual') + '">Saber mais sobre o Bling</a>.' },
      { q: 'E para trazer clientes para a loja?', a: 'A loja converte; quem traz o público são os <a href="/anuncios/">anúncios</a> e o <a href="/seo-geo/">SEO</a>. Juntos, dentro do <a href="/marketing/">método</a>.' },
    ] }),
    cta({ title: 'Sua loja, suas regras.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};
