import { SITE, waPage } from '../site.mjs';
import { btn, hero, pillarBand, features, gallery, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Social Media', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });
const social = ['bikelink-1', 'brsementes-1', 'catarino-1', 'colethae-1', 'harmos-2', 'kapblackimob-1', 'mariana-1', 'onii-1', 'ramarmoraria-1', 'redriver-1', 'rtsementes-2', 'safra-1', 'shoppingtemperos-1', 'stylehair-1', 'trevoautopecas-1'].map((n) => `/marketing/assets/img/portfolio-social-media/${n}.png`);

// Equipe de produção: classe .split para o modo apresentação ler como slide de imagem + texto
const PROD = '/producao/assets/img';
const foto = (n, alt) => `<div><img src="${PROD}/${n}-1000.webp" srcset="${PROD}/${n}-480.webp 480w, ${PROD}/${n}-1000.webp 1000w" sizes="(max-width: 833px) 42vw, 240px" alt="${alt}" loading="lazy"></div>`;
const producao = `
    <section class="section" id="producao">
      <div class="split">
        <div class="split-copy reveal">
          <p class="eyebrow eyebrow--ember">Equipe de produção</p>
          <h2 class="section-title">A gente também<br><span class="muted">vai até você gravar.</span></h2>
          <p class="split-p">Rede social boa mostra a sua empresa de verdade, e não foto de banco de imagem. Temos equipe para captar foto e vídeo no seu espaço e entregar tudo pronto para publicar.</p>
          <ul class="checks" role="list">
            <li><strong>Roteiro e direção</strong>, aprovados por você antes da gravação</li>
            <li><strong>Captação de foto e vídeo</strong> do que você faz e vende</li>
            <li><strong>Edição</strong> com cortes, tratamento e legenda na tela</li>
            <li><strong>Formato certo</strong> para Reels, Stories, feed e anúncios</li>
          </ul>
          <div class="cta-row cta-row--left">${btn({ label: 'Quero produzir conteúdo', href: w('quero produção de foto e vídeo para as minhas redes sociais') })}${btn({ label: 'Ver a produção para comida', href: '/producao/', style: 'ghost' })}</div>
          <p class="crew-note">Foto e vídeo todo mês no plano Premium. Captação presencial em São Carlos, Araraquara, Ibaté e região; outras cidades, sob consulta.</p>
        </div>
        <figure class="crew-media reveal">
          <div class="crew-film" data-film>
            <video muted loop playsinline preload="none" poster="${PROD}/batata.webp" width="576" height="1024" aria-label="Vídeo de uma porção de batata com carne desfiada e molho"><source src="${PROD}/batata.mp4" type="video/mp4"></video>
            <button type="button" class="film-play" aria-label="Reproduzir vídeo"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5v14l11-7z"/><path class="i-pause" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>
          </div>
          ${foto('burger-montagem', 'Mão finalizando um hambúrguer ao lado de um copo de chope')}
          ${foto('pizza-queijo', 'Fatia de pizza sendo erguida com fios de queijo derretido')}
        </figure>
      </div>
    </section>`;

export default {
  path: '/social-media/',
  priority: 0.8,
  crumb: 'Social Media',
  title: 'Social Media para Empresas | Viskoo',
  description: 'Redes sociais com estratégia comercial: planejamento, design, reels e stories pensados para sustentar a marca e apoiar vendas, não só para postar.',
  waText: 'Olá! Estou na página Social Media e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Social Media',
      title: 'Lembrado entre<br>uma compra e outra.',
      sub: 'Conteúdo com função: aproximar o público, sustentar a marca e preparar a próxima venda.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Organizar minhas redes', href: w('quero organizar minhas redes sociais') }],
      img: '/assets/img/heroes/social.webp', alt: 'Cartões de vidro em leque com o cartão central laranja',
    }),
    pillarBand('01', 'Conteúdo bom começa por uma Mensagem Base clara.'),
    features({
      eyebrow: 'Estratégia, não só postagem',
      title: 'Cada post tem um papel.',
      items: [
        { t: 'Planejamento', d: 'Linhas editoriais ligadas ao que o negócio precisa vender.' },
        { t: 'Design', d: 'Peças com padrão visual e intenção, reconhecíveis no feed.' },
        { t: 'Relacionamento', d: 'Conteúdo que mantém o público perto até a próxima compra.' },
      ],
    }),
    producao,
    gallery({ tone: 'coal', eyebrow: 'Portfólio', title: 'Marcas que já falam<br><span class="muted">com mais clareza.</span>', images: social, ratio: 'square' }),
    band({
      kicker: 'Postar todo mundo posta.',
      title: 'O que falta é conteúdo que <span class="ember">vira conversa de venda</span>.',
      sub: 'Por isso cada post nasce da sua Mensagem Base e tem uma função no caminho até a compra.',
    }),
    plans({
      title: 'Social media com estratégia.',
      sub: 'Sem fidelidade.',
      items: [
        { name: 'Starter', kicker: '4 conteúdos/mês', tag: 'Presença consistente.', price: { gated: 'R$ 800' }, period: '/mês', cta: pl('Starter'), features: ['Planejamento editorial mensal', 'Design com a identidade da marca', 'Legenda estratégica', 'Agendamento nas plataformas', 'Relatório mensal'], off: ['Reels e Stories estratégicos', 'Produção de foto e vídeo'] },
        { name: 'Profissional', kicker: '8 conteúdos/mês', featured: true, tag: 'Narrativa e frequência.', price: { gated: 'R$ 1.400' }, period: '/mês', cta: pl('Profissional'), features: ['Tudo do Starter', 'Reels e Stories com estratégia', 'Linha editorial alinhada ao negócio', 'Análise quinzenal de desempenho', 'Reunião mensal', 'Monitoramento de comentários e DMs'] },
        { name: 'Premium', kicker: '12 conteúdos/mês', tag: 'Gestão completa.', price: { gated: 'R$ 2.200' }, period: '/mês', cta: pl('Premium'), features: ['Gestão completa das redes', 'Produção de foto e vídeo mensal', 'Estratégia de crescimento de audiência', 'Relatório semanal', '2 reuniões mensais', 'Respostas em até 24h', 'Pautas com tendências do setor'] },
      ],
    }),
    faq({ tone: 'coal', items: [
      { q: 'Social media traz cliente?', a: 'Sozinho, raramente. Junto com anúncios e uma página de conversão, sustenta a decisão de compra. Por isso trabalhamos dentro do <a href="/marketing/">método completo</a>.' },
      { q: 'Quem aprova os conteúdos?', a: 'Você. Os conteúdos são aprovados semanalmente pelo grupo de WhatsApp antes de publicar.' },
    ] }),
    cta({ title: 'Conteúdo com função.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};
