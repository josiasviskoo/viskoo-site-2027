import { SITE, waPage } from '../site.mjs';
import { hero, pillarBand, features, split, gallery, plans, faq, cta, stats, band, sitesBanner } from '../ui.mjs';
const w = (x) => waPage('Site', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/site/',
  priority: 0.8,
  crumb: 'Sites',
  title: 'Criação de Sites para Empresas em São Carlos | Viskoo',
  description: 'Sites profissionais com a identidade da sua empresa, preparados para o Google, para o WhatsApp e para gerar contato comercial. Mais de 30 projetos no portfólio.',
  waText: 'Olá! Estou na página Site e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Sites',
      title: 'Credibilidade<br>no primeiro clique.',
      sub: 'Antes de ligar, o cliente pesquisa. O seu site precisa confirmar que ele está no lugar certo, e levar até o WhatsApp.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Marcar uma call', href: w('quero marcar uma call sobre meu site') }],
      img: '/assets/img/heroes/site.webp', alt: 'Janelas de navegador em vidro sobrepostas',
    }),
    pillarBand('02', 'O site é a Base Receptiva: onde quem chegou pelo anúncio ou pelo Google decide confiar.'),
    stats({ items: [{ count: 33, suffix: '+', label: 'sites no portfólio, de consultorias a varejo' }, 'clientes', 'parceria'] }),
    features({
      eyebrow: 'Site personalizado',
      title: 'Feito com a identidade<br><span class="muted">da sua empresa.</span>',
      cols: 3,
      items: [
        { t: 'Multi-tela', d: 'Perfeito no celular, tablet, notebook e telas grandes.' },
        { t: 'Pronto para o Google', d: 'Títulos, descrições e estrutura para buscadores desde o primeiro dia.' },
        { t: 'WhatsApp e Maps', d: 'Contato em um toque e localização fácil para quem procura.' },
        { t: 'E-mail profissional', d: 'nome@suaempresa.com.br para mais credibilidade.' },
        { t: 'Fácil de atualizar', d: 'Conteúdo importante atualizado sem complicação.' },
        { t: 'Suporte', d: 'Manutenção, ajustes e evolução acompanhados.' },
      ],
    }),
    gallery({ tone: 'coal', eyebrow: 'Portfólio', title: 'Alguns trabalhos.', sub: 'Sites desenvolvidos para empresas com presença digital profissional.', images: Array.from({ length: 33 }, (_, i) => `/site/assets/img/layout-site-${i + 1}-min.jpg`) }),
    split({
      eyebrow: 'Google',
      title: 'Seja encontrado<br><span class="muted">nos resultados.</span>',
      body: ['Carregamento rápido, estrutura limpa e adaptação a qualquer tela. O site já nasce pronto para SEO, ajudando o Google a entender seus serviços e sua região.', 'Ele deixa de ser só uma apresentação e vira base para tráfego, posicionamento e contato comercial.'],
      img: '/site/assets/img/google-viskoo-seo-organico.png', alt: 'Resultado de busca no Google', imgFit: 'contain',
      ctas: [{ label: 'Conversar sobre meu site', href: w('quero conversar sobre meu site') }],
    }),
    band({
      kicker: 'Site todo mundo tem.',
      title: 'O que falta é um site que <span class="ember">traz cliente</span>.',
      sub: 'Por isso ele nasce pronto para Google, WhatsApp e medição, não só para ficar bonito.',
    }),
    plans({
      tone: 'coal',
      title: 'Sites que trabalham<br>enquanto você descansa.',
      sub: 'Pagamento único. Todos incluem layout exclusivo, multi-tela, certificado de segurança e e-mail profissional.',
      items: [
        { name: 'Starter', tag: 'O essencial bem feito.', price: { gated: 'R$ 1.800' }, period: 'pagamento único', cta: pl('Starter'), features: ['Até 5 páginas', 'Design com a identidade da marca', 'Responsivo', 'Formulário de contato', 'Google Analytics', 'Suporte por 30 dias'], off: ['Blog ou área de conteúdo'] },
        { name: 'Profissional', featured: true, tag: 'Para quem quer se destacar.', price: { gated: 'R$ 3.200' }, period: 'pagamento único', cta: pl('Profissional'), features: ['Até 10 páginas com design premium', 'Animações e micro-interações', 'SEO técnico e on-page', 'Blog incluso', 'WhatsApp e redes integrados', '2 rodadas de revisão', 'Suporte por 60 dias'] },
        { name: 'Premium', tag: 'Site como ferramenta de venda.', price: { gated: 'R$ 5.500' }, period: 'pagamento único', cta: pl('Premium'), features: ['Páginas ilimitadas + painel de gestão', 'Design exclusivo de alto nível', 'SEO avançado + Schema', 'Integração com CRM e automações', 'Sessão fotográfica inclusa', '3 rodadas de revisão', 'Suporte por 90 dias'] },
      ],
      note: 'Precisa de algo mais rápido? Veja o <a href="/site-ultra-rapido/">Site Ultra Rápido</a> por assinatura ou o <a href="/site-institucional-express/">Site Express</a> em 7 dias úteis.',
    }),
    sitesBanner(),
    faq({ items: [
      { q: 'Quantas páginas preciso?', a: 'Um bom site institucional costuma ser direto: até 5 páginas atendem a maioria das empresas.' },
      { q: 'Como funcionam as atualizações?', a: 'Mensalmente o site pode passar por auditoria, ajustes estruturais e atualização de conteúdo, conforme a necessidade.' },
      { q: 'Posso trabalhar palavras-chave?', a: 'Sim. Títulos, descrições e grupos de palavras-chave ajudam o Google a indexar melhor suas páginas.' },
    ] }),
    cta({ title: 'Seu site, vendendo.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};
