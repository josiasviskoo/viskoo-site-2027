import { SITE, wa, svcCards, SERVICES, PARTNERS, YEARS, yrs, BOOK_URL } from '../site.mjs';

// Só as ferramentas que entram no método, na ordem dos pilares. O catálogo completo fica em /produtos/.
const METHOD_SVCS = [
  ['/marketing/', 'OPlanoÚnico™'],
  ['/branding/', 'Pilar 01 · Branding'],
  ['/site/', 'Pilar 02 · Sites'],
  ['/seo-geo/', 'Pilar 02 · SEO/GEO'],
  ['/landing-page/', 'Pilar 03 · Landing Page'],
  ['/anuncios/', 'Pilar 04 · Anúncios'],
  ['/crm/', 'Pilar 05 · CRM'],
].map(([href, cat]) => ({ ...SERVICES.find((x) => x.href === href), cat }));
import { hero, tiles, proofs, cases, founder, steps, versus, plans, stats, logos, aiHuman, partners, band, split } from '../ui.mjs';

const diag = { label: 'Agendar diagnóstico', href: SITE.calendar };

export default {
  path: '/',
  priority: 1,
  title: 'Viskoo | Marketing de resultado em São Carlos',
  ogTitle: 'Viskoo | Cliente todo dia. Não por sorte.',
  description: `Marketing de resultado em São Carlos há mais de ${YEARS} anos: entendemos o seu cliente, posicionamos a sua empresa e geramos vendas previsíveis.`,
  waText: 'Olá! Estou na página Início e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Marketing de resultado',
      title: 'Cliente todo dia.<br>Não por sorte.',
      sub: 'Entendemos o seu cliente. Posicionamos a sua empresa.<br class="br-desk"> Você vende com previsibilidade.',
      ctas: [diag, { label: 'Conheça o método', href: '#metodo' }],
      img: '/assets/img/hero-funil.webp',
      frame: 'funil',
      alt: 'Funil de vendas digital feito de uma malha de luz laranja, com fluxos de dados descendo até um ponto brilhante',
      person: { src: '/assets/img/josias-viskoo-capa.webp', w: 704, h: 957, alt: 'Josias Viskoo, fundador da Viskoo' },
    }),

    stats({ items: ['anos', 'milhoes', 'clientes'] }),

    logos({}),

    hero({
      id: 'posicionamento',
      h: 'h2',
      eager: false,
      eyebrow: 'Posicionamento exclusivo',
      title: 'Impossível de copiar.',
      sub: 'Um lugar na cabeça do cliente que só a sua empresa ocupa.<br class="br-desk"> Quando ele precisa, lembra de você. Não do preço.',
      ctas: [{ label: 'Quero o meu', href: wa('Olá! Quero um posicionamento exclusivo para a minha empresa.') }, { label: 'Fazer o quiz', href: '/quiz/' }],
      img: '/assets/img/posicionamento.webp',
      frame: '',
      alt: 'Grade de esferas escuras idênticas com uma única esfera laranja brilhando no centro',
    }),

    tiles(
      [
        { eyebrow: 'Mensagem Base', tone: 'ice', title: 'Começa pelo seu cliente.', sub: 'Quem compra, por que compra e o que faz ele escolher você. Antes de qualquer anúncio.', img: '/assets/img/agentes-ia.webp', alt: 'Esfera de luz fluida em tons de azul e magenta' },
        { eyebrow: 'Base Receptiva', tone: 'dusk', title: 'Encontrado. E escolhido.', sub: 'Quem chega pelo Google, pelas redes ou pelo site já chega querendo comprar.', img: '/assets/img/presenca.webp', alt: 'Notebook e smartphone com um site em tons laranja e violeta' },
        { eyebrow: 'Ponto de Decisão', tone: 'dusk', title: 'Menos curiosos. Mais fechamentos.', sub: 'Tiramos o atrito entre o interesse e o “pode fechar”.', img: '/assets/img/conversao.webp', alt: 'Funil de vidro com partículas que convergem para um ponto laranja' },
        { eyebrow: 'Aquisição Ativa', title: 'Vendas que dá pra prever.', sub: 'Anúncios otimizados toda semana para trazer o cliente certo, não só cliques.', img: '/assets/img/previsibilidade.webp', alt: 'Barras de vidro ascendentes com a mais alta em laranja' },
        { eyebrow: 'Painel de Decisão', tone: 'mint', bg: '#040c1b', title: 'Decisão, não achismo.', sub: 'Você sabe de onde vem cada cliente, e quanto ele custou.', img: '/assets/img/crm.webp', alt: 'Cartões de vidro organizados em colunas com brilho verde' },
        { eyebrow: 'Percepção', title: 'Escolhido antes da conversa.', sub: 'Uma marca percebida como a melhor opção, e não como mais uma.', img: '/assets/img/marca.webp', alt: 'Marca geométrica em relevo sobre papel preto' },
      ],
      'O que o método entrega',
      'pilares'
    ),

    proofs({}),

    cases({}),

    band({
      kicker: 'Ferramenta todo mundo tem.',
      title: 'O que falta é alguém que <span class="ember">decida com você</span>.',
      sub: 'Por isso a gente usa IA para ganhar tempo e põe gente para responder pelo resultado.',
    }),

    aiHuman({
      eyebrow: 'Inteligência Artificial + gente',
      title: 'A IA acelera.<br><span class="muted">Gente decide.</span>',
      sub: 'Todo mundo diz que usa IA. A gente mostra onde ela entra na sua operação, o que ela faz por você e quem responde pelo resultado.',
      img: { src: '/assets/img/aissa-agente-de-ia-1000.webp', srcset: '/assets/img/aissa-agente-de-ia-600.webp 600w, /assets/img/aissa-agente-de-ia-1000.webp 1000w', alt: 'Aissa, agente de IA da Viskoo, com os robôs das principais IAs' },
      items: [
        {
          n: '01', k: 'Rapidez',
          t: 'Do briefing ao ar em dias, não em semanas.',
          d: 'A partir da sua Mensagem Base, a IA rascunha variações de anúncio, página e roteiro em minutos. Você testa mais, mais cedo, e descobre antes o que vende.',
          log: [['run', 'Mensagem Base carregada'], ['run', 'Variações de anúncio geradas'], ['run', 'Página e roteiro rascunhados'], ['you', 'Revisão humana, depois no ar']],
        },
        {
          n: '02', k: 'Conferência',
          t: 'Nada vai ao ar sem dupla checagem.',
          d: 'Antes de publicar, a IA confere link, rastreamento, texto, oferta e coerência com o seu posicionamento. Depois, vigia campanhas e orçamento todos os dias.',
          log: [['ok', 'Links e páginas no ar'], ['ok', 'Rastreamento disparando'], ['ok', 'Oferta igual à da página'], ['warn', 'Orçamento fora do ritmo'], ['you', 'Equipe avisada e ajustando']],
        },
        {
          n: '03', k: 'Análise',
          t: 'Os números chegam lidos, não só mostrados.',
          d: 'A IA cruza anúncios, site, CRM e atendimento e aponta o que mudou e por quê. A reunião começa pela decisão, não pela planilha.',
          log: [['up', 'Custo por lead caiu na semana'], ['down', 'Resposta no WhatsApp ficou lenta'], ['eq', 'Criativo B empatado com o A'], ['you', 'Pauta pronta para a reunião']],
        },
      ],
      turn: {
        title: 'Quando todo mundo tem IA, <span class="ember">gente</span> vira diferencial.',
        body: [
          'A IA deixou todo mundo rápido. Velocidade virou o mínimo.',
          'O que separa uma empresa da outra agora é critério: alguém que conhece o seu cliente, assume a decisão e atende quando você chama.',
        ],
        ai: { title: 'A IA faz', items: ['Rascunha em minutos', 'Confere tudo, todo dia', 'Lê milhares de dados', 'Não cansa e não esquece'] },
        human: { title: 'A gente faz', items: ['Entende o seu cliente', 'Decide o que vai ao ar', 'Fala a verdade sobre os números', 'Responde pelo resultado, com nome'] },
        sign: 'Você fala com o Josias. Não com um robô.',
        ctas: [{ label: 'Agendar diagnóstico', href: SITE.calendar }],
      },
    }),

    founder({
      body: [
        `Fundou a Viskoo em 2012. Há mais de ${yrs()} anos estruturando marketing para empresas de estética, saúde, educação, varejo, serviços, e-commerce e agronegócio.`,
        'OPlanoÚnico™ nasceu da prática: é o mesmo método aplicado toda semana com clientes reais. Eu entro na reunião, leio os números e decido junto com você o próximo passo.',
        'Não vendo ferramenta. Vendo o resultado que ela precisa entregar.',
      ],
      ctas: [{ label: 'Conversar com o Josias', href: wa('Olá, Josias! Vim pelo site e quero conversar sobre o marketing da minha empresa.') }],
    }),

    split({
      id: 'livro',
      reverse: true,
      eyebrow: 'O livro do Josias',
      title: 'Meu cliente sempre<br><span class="muted">tem razão.</span>',
      body: ['O anúncio traz o “oi”. A venda depende do que você responde. O livro ensina o Método X1: 8 etapas para conduzir a conversa no WhatsApp, da primeira mensagem ao pós-venda.'],
      bullets: ['<strong>Livro impresso</strong>, com frete grátis para todo o Brasil', '<strong>Ebook em PDF</strong>, para ler no celular'],
      img: '/assets/img/livro-meu-cliente-sempre-tem-razao.webp',
      alt: 'Livro impresso Meu cliente sempre tem razão, de Josias Viskoo, ao lado da versão digital em um tablet',
      ctas: [{ label: 'Comprar o livro ou o ebook', href: BOOK_URL }],
    }),

    steps({
      id: 'metodo',
      tone: 'coal',
      eyebrow: 'OPlanoÚnico™',
      title: 'Mão na massa,<br><span class="muted">lado a lado com você.</span>',
      items: [
        { n: '01', t: 'Diagnóstico', d: 'Entendemos o seu negócio, o seu cliente e onde as vendas estão escapando.' },
        { n: '02', t: 'Posicionamento', d: 'Definimos a mensagem e o lugar que só a sua empresa pode ocupar.' },
        { n: '30', unit: 'dias', t: 'Plano de ação', d: 'Um plano claro do que fazer, em que ordem e com qual meta.' },
        { n: '1h', unit: '/semana', t: 'Reunião estratégica', d: 'Uma hora por semana para olhar os números e decidir o próximo passo.' },
        { n: '05', t: 'Rotina contínua', d: 'Execução organizada, semana após semana. Resultado vem de constância.' },
      ],
    }),

    versus({
      tone: 'coal',
      no: ['Postar por postar', 'Relatório de curtidas', 'Agência que some depois do contrato', 'Fórmula pronta igual à do concorrente'],
      yes: ['Estratégia a partir do seu cliente', 'Venda medida: de onde veio e quanto custou', 'Execução lado a lado, toda semana', 'Um posicionamento só seu'],
    }),

    plans({
      title: 'Escolha o nível de estrutura.',
      sub: 'Todos começam pelo diagnóstico e pela sua Mensagem Base.',
      items: [
        {
          name: 'Estrutura Essencial', tag: 'Para organizar a casa e começar a vender com método.', price: { gated: 'R$ 2.200' }, period: '/mês', cta: diag,
          features: ['Diagnóstico e Mensagem Base', 'Página de conversão', 'Processo comercial', '2 canais de aquisição ativos', 'Painel de indicadores básico', 'Conteúdo semanal', 'Reunião mensal'],
        },
        {
          name: 'Aceleração', featured: true, tag: 'Para quem já tem base e quer crescer com previsibilidade.', price: { gated: 'R$ 3.500' }, period: '/mês', cta: diag,
          features: ['<strong>Tudo do Essencial, mais:</strong>', 'Tráfego pago em 2 canais', 'Otimização contínua de página e mensagem', 'Painel de decisão completo', 'Reuniões quinzenais', 'Suporte prioritário no WhatsApp'],
        },
        {
          name: 'Performance Premium', tag: 'Para escalar com um estrategista dedicado.', price: { gated: 'R$ 5.000' }, period: '/mês', cta: diag,
          features: ['<strong>Tudo da Aceleração, mais:</strong>', 'Tráfego, orgânico e CRM integrados', 'Estrategista dedicado, toda semana', 'Testes contínuos de mensagem e página', 'Relatório executivo mensal', 'Prioridade máxima de suporte'],
        },
      ],
    }),

    `
    <section class="section section--coal" id="execucao">
      <header class="section-head reveal">
        <h2 class="section-title">O resultado pede.<br><span class="muted">A gente executa.</span></h2>
        <p class="section-sub">Site, anúncio ou CRM não são o produto. São as ferramentas que o método usa, cada uma no seu pilar, sem você contratar cinco fornecedores. O catálogo completo fica em Serviços.</p>
        <div class="cta-row cta-row--left"><a class="btn btn--ghost" href="/produtos/">Ver todos os serviços</a></div>
      </header>
      <div class="rail" data-rail>
        <ul class="rail-track" role="list">${svcCards(METHOD_SVCS)}
        </ul>
        <div class="rail-nav">
          <button class="rail-btn" data-dir="-1" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M14.5 6 8.5 12l6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <button class="rail-btn" data-dir="1" aria-label="Próximo"><svg viewBox="0 0 24 24"><path d="m9.5 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>
      </div>
    </section>`,

    `
    <section class="manifesto">
      <div class="manifesto-inner">
        <p class="manifesto-kicker reveal">Se você não sabe de onde vem seu cliente, você não tem marketing.</p>
        <h2 class="manifesto-title reveal">Tem sorte.</h2>
        <p class="manifesto-sub reveal">Marketing não é opinião. É decisão.<br>Vamos tomar a próxima juntos.</p>
        <div class="cta-row cta-row--center reveal">
          <a class="btn btn--primary btn--lg" href="${SITE.calendar}" target="_blank" rel="noopener">Agendar diagnóstico</a>
          <a class="btn btn--ghost btn--lg" href="${wa('Olá! Estou na página Início e gostaria de mais informações.')}" target="_blank" rel="noopener">Conversar no WhatsApp</a>
        </div>
      </div>
    </section>`,

    partners({ items: PARTNERS }),
  ].join('\n'),
};
