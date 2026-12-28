import { waPage } from '../site.mjs';
import { btn, faq } from '../ui.mjs';

// Produção de conteúdo para negócios de comida, em parceria com a Pro7Mídia (pro7midia.com).
// Fotos e vídeo: acervo da Pro7Mídia, em /producao/assets/img/.
// Estilo em assets/css/producao.css e movimento em assets/js/producao.js.
const w = (x) => waPage('Produção', x);
const IMG = '/producao/assets/img';

// Largura real do arquivo "-1600" (algumas fotos têm menos que isso) e proporção
const WIDE = new Set(['porcoes', 'lanches-mesa']);
const REAL = { poke: 1350, 'pizza-margherita': 1350, recheio: 1350, molho: 1600, 'doce-morango': 1600 };
const pic = (n, alt, sizes = '100vw', extra = 'loading="lazy"') => {
  const full = WIDE.has(n) ? 1600 : REAL[n] || 1365;
  return `<img src="${IMG}/${n}-1000.webp" srcset="${IMG}/${n}-480.webp 480w, ${IMG}/${n}-1000.webp 1000w, ${IMG}/${n}-1600.webp ${full}w" sizes="${sizes}" width="1000" height="${WIDE.has(n) ? 667 : 1500}" alt="${alt}" ${extra}>`;
};

// Ingredientes soltos, recortados das próprias fotos (assets/img/soltos).
// Sufixo do arquivo = profundidade: nada (nítido), "-b" (desfocado), "-c" (bem desfocado, perto da câmera).
// x, y: posição na seção (%); s: tamanho (vw); v: velocidade na rolagem (negativo sobe mais rápido); r: giro; m: aparece no celular;
// mx, my: posição própria no celular, para não disputar com o texto.
const soltos = (...l) => `<div class="pd-soltos" aria-hidden="true">${l.map(([n, x, y, s, v, r, m, mx = x, my = y], i) => `<span class="pd-s${m ? '' : ' pd-s--d'}" data-v="${v}" data-r="${r}" style="--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%;--s:${s};--i:${i}"><img src="${IMG}/soltos/${n}.webp" alt="" width="320" height="320" loading="lazy" decoding="async"></span>`).join('')}</div>`;
// Na abertura eles saem do prato conforme ele cresce: dx, dy = para onde voam (vw, vh)
const salto = (...l) => `<div class="pd-soltos pd-soltos--hero" aria-hidden="true">${l.map(([n, x, y, s, dx, dy, r, m, mx = x, my = y], i) => `<span class="pd-s${m ? '' : ' pd-s--d'}" style="--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%;--s:${s};--dx:${dx}vw;--dy:${dy}vh;--r:${r}deg;--i:${i}"><img src="${IMG}/soltos/${n}.webp" alt="" width="320" height="320" decoding="async"></span>`).join('')}</div>`;

const CASAS = [
  { n: 'Pizzaria', img: 'pizza-azeitona', alt: 'Pizza de queijo e azeitona sobre mesa de madeira, com vinho tinto ao fundo', luz: 'Quente e lateral, para o queijo brilhar.', cena: 'A fatia saindo, a borda, a mesa dividida.', uso: 'Reels de fim de tarde e fotos para o delivery.' },
  { n: 'Hamburgueria', img: 'burger-montagem', alt: 'Mão finalizando um hambúrguer ao lado de um copo de chope', luz: 'Forte e direta, com cor viva.', cena: 'Montagem, corte ao meio, a mão que pega.', uso: 'Vídeos curtos e combos em destaque.' },
  { n: 'Japonês', img: 'sushi', alt: 'Travessa preta com sushis de salmão', luz: 'Suave, com fundo escuro e reflexo controlado.', cena: 'A travessa inteira e o detalhe de cada peça.', uso: 'Carrosséis e cardápio digital.' },
  { n: 'Lanches', img: 'lanche-prensado', alt: 'Lanche prensado cortado ao meio, com batata coberta de queijo', luz: 'Contrastada, com clima de noite.', cena: 'O recheio aberto e a porção que acompanha.', uso: 'Stories do dia e campanhas de delivery.' },
  { n: 'Cozinha leve', img: 'poke', alt: 'Bowl de salmão com manga, brócolis e cebola roxa sobre fundo preto', luz: 'Limpa, vista de cima.', cena: 'Ingredientes separados, frescor e cor.', uso: 'Feed organizado e fotos de cardápio.' },
  { n: 'Doces', img: 'doce-morango', alt: 'Doce de massa folhada com creme escorrendo e morangos', luz: 'Macia, com fundo profundo.', cena: 'O creme escorrendo, a primeira colherada.', uso: 'Reels de detalhe e datas comemorativas.' },
];

