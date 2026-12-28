// Dados globais da Viskoo: contato, links, provas e números reais.
// Tudo o que aparece em mais de uma página mora aqui.

export const SITE = {
  name: 'Viskoo',
  url: 'https://viskoo.com.br',
  phone: '+55 16 99343-8187',
  phoneDisplay: '(16) 99343-8187',
  wa: 'https://wa.me/5516993438187',
  calendar: 'https://calendar.app.google/U81aADH1LgpMBPdH8',
  cnpj: '15.676.116/0001-12',
  city: 'São Carlos, SP, Brasil',
  pixel: '612024205136097',
  social: {
    instagram: 'https://www.instagram.com/agencia.viskoo',
    instagramJosias: 'https://www.instagram.com/josias.viskoo.mkt',
    facebook: 'https://www.facebook.com/viskoopropaganda',
    youtube: 'https://www.youtube.com/@josiasviskoo',
    linkedin: 'https://www.linkedin.com/company/agenciaviskoo',
    twitter: 'https://twitter.com/josiasviskoo',
  },
};

/* Tempo de Viskoo: fundada em 2012. O build grava o número e o main.js
   recalcula no navegador ([data-years] e [data-vk-years]), então ele vira sozinho a cada ano. */
export const FOUNDED = 2012;
export const YEARS = new Date().getFullYear() - FOUNDED;
/** Número de anos para texto visível (atualizado no navegador). Em meta/JSON use YEARS. */
export const yrs = () => `<span data-vk-years>${YEARS}</span>`;

/** Link de WhatsApp com mensagem pré-preenchida. */
export const wa = (text) => `${SITE.wa}?text=${encodeURIComponent(text)}`;
/** Mensagem padrão de uma página. */
export const waPage = (page, extra = 'gostaria de mais informações') => wa(`Olá! Estou na página ${page} e ${extra}.`);

// Números de experiência, todos tirados do site atual e dos prints de clientes.
export const NUMBERS = {
  anos: { count: YEARS, years: true, prefix: '+', suffix: ' anos', label: 'estruturando marketing que aparece no faturamento' },
  milhoes: { count: 4, prefix: '+R$ ', suffix: ' mi', label: 'em vendas acompanhadas em um único projeto estruturado pela Viskoo' },
  clientes: { count: 100, suffix: '+', label: 'clientes ativos com site e hospedagem Viskoo hoje' },
  leads: { count: 88, label: 'leads em uma semana para um único cliente, 52% qualificados' },
  lancamento: { count: 700, suffix: ' mil', label: 'vendidos nas duas primeiras horas de um lançamento' },
  parceria: { count: 10, prefix: '+', suffix: ' anos', label: 'de parceria contínua com o mesmo cliente' },
};

// Prints reais de clientes (nomes ocultados).
export const PROOFS = [
  { src: '/assets/img/casos/cliente-todo-dia-01.webp', alt: 'Relatório semanal enviado ao cliente: 88 leads, 42 qualificados' },
  { src: '/assets/img/casos/ps04.webp', alt: 'Cliente comemora vendas nas duas primeiras horas de lançamento' },
  { src: '/assets/img/casos/cliente-todo-dia-02.webp', alt: 'Levantamento diário de leads qualificados' },
  { src: '/assets/img/casos/depoimento-marina-resultado.webp', alt: 'Cliente agradece o retorno rápido sobre a campanha' },
  { src: '/assets/img/casos/ps07.webp', alt: 'Cliente elogia o trabalho da equipe Viskoo: zero defeitos' },
  { src: '/assets/img/casos/ps05.webp', alt: 'Cliente relata elogios recebidos sobre o novo site' },
  { src: '/assets/img/casos/ps02-1.webp', alt: 'Cliente elogia a organização da Viskoo' },
];

export const CASES = [
  {
    tag: '+R$ 4 milhões',
    title: 'Um projeto, mais de R$ 4 milhões em vendas.',
    text: 'Estrutura de aquisição, página e acompanhamento montada pela Viskoo. O extrato da plataforma mostra o total vendido no projeto.',
    img: '/marketing/assets/img/4milhoes-imagem-prova-social.png',
    alt: 'Extrato da plataforma de vendas com saldo total acima de R$ 4,8 milhões',
  },
  {
    tag: 'Mucci Semijoias',
    title: 'Revendedoras fechando contrato no primeiro contato.',
    text: 'Página e atendimento estruturados para que a revendedora chegasse decidida e fechasse direto pelo WhatsApp, sem várias rodadas de negociação.',
    img: '/marketing/assets/img/mucci-revenda-semi-joias-imagem-pagina-vendas.png',
    alt: 'Página de captação de revendedoras da Mucci Semijoias',
  },
  {
    tag: 'Hominiss',
    title: 'Mais de 10 anos de parceria.',
    text: 'Consultoria e software para médias e grandes empresas. Um público específico, atendido com o mesmo cuidado há mais de uma década.',
    img: '/marketing/assets/img/hominiss-tela-site-consultoria.png',
    alt: 'Site da consultoria Hominiss',
  },
];

