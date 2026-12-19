import { waPage } from '../site.mjs';
import { hero, features, cta, band } from '../ui.mjs';
const w = (x) => waPage('E-commerce', x);

export default {
  path: '/e-commerce/',
  canonical: '/loja-virtual/',
  priority: 0.4,
  crumb: '<a href="/loja-virtual/">Loja Virtual</a><span>›</span>E-commerce',
  title: 'E-commerce e Loja Virtual para Empresas | Viskoo',
  description: 'E-commerce próprio para vender online com catálogo, pedidos, pagamentos e logística integrados. Conheça a Loja Virtual Viskoo.',
  body: [
    hero({
      eyebrow: 'E-commerce',
      title: 'Venda online<br>sem depender de balcão.',
      sub: 'Catálogo, pedido e pagamento organizados para vender mais sem atendimento manual.',
      ctas: [{ label: 'Conhecer a Loja Virtual', href: '/loja-virtual/' }, { label: 'Criar loja virtual', href: w('quero criar uma loja virtual') }],
      img: '/assets/img/heroes/loja.webp', alt: 'Sacola de compras de vidro com brilho laranja',
    }),
    features({
      title: 'Catálogo, pedido e conversão.',
      items: [
        { t: 'Catálogo', d: 'Produtos organizados para compra online, com busca e categorias.' },
        { t: 'Pedidos', d: 'Fluxo claro para acompanhar vendas e clientes.' },
        { t: 'Escala', d: 'Base pronta para campanhas e automações.' },
      ],
    }),
    band({
      kicker: 'Plataforma de e-commerce não falta.',
      title: 'O que falta é uma loja <span class="ember">feita para o seu produto</span>.',
      sub: 'Por isso a gente parte do seu cliente e do seu processo, não de um tema pronto.',
    }),
    cta({ title: 'Conheça a Loja Virtual Viskoo.', ctas: [{ label: 'Ver a Loja Virtual', href: '/loja-virtual/' }] }),
  ].join('\n'),
};