const CENAS = [
  { img: 'pizza-queijo', t: 'O fio do queijo', d: 'Dura dois segundos. A câmera já precisa estar pronta.', alt: 'Fatia de pizza sendo erguida com fios de queijo derretido' },
  { img: 'molho', t: 'O molho caindo', d: 'O gesto que faz a pessoa parar de rolar a tela.', alt: 'Molho cremoso sendo despejado sobre a caixa de lanche' },
  { img: 'burger-corte', t: 'O corte', d: 'Mostra o ponto da carne sem precisar de legenda.', alt: 'Hambúrguer cortado ao meio, segurado por duas mãos' },
  { img: 'recheio', t: 'O recheio', d: 'Tudo o que a embalagem esconde, à vista.', alt: 'Salgado aberto ao meio com recheio de queijo e brócolis' },
  { img: 'lanche-mao', t: 'A mão que pega', d: 'Quem assiste se imagina no lugar.', alt: 'Mão segurando um lanche com carne, tomate e alface' },
];

const PASSOS = [
  { img: 'pizza-vinho', alt: 'Fatia de pizza servida em prato de cerâmica ao lado de vinho', t: 'Sentamos à sua mesa', d: 'Conhecemos a empresa, o cardápio, o público e os pratos que você precisa vender mais. É daqui que saem o posicionamento e a direção de tudo.' },
  { img: 'pizzas-mesa', alt: 'Três pizzas de sabores diferentes sobre mesa de madeira', t: 'Montamos o roteiro', d: 'Definimos identidade, luz, cenas e lista de pratos. Você aprova antes, e a cozinha sabe o que preparar e em que ordem.' },
  { img: 'pizza-espatula', alt: 'Espátula erguendo uma fatia de pizza da forma', t: 'A equipe vai até você', d: 'Captação de foto e vídeo no seu espaço, com os seus pratos, em horário combinado para respeitar o seu movimento.' },
  { img: 'pizza-fatia', alt: 'Fatia de pizza com cebola roxa em prato branco', t: 'Servimos pronto', d: 'Edição, tratamento, legenda e formato certo para cada canal. Depois da sua aprovação, o conteúdo vai para o ar.' },
];

const ENTREGAS = [
  ['Reels e vídeos curtos', 'Roteiro, captação, cortes e legenda na tela.'],
  ['Fotos de cardápio e delivery', 'O prato como ele é, na luz que ele merece.'],
  ['Feed e carrosséis', 'Design com a identidade da sua empresa.'],
  ['Stories', 'Prato do dia, bastidor e chamada para pedir.'],
  ['Peças para anúncio', 'Versões pensadas para campanhas no Instagram e no Google.'],
];

const shot = (n, alt) => `<li class="${WIDE.has(n) ? 'is-wide' : ''}"><button type="button" class="zoom" data-zoom="${IMG}/${n}-1600.webp" aria-label="Ampliar: ${alt}">${pic(n, alt, WIDE.has(n) ? '(max-width: 734px) 90vw, 800px' : '(max-width: 734px) 45vw, 400px')}</button></li>`;