/* Logos do carrossel de clientes (assets/img/clientes/).
   Arquivos brancos com fundo transparente, 160 px de altura; `w` é a largura do arquivo.
   Para incluir um cliente: gere a logo branca no mesmo padrão e acrescente uma linha.
   Pendentes (sem logo no Drive): Friomac, Ortomed. */
export const CLIENTS = [
  { name: 'Sicoob', src: '/assets/img/clientes/sicoob.webp', w: 727 },
  { name: 'Onovolab', src: '/assets/img/clientes/onovolab.webp', w: 1359 },
  { name: 'SmartMach', src: '/assets/img/clientes/smartmach.webp', w: 762 },
  { name: 'Heropack', src: '/assets/img/clientes/heropack.webp', w: 301 },
  { name: 'Golden Sports', src: '/assets/img/clientes/golden-sport.webp', w: 484 },
  { name: 'Setcar', src: '/assets/img/clientes/setcar.webp', w: 746 },
  { name: 'Móveis Estrela', src: '/assets/img/clientes/moveis-estrela.webp', w: 747 },
  { name: 'Shoemix Calçados', src: '/assets/img/clientes/shoemix.webp', w: 160 },
  { name: 'Hominiss', src: '/assets/img/clientes/hominiss.webp', w: 364 },
  { name: 'Radi-Imagem', src: '/assets/img/clientes/radi-imagem.webp', w: 774 },
  { name: 'Volmed', src: '/assets/img/clientes/volmed.webp', w: 653 },
];

/* Parcerias oficiais (fim da home). Logos brancas em assets/img/parceiros/, 160 px de altura. */
export const PARTNERS = [
  { name: 'RD Station', src: '/assets/img/parceiros/rdstation.webp', w: 714, tag: 'Agência parceira' },
  { name: 'Bling', src: '/assets/img/parceiros/bling.webp', w: 416, tag: 'Parceiro oficial' },
];

export const SECTORS = ['Estética', 'Saúde', 'Educação', 'Varejo', 'Serviços', 'E-commerce', 'Agronegócio'];

export const PILLARS = [
  { n: '01', name: 'Mensagem Base', text: 'O que atrai o cliente certo, dito do jeito certo.' },
  { n: '02', name: 'Base Receptiva', text: 'Quem encontra a empresa chega pronto para comprar.' },
  { n: '03', name: 'Ponto de Decisão', text: 'Menos atrito entre o interesse e o “pode fechar”.' },
  { n: '04', name: 'Aquisição Ativa', text: 'Anúncios com eficiência máxima, otimizados toda semana.' },
  { n: '05', name: 'Painel de Decisão', text: 'Gestão por dados. Não por achismo.' },
];

// Catálogo: o resultado vem primeiro, a ferramenta é a etiqueta.
export const SERVICES = [
  { group: 'Método', tool: 'Marketing', name: 'Marketing que aparece no faturamento.', desc: 'OPlanoÚnico™ aplicado lado a lado: mensagem, aquisição, conversão e dados.', href: '/marketing/', orb: '#f58220' },
  { group: 'Atrair', tool: 'Anúncios', name: 'Cliente chegando todo dia.', desc: 'Tráfego pago em Google e Meta, otimizado toda semana.', href: '/anuncios/', orb: '#ffb347' },
  { group: 'Atrair', tool: 'SEO/GEO', name: 'Citado pelo Google e pela IA.', desc: 'Presença nas buscas e nas respostas do ChatGPT, Gemini e Perplexity.', href: '/seo-geo/', orb: '#e0690c' },
  { group: 'Atrair', tool: 'Google Negócios', name: 'Primeiro no seu bairro.', desc: 'Quem procura perto de você, encontra você.', href: '/google-negocios/', orb: '#ff9a3c' },
  { group: 'Atrair', tool: 'Social Media', name: 'Lembrado entre uma compra e outra.', desc: 'Conteúdo com estratégia comercial, não por obrigação.', href: '/social-media/', orb: '#f58220' },
  { group: 'Atrair', tool: 'Produção', name: 'Dá fome só de olhar.', desc: 'Foto, vídeo e redes para negócios de comida, com equipe de captação.', href: '/producao/', orb: '#fdc526' },
  { group: 'Converter', tool: 'Sites', name: 'Credibilidade no primeiro clique.', desc: 'Sites com a identidade da empresa, prontos para gerar contato.', href: '/site/', orb: '#ffb347' },
  { group: 'Converter', tool: 'Site Ultra Rápido', name: 'Carrega antes do clique.', desc: 'Assinatura a partir de R$ 97/mês, em CDN global.', href: '/site-ultra-rapido/', orb: '#e0690c' },
  { group: 'Converter', tool: 'Site Express', name: 'No ar em 7 dias úteis.', desc: 'Site institucional enxuto, com briefing guiado.', href: '/site-institucional-express/', orb: '#ff9a3c' },
  { group: 'Converter', tool: 'Landing Page', name: 'Visita que vira contato.', desc: 'Uma oferta, uma página, uma ação.', href: '/landing-page/', orb: '#f58220' },
  { group: 'Converter', tool: 'Loja Virtual', name: 'Vendendo enquanto você dorme.', desc: 'Loja exclusiva que pessoas e agentes de IA conseguem ler e usar para comprar.', href: '/loja-virtual/', orb: '#ffb347' },
  { group: 'Converter', tool: 'UI/UX', name: 'Menos atrito, mais ação.', desc: 'Telas e fluxos que ajudam a decidir.', href: '/ui-ux/', orb: '#e0690c' },
  { group: 'Escalar', tool: 'CRM', name: 'Nenhum lead esquecido.', desc: 'Funil Kanban com WhatsApp integrado.', href: '/crm/', orb: '#ff9a3c' },
  { group: 'Escalar', tool: 'Agentes IA', name: 'Atendimento que não dorme.', desc: 'Responde, agenda, qualifica e cobra, 24 horas.', href: '/agentes-ia/', orb: '#f58220' },
  { group: 'Escalar', tool: 'Automações', name: 'Menos tarefa, mais venda.', desc: 'Marketing, vendas e operação conectados.', href: '/automacoes/', orb: '#ffb347' },
  { group: 'Escalar', tool: 'Apps', name: 'Seu cliente com você no bolso.', desc: 'Do MVP ao produto completo.', href: '/apps/', orb: '#e0690c' },
  { group: 'Marca', tool: 'Branding', name: 'Percebido como referência.', desc: 'Identidade, posicionamento e voz de marca.', href: '/branding/', orb: '#ff9a3c' },
  { group: 'Marca', tool: 'Viskoo TV', name: 'Vendendo dentro da sua loja.', desc: 'Sua marca em cartaz nas telas do seu espaço.', href: '/viskoo-tv/', orb: '#f58220' },
  { group: 'Marca', tool: 'Hospedagem Web', name: 'No ar, sempre.', desc: 'Servidor rápido com suporte direto.', href: '/hospedagem-web/', orb: '#ffb347' },
  { group: 'Método', tool: 'Ebook para donos de negócio', name: 'Seu marketing organizado em 5 pilares.', desc: 'Para quem toca a empresa. R$ 27,90, 7 dias de garantia.', href: '/ebook/', orb: '#ffb347' },
  { group: 'Agências', tool: 'White Label', name: 'Sua marca na frente. A Viskoo na entrega.', desc: 'Criativos, sites, tráfego e análise com IA.', href: '/white-label/', orb: '#e0690c' },
  { group: 'Agências', tool: 'Viskoo Dashboard', name: 'Relatório que o cliente entende.', desc: 'Plugin WordPress por R$ 19,90/mês.', href: '/dashboard/', orb: '#ff9a3c' },
  { group: 'Agências', tool: 'Viskoo Community', name: 'Sua comunidade, sua plataforma.', desc: 'Mastermind e mentoria com acesso controlado.', href: '/community/', orb: '#f58220' },
];

/** Trilho de cartões de serviço (resultado em destaque). */
export const svcCards = (list = SERVICES) =>
  list
    .map(
      (s) => `
          <li class="svc" style="--svc-orb:${s.orb}">
            <a href="${s.href}">
              <span class="svc-cat">${s.cat || s.tool}</span>
              <span class="svc-name">${s.name}</span>
              <span class="svc-desc">${s.desc}</span>
              <span class="svc-plus" aria-hidden="true">+</span>
            </a>
            <span class="svc-orb" aria-hidden="true"></span>
          </li>`
    )
    .join('');

/** Endereços fora deste site: livro (página de venda) e Viskoo Sites (site por assinatura, compra direta). */
export const BOOK_URL = 'https://vkhub.com.br/meu-cliente-sempre-tem-razao/';
export const VISKOO_SITES_URL = 'https://sites.viskoo.com.br/';