const FORMATOS = [
  { t: 'Captação avulsa', p: 'Para lançar um prato, renovar o cardápio ou abastecer o delivery.', l: ['Reunião de direção', 'Roteiro e lista de cenas', 'Captação de foto e vídeo', 'Edição e tratamento'], m: 'quero uma captação avulsa para o meu negócio de comida' },
  { t: 'Produção mensal', p: 'Para manter as redes vivas com conteúdo novo e a mesma identidade.', l: ['Tudo da captação', 'Planejamento editorial do mês', 'Reels, feed e stories', 'Design, legendas e publicação'], m: 'quero produção mensal de conteúdo para o meu negócio de comida' },
  { t: 'Produção com anúncios', p: 'Para o conteúdo chegar em quem está perto e com fome.', l: ['Tudo da produção mensal', 'Peças próprias para campanha', 'Gestão de tráfego pago', 'Acompanhamento e ajustes'], m: 'quero produção de conteúdo com anúncios para o meu negócio de comida' },
];

export default {
  path: '/producao/',
  priority: 0.9,
  service: true,
  ribbon: false,
  crumb: 'Produção',
  title: 'Produção de Conteúdo para Restaurantes e Delivery | Viskoo',
  description: 'Foto, vídeo e redes sociais para negócios de comida. Equipe de captação, direção e posicionamento exclusivo para a sua empresa, com Viskoo e Pro7Mídia.',
  image: '/producao/assets/img/og-producao.jpg',
  imageAlt: 'Mesa com lanches e batata coberta de queijo, em foto da Pro7Mídia',
  waText: 'Olá! Estou na página Produção e quero conteúdo para o meu negócio de comida.',
  bodyClass: 'pd',
  present: true, // botão "Assistir página"; a leitura das seções .pd-* fica em assets/js/apresentacao.js
  styles: '/assets/css/producao.css',
  scripts: '/assets/js/producao.js',
  body: `
    <section class="pd-hero" data-pd="pin">
      <div class="pd-hero-pin">
        <div class="pd-plate pd-plate--ring" aria-hidden="true"></div>
        <div class="pd-plate">${pic('pizza-margherita', 'Pizza margherita recém-saída do forno, com tomate, muçarela e manjericão', '100vw', 'fetchpriority="high"')}</div>
        ${salto(['basil1', 55, 17, 13, -34, -60, -90, 1, 20, 63], ['tomate', 56, 84, 11, -40, 50, 120, 1], ['azeitona', 93, 15, 8, 30, -50, 140], ['basil3-b', 47, 5, 8, -30, -40, -120], ['basil2-c', 97, 90, 24, 40, 40, 60, 1])}
        <div class="pd-hero-copy">
          <p class="pd-label">Produção para negócios de comida</p>
          <h1>Dá fome<br><span class="pd-blend">só de olhar.</span></h1>
          <p class="pd-lead">Foto, vídeo e redes sociais com equipe de captação e um posicionamento exclusivo para a sua empresa.</p>
          <div class="pd-ctas">${btn({ label: 'Quero produzir', href: w('quero produzir conteúdo para o meu negócio de comida'), size: 'lg' })}${btn({ label: 'Ver as fotos', href: '#galeria', style: 'ghost', size: 'lg' })}</div>
        </div>
        <p class="pd-hero-end">O cliente come primeiro<br>com os olhos.</p>
      </div>
    </section>

    <section class="pd-duo" data-pd="enter">
      ${soltos(['azeitona2-b', 7, 20, 12, -0.25, 50, 1, 6, 4], ['tomate-c', 97, 26, 22, -0.55, -40, 1, 103, 39], ['basil3', 87, 40, 8, -0.15, 70], ['basil1-b', 6, 88, 15, -0.4, -50])}
      <div class="pd-wrap pd-duo-head reveal">
        <h2 class="pd-h2">Duas agências.<br>Uma receita.</h2>
        <p class="pd-lead">A experiência da Pro7Mídia em fotografar comida, com a expertise estratégica da Viskoo. A foto desperta a vontade, e a estratégia faz o cliente escolher você.</p>
      </div>
      <div class="pd-circles">
        <div class="pd-c pd-c--v"></div>
        <div class="pd-c pd-c--p"></div>
        <div class="pd-c pd-c--v pd-c--top" aria-hidden="true"><div class="pd-lens">${pic('burger-batata', '', '(max-width: 734px) 90vw, 600px')}</div></div>
        <div class="pd-ct pd-ct--v"><img src="/assets/img/viskoo-branco.svg" alt="Viskoo" class="pd-logo" loading="lazy"><p>Estratégia<br>Identidade<br>Redes e anúncios</p></div>
        <div class="pd-ct pd-ct--p"><a href="https://pro7midia.com/" target="_blank" rel="noopener"><img src="${IMG}/pro7midia.png" alt="Pro7Mídia" class="pd-logo" width="900" height="259" loading="lazy"></a><p>Direção de cena<br>Captação<br>Edição</p></div>
      </div>
    </section>

    <section class="pd-pos" id="posicionamento">
      ${soltos(['basil2-b', 51, 7, 11, -0.3, 60, 1, 90, 0], ['tomate', 60, 86, 10, -0.2, -70], ['azeitona2-c', 0, 97, 20, -0.6, 40, 1, -2, 92])}
      <div class="pd-wrap pd-pos-copy">
        <p class="pd-label reveal">Posicionamento exclusivo</p>
        <h2 class="pd-h2 reveal">Um lugar que só<br><span class="pd-blend">a sua empresa ocupa.</span></h2>
        <p class="pd-lead reveal">Hambúrguer bonito, o concorrente também posta. Antes de ligar a câmera, definimos por que o cliente deve escolher você. Cada foto, vídeo e legenda passa a repetir essa resposta.</p>
        <ul class="pd-pos-list" role="list">
          <li class="reveal"><h3>O que só você serve</h3><p>A receita, o jeito ou a história que ninguém copia.</p></li>
          <li class="reveal"><h3>Para quem você cozinha</h3><p>O almoço corrido, a família de domingo, o pedido da madrugada.</p></li>
          <li class="reveal"><h3>Como você quer ser lembrado</h3><p>Uma linguagem visual reconhecida antes mesmo do logo.</p></li>
        </ul>
        <div class="pd-ctas reveal">${btn({ label: 'Quero o meu posicionamento', href: w('quero um posicionamento exclusivo para o meu negócio de comida'), size: 'lg' })}</div>
      </div>
      <figure class="pd-pos-img reveal">${pic('burger-chope', 'Hambúrguer com bacon e queijo servido com chope', '(max-width: 734px) 100vw, 60vw')}</figure>
    </section>

    <section class="pd-casas" id="exclusivo">
      ${soltos(['basil3-c', 98, 7, 24, -0.55, 50, 1, 102, 1], ['tomate', 77, 36, 9, -0.2, -60], ['azeitona', 32, 90, 8, -0.3, 80], ['morango-c', 1, 99, 22, -0.5, -40, 1])}
      <div class="pd-wrap">
        <div class="pd-casas-head reveal">
          <h2 class="pd-h2">Cada cozinha<br>pede uma direção.</h2>
          <p class="pd-lead">Nada de modelo pronto nem foto de banco de imagem. Luz, cena e linguagem nascem do seu cardápio. <span>Escolha a sua e veja como muda.</span></p>
        </div>
        <div class="pd-casas-grid">
          <div class="pd-tabs" role="tablist" aria-label="Tipos de cozinha">${CASAS.map((c, i) => `
            <button type="button" role="tab" id="casa-t${i}" aria-controls="casa-p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${c.n}</button>`).join('')}
          </div>
          <div class="pd-panels">${CASAS.map((c, i) => `
            <div class="pd-panel${i ? '' : ' is-on'}" role="tabpanel" id="casa-p${i}" aria-labelledby="casa-t${i}">
              <figure>${pic(c.img, c.alt, '(max-width: 734px) 92vw, 620px')}</figure>
              <dl><div><dt>Luz</dt><dd>${c.luz}</dd></div><div><dt>Cena</dt><dd>${c.cena}</dd></div><div><dt>Onde usar</dt><dd>${c.uso}</dd></div></dl>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="pd-cenas">
      ${soltos(['burger-c', 99, 8, 24, -0.45, 25, 1], ['basil1', 53, 26, 10, -0.2, -60], ['tomate-b', 96, 98, 14, -0.4, 60])}
      <div class="pd-wrap pd-row-head reveal">
        <h2 class="pd-h2">A cena que<br><span class="pd-blend">abre o apetite.</span></h2>
        <p class="pd-lead">Comida boa tem um instante certo. Nossa equipe de captação trabalha para não perder nenhum.</p>
      </div>
      <ul class="pd-strip reveal" role="list">${CENAS.map((c, i) => `
        <li class="pd-cena${i ? '' : ' is-on'}" tabindex="0">${pic(c.img, c.alt, '(max-width: 734px) 80vw, 760px')}<div class="pd-cena-t"><h3>${c.t}</h3><p>${c.d}</p></div></li>`).join('')}
      </ul>
    </section>

    <section class="pd-passos">
      ${soltos(['basil2', 50, 21, 11, -0.25, 70], ['azeitona-b', 96, 34, 13, -0.4, -60, 1], ['esfiha-c', 100, 60, 26, -0.6, 40, 1], ['tomate', 50, 79, 10, -0.25, -80], ['basil3-b', 95, 90, 13, -0.4, 60, 1])}
      <div class="pd-passos-media" aria-hidden="true">${PASSOS.map((p, i) => `<div class="pd-pm${i ? '' : ' is-on'}">${pic(p.img, '', '50vw')}</div>`).join('')}
      </div>
      <div class="pd-passos-list">
        <h2 class="pd-h2 reveal">Do fogão<br>ao feed.</h2>
        <ol role="list">${PASSOS.map((p, i) => `
          <li class="pd-passo" data-passo="${i}">
            <div class="pd-passo-img">${pic(p.img, p.alt, '92vw')}</div>
            <span class="pd-n">${i + 1}</span><h3>${p.t}</h3><p>${p.d}</p>
          </li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="pd-video">
      ${soltos(['morango', 37, 21, 11, -0.2, 40, 1], ['basil1-b', 3, 80, 16, -0.4, -50], ['sushi-c', 102, 1, 20, -0.55, 30, 1], ['azeitona', 7, 25, 8, -0.3, 80])}
      <div class="pd-wrap pd-video-grid">
        <figure class="pd-film reveal" data-film>
          <video muted loop playsinline preload="none" poster="${IMG}/batata.webp" width="576" height="1024" aria-label="Vídeo de uma porção de batata com carne desfiada e molho, produzido pela Pro7Mídia"><source src="${IMG}/batata.mp4" type="video/mp4"></video>
          <button type="button" class="film-play" aria-label="Reproduzir vídeo"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5v14l11-7z"/><path class="i-pause" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>
        </figure>
        <div>
          <h2 class="pd-h2 reveal">Parado já dá fome.<br><span class="pd-blend">Agora dá o play.</span></h2>
          <ul class="pd-entregas" role="list">${ENTREGAS.map(([t, d]) => `
            <li class="reveal"><h3>${t}</h3><p>${d}</p></li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <section class="pd-galeria" id="galeria" data-pd="enter">
      ${soltos(['tomate-c', 101, 22, 24, -0.6, 50, 1], ['basil2', 50, 60, 12, -0.25, -60, 1], ['morango-b', 2, 58, 15, -0.45, 40])}
      <div class="pd-wrap pd-row-head reveal">
        <h2 class="pd-h2">Tudo isto<br>foi servido de verdade.</h2>
        <p class="pd-lead">Pratos reais, de cozinhas reais. Toque em uma foto para ampliar.</p>
      </div>
      <ul class="pd-reel pd-reel--a" role="list">${[['porcoes', 'Duas porções com molho sobre mesa escura'], ['pizza-inteira', 'Pizza inteira na caixa'], ['katsu', 'Empanado japonês com molho e cebolinha'], ['burger-chope', 'Hambúrguer com bacon e copo de chope'], ['sushi', 'Travessa de sushis']].map((x) => shot(...x)).join('')}</ul>
      <ul class="pd-reel pd-reel--b" role="list">${[['esfiha-detalhe', 'Esfiha aberta de bacon e queijo em detalhe'], ['burger-batata', 'Hambúrguer com batata frita'], ['lanches-mesa', 'Seis lanches abertos lado a lado'], ['esfihas', 'Tábua com esfihas abertas de vários sabores'], ['poke', 'Bowl de salmão visto de cima']].map((x) => shot(...x)).join('')}</ul>
    </section>

    <section class="pd-formatos" id="formatos">
      ${soltos(['basil3-b', 97, 8, 14, -0.4, 60, 1], ['azeitona2-c', 0, 90, 20, -0.5, -50])}
      <div class="pd-wrap">
        <div class="pd-row-head reveal">
          <h2 class="pd-h2">Do tamanho<br>da sua fome.</h2>
          <p class="pd-lead">Três pontos de partida. O escopo é montado com você, conforme o cardápio e o ritmo da sua empresa.</p>
        </div>
        <div class="pd-fgrid">${FORMATOS.map((f) => `
          <article class="pd-f reveal"><h3>${f.t}</h3><p>${f.p}</p><ul role="list">${f.l.map((x) => `<li>${x}</li>`).join('')}</ul>${btn({ label: 'Pedir proposta', href: w(f.m), style: 'ghost' })}</article>`).join('')}
        </div>
      </div>
    </section>
${faq({ title: 'Antes de ir para a mesa.', eyebrow: '', items: [
  { q: 'As fotos são dos meus pratos?', a: 'Sim. A captação é feita com o que sai da sua cozinha. A edição cuida de luz e cor, e o prato continua sendo o que o cliente vai receber.' },
  { q: 'Preciso fechar o restaurante no dia da gravação?', a: 'Não necessariamente. Dá para gravar com a casa funcionando: o horário é combinado com você, e o roteiro já define os pratos e a ordem para a cozinha se organizar.' },
  { q: 'Onde a equipe atende?', a: 'A captação presencial acontece em São Carlos, Araraquara, Ibaté e região. Para outras cidades, consulte pelo WhatsApp.' },
  { q: 'Eu aprovo antes de publicar?', a: 'Sim. O roteiro é aprovado antes da captação, e os conteúdos passam por você antes de ir para o ar.' },
  { q: 'Quanto custa?', a: 'Depende da quantidade de pratos, vídeos e da frequência. Conte pelo WhatsApp o que você precisa e enviamos uma proposta sob medida.' },
] })}
    <section class="pd-fim">
      ${soltos(['basil1', 62, 30, 13, -0.2, -60, 1], ['tomate-b', 83, 58, 14, -0.35, 70, 1], ['basil2-c', 99, 88, 26, -0.6, 40, 1], ['azeitona', 79, 86, 8, -0.25, -80], ['basil3-c', 1, 12, 22, -0.5, 50])}
      ${pic('lanches-mesa', '', '100vw', 'loading="lazy" aria-hidden="true"')}
      <div class="pd-wrap reveal">
        <h2>A mesa está posta.</h2>
        <p class="pd-lead">Conte qual é o prato que todo mundo precisa conhecer.</p>
        <div class="pd-ctas">${btn({ label: 'Chamar no WhatsApp', href: w('quero produzir conteúdo para o meu negócio de comida'), size: 'lg' })}</div>
      </div>
    </section>`,
};
