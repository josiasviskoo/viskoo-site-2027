/* =========================================================
   Viskoo: modo apresentação ("Assistir página")
   Lê as seções da própria página e monta slides grandes e animados.
   Fim: tela de obrigado e, depois, os planos reais da página
   (a seção é movida para dentro da apresentação, então o link do mês
   que revela os preços continua valendo, e volta ao lugar ao sair).
   ========================================================= */
(() => {
  const btn = document.querySelector('[data-present]');
  if (!btn) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.getElementById('main');

  /* ---------- utilidades ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => [...(root || document).querySelectorAll(sel)];
  const txt = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
  // copia o HTML de um título sem as camadas de animação do site
  const clean = (el) => {
    if (!el) return '';
    const c = el.cloneNode(true);
    $$('.w', c).forEach((w) => w.replaceWith(document.createTextNode(w.textContent)));
    $$('[data-count]', c).forEach((n) => { n.removeAttribute('data-count'); n.removeAttribute('data-years'); });
    $$('a', c).forEach((a) => a.replaceWith(document.createTextNode(a.textContent)));
    return c.innerHTML.trim();
  };
  const imgSrc = (img) => (img ? img.currentSrc || img.src : '');
  const chunk = (arr, n) => { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; };

  const film = (root) => { const v = $('[data-film] video', root); return v ? { src: $('source', v).src, poster: v.poster } : null; };

  /* ---------- seções próprias da página Produção (.pd-*) ---------- */
  function producao(sec, slides) {
    const h = { eyebrow: txt($('.pd-label', sec)), title: clean($('h1, h2', sec)), sub: txt($('.pd-lead', sec)) };
    const items = (sel) => $$(sel, sec).map((c) => ({ t: txt($('h3', c)), d: txt($('p', c)), img: imgSrc($('img', c)) }));
    const cards = (list, n) => chunk(list, n).forEach((group) => slides.push({ type: 'cards', bg: 'black', items: group }));
    if (sec.matches('.pd-hero, .pd-fim')) {
      slides.push({ type: 'hero', bg: 'image', ...h, img: imgSrc($('.pd-plate img, :scope > img', sec)) });
    } else if (sec.matches('.pd-duo')) {
      slides.push({ type: 'statement', bg: 'black', ...h });
      slides.push({ type: 'list', bg: 'gray', items: $$('.pd-ct', sec).map((c) => ({ t: $('img', c).alt, d: clean($('p', c)).replace(/<br\s*\/?>/g, ' · ') })) });
    } else if (sec.matches('.pd-pos')) {
      slides.push({ type: 'media', bg: 'black', ...h, img: imgSrc($('.pd-pos-img img', sec)) });
      slides.push({ type: 'list', bg: 'gray', eyebrow: h.eyebrow, items: items('.pd-pos-list li').map(({ t, d }) => ({ t, d })) });
    } else if (sec.matches('.pd-casas')) {
      // o <span> do texto é instrução para as abas, que não existem no slide
      slides.push({ type: 'statement', bg: 'black', ...h, sub: txt($('.pd-lead', sec).firstChild) });
      const tabs = $$('.pd-tabs button', sec);
      cards($$('.pd-panel', sec).map((c, i) => ({ t: txt(tabs[i]), d: txt($('dd', c)), img: imgSrc($('img', c)) })), 3);
    } else if (sec.matches('.pd-cenas')) {
      slides.push({ type: 'statement', bg: 'black', ...h });
      cards(items('.pd-cena'), 3);
    } else if (sec.matches('.pd-passos')) {
      slides.push({ type: 'statement', bg: 'black', ...h });
      cards(items('.pd-passo'), 2);
    } else if (sec.matches('.pd-video')) {
      slides.push({ type: 'media', bg: 'black', ...h, bullets: $$('.pd-entregas h3', sec).map(txt), video: film(sec) });
    } else if (sec.matches('.pd-galeria')) {
      slides.push({ type: 'gallery', bg: 'black', ...h, imgs: $$('.pd-reel li:not(.is-wide) img', sec).slice(0, 4).map((i) => ({ src: imgSrc(i), alt: i.alt })) });
    }
  }

  /* ---------- leitura da página ---------- */
  function build() {
    const slides = [];
    let plans = null;
    const head = (sec) => {
      const h = $('.section-head', sec) || sec;
      return { eyebrow: txt($('.eyebrow', h)), title: clean($('.section-title', h)), sub: txt($('.section-sub', h)) };
    };
    const list = (sec, items, bg) => {
      const h = head(sec);
      if (h.title) slides.push({ type: 'statement', bg: 'black', ...h });
      chunk(items, items.length === 4 ? 4 : 3).forEach((group) => slides.push({ type: 'list', bg, eyebrow: h.eyebrow, items: group }));
    };

    $$(':scope > section, :scope > div > section', main).forEach((sec) => {
      if (sec.id === 'planos' || $('.plans, .pd-fgrid', sec)) { plans = plans || sec; return; }
      if (/(^|\s)pd-/.test(sec.className)) { producao(sec, slides); return; }
      if (sec.matches('.hero')) {
        const img = $('.hero-media img, .hero-person img', sec);
        slides.push({ type: 'hero', bg: img ? 'image' : 'black', eyebrow: txt($('.eyebrow', sec)), title: clean($('.hero-title', sec)), sub: txt($('.hero-sub', sec)), img: imgSrc(img) });
        return;
      }
      if (sec.matches('.band')) {
        slides.push({ type: 'statement', bg: 'white', eyebrow: txt($('.band-kicker', sec)), title: clean($('.band-title', sec)), sub: txt($('.band-sub', sec)) });
        return;
      }
      if (sec.matches('.manifesto')) {
        slides.push({ type: 'statement', bg: 'black', big: true, eyebrow: txt($('.manifesto-kicker', sec)), title: clean($('.manifesto-title', sec)), sub: txt($('.manifesto-sub', sec)) });
        return;
      }
      // logos de clientes
      if (sec.matches('.section--logos')) {
        slides.push({ type: 'logos', bg: 'gray', eyebrow: txt($('.logos-label', sec)), imgs: $$('.logos-set:not([aria-hidden]) img', sec).map((i) => ({ src: imgSrc(i), alt: i.alt })) });
        return;
      }
      // pilares em tiles (imagem + título)
      if (sec.matches('.grid') && $('.tile', sec)) {
        const items = $$('.tile', sec).map((c) => ({ k: txt($('.eyebrow', c)), t: clean($('.tile-title', c)), d: txt($('.tile-sub', c)), img: imgSrc($('.tile-media img', c)) }));
        chunk(items, 3).forEach((group) => slides.push({ type: 'cards', bg: 'black', items: group }));
        return;
      }
      // serviços como ferramentas
      if ($('.svc', sec)) {
        const h = head(sec);
        slides.push({ type: 'tools', bg: 'gray', ...h, items: $$('.svc', sec).map((c) => ({ k: txt($('.svc-cat', c)), t: txt($('.svc-name', c)) })) });
        return;
      }
      // prints de resultado: título + os prints + os números
      const proofs = $$('.proof img', sec);
      if (proofs.length) {
        const h = head(sec);
        slides.push({ type: 'gallery', bg: 'black', ...h, imgs: proofs.slice(0, 4).map((i) => ({ src: imgSrc(i), alt: i.alt })) });
        const st = $$('.stat', sec);
        if (st.length) slides.push({ type: 'stats', bg: 'gray', items: st.slice(0, 3).map((s) => { const n = $('.stat-num', s); return { n: `${n.dataset.prefix || ''}${n.dataset.count}${n.dataset.suffix || ''}`, d: txt($('span', s)) }; }) });
        return;
      }
      // galeria de trabalhos
      const shots = $$('.shot img', sec);
      if (shots.length) {
        const h = head(sec);
        slides.push({ type: 'gallery', bg: 'black', ...h, imgs: shots.slice(0, 4).map((i) => ({ src: imgSrc(i), alt: i.alt })) });
        return;
      }
      // cases: imagem + nome + resultado
      const caseEls = $$('.case', sec);
      if (caseEls.length) {
        const h = head(sec);
        if (h.title) slides.push({ type: 'statement', bg: 'gray', ...h });
        chunk(caseEls.map((c) => ({ k: txt($('.case-tag', c)), t: txt($('h3', c)), d: txt($('.case-copy p:last-child', c)), img: imgSrc($('.case-media img', c)) })), 3)
          .forEach((group) => slides.push({ type: 'cards', bg: 'black', items: group }));
        return;
      }
      const stats = $$('.stat', sec);
      if (stats.length) {
        const h = head(sec);
        if (h.title) slides.push({ type: 'statement', bg: 'black', ...h });
        slides.push({ type: 'stats', bg: 'gray', items: stats.slice(0, 3).map((s) => {
          const n = $('.stat-num', s);
          return { n: n.dataset.count ? `${n.dataset.prefix || ''}${n.dataset.count}${n.dataset.suffix || ''}` : txt(n), d: txt($('span', s)) };
        }) });
        return;
      }
      const founder = $('.founder', sec);
      if (founder) {
        slides.push({ type: 'media', bg: 'gray', eyebrow: txt($('.eyebrow', founder)), title: clean($('.section-title', founder)), sub: txt($('.split-p', founder)), img: imgSrc($('img', founder)), portrait: true });
        return;
      }
      const split = $('.split', sec);
      if (split) {
        const bullets = $$('.checks li', split).map(txt).slice(0, 4);
        slides.push({ type: 'media', bg: 'black', eyebrow: txt($('.eyebrow', split)), title: clean($('.section-title', split)), sub: bullets.length ? '' : txt($('.split-p', split)), bullets, img: imgSrc($('.split-media img', split)), video: film(split) });
        return;
      }
      const versus = $('.versus', sec);
      if (versus) {
        const h = head(sec);
        slides.push({ type: 'versus', bg: 'gray', ...h,
          no: { t: txt($('.versus-col--no h3', versus)), items: $$('.versus-col--no li', versus).map(txt) },
          yes: { t: txt($('.versus-col--yes h3', versus)), items: $$('.versus-col--yes li', versus).map(txt) } });
        return;
      }
      if ($('.ai-grid', sec)) {
        const intro = $('.ai-intro', sec);
        const h = head(sec);
        if (intro && $('.ai-figure img', intro)) slides.push({ type: 'media', bg: 'black', ...h, img: imgSrc($('.ai-figure img', intro)) });
        else if (h.title) slides.push({ type: 'statement', bg: 'black', ...h });
        slides.push({ type: 'list', bg: 'gray', eyebrow: h.eyebrow, items: $$('.ai-card', sec).map((c) => ({ k: txt($('.ai-k', c)), t: txt($('h3', c)), d: txt($('.ai-d', c)) })) });
        const turn = $('.ai-turn', sec);
        if (turn) slides.push({ type: 'versus', bg: 'black', title: clean($('.ai-turn-title', turn)), sub: '',
          no: { t: txt($('.ai-col h4', turn)), items: $$('.ai-col:not(.ai-col--human) li', turn).map(txt) },
          yes: { t: txt($('.ai-col--human h4', turn)), items: $$('.ai-col--human li', turn).map(txt) }, soft: true });
        return;
      }
      const feats = $$('.feat', sec);
      if (feats.length) { list(sec, feats.map((f) => ({ k: txt($('.feat-k', f)), t: txt($('h3', f)), d: txt($('p', f)) })), 'gray'); return; }
      const steps = $$('.step', sec);
      if (steps.length) { list(sec, steps.map((s) => ({ k: txt($('.step-num', s)), t: txt($('h3', s)), d: txt($('p', s)) })), 'gray'); return; }
      const lcs = $$('.lc', sec);
      if (lcs.length) { list(sec, lcs.slice(0, 9).map((c) => ({ k: txt($('.lc-tool', c)), t: txt($('.lc-name', c)), d: '' })), 'gray'); }
    });

    slides.push({ type: 'thanks', bg: 'black' });
    // fundos alternados: nunca dois iguais em sequência
    for (let i = 1; i < slides.length; i++) {
      const a = slides[i - 1].bg, b = slides[i].bg;
      if (a === b && b !== 'image') slides[i].bg = b === 'black' ? 'gray' : b === 'gray' ? 'black' : 'black';
    }
    if (plans) slides.push({ type: 'plans', bg: 'black', node: plans });
    return slides;
  }

  /* ---------- HTML de cada slide ---------- */
  const words = (html) => {
    // envolve cada palavra (fora das tags) para a entrada palavra por palavra
    let i = 0;
    return html.replace(/(<[^>]+>)|([^<\s]+)/g, (m, tag, word) => (tag ? tag : `<span class="pz-w"><span style="--d:${i++}">${word}</span></span>`));
  };
  const eb = (t) => (t ? `<p class="pz-eyebrow pz-in">${t}</p>` : '');
  const sub = (t) => (t ? `<p class="pz-sub pz-in">${t}</p>` : '');

  function render(s) {
    switch (s.type) {
      case 'hero':
        return `${s.img ? `<div class="pz-bgimg"><img src="${s.img}" alt=""></div>` : ''}
          <div class="pz-copy pz-center">${eb(s.eyebrow)}<h2 class="pz-title pz-title--xl">${words(s.title)}</h2>${sub(s.sub)}</div>`;
      case 'statement':
        return `<div class="pz-copy pz-center">${eb(s.eyebrow)}<h2 class="pz-title${s.big ? ' pz-title--grad' : ''}">${words(s.title)}</h2>${sub(s.sub)}</div>`;
      case 'list':
        return `<div class="pz-copy pz-wide">${eb(s.eyebrow)}<ol class="pz-list pz-list--${s.items.length}" role="list">${s.items
          .map((it) => `<li class="pz-in">${it.k ? `<span class="pz-k">${it.k}</span>` : ''}<strong>${it.t}</strong>${it.d ? `<span class="pz-d">${it.d}</span>` : ''}</li>`)
          .join('')}</ol></div>`;
      case 'stats':
        return `<div class="pz-copy pz-wide"><div class="pz-stats">${s.items
          .map((n) => `<div class="pz-in"><strong>${n.n}</strong><span>${n.d}</span></div>`)
          .join('')}</div></div>`;
      case 'media':
        return `<div class="pz-media${s.portrait ? ' pz-media--portrait' : ''}">
            <figure class="pz-fig pz-in">${s.video ? `<video src="${s.video.src}" poster="${s.video.poster}" muted loop playsinline preload="none"></video>` : `<img src="${s.img}" alt="">`}</figure>
            <div class="pz-copy">${eb(s.eyebrow)}<h2 class="pz-title pz-title--md">${words(s.title)}</h2>${sub(s.sub)}${
              s.bullets && s.bullets.length ? `<ul class="pz-checks" role="list">${s.bullets.map((b) => `<li class="pz-in">${b}</li>`).join('')}</ul>` : ''
            }</div></div>`;
      case 'versus':
        return `<div class="pz-copy pz-wide">${eb(s.eyebrow)}${s.title ? `<h2 class="pz-title pz-title--md">${words(s.title)}</h2>` : ''}
          <div class="pz-versus${s.soft ? ' pz-versus--soft' : ''}">
            <div class="pz-vcol pz-vcol--no pz-in"><h3>${s.no.t}</h3><ul role="list">${s.no.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>
            <div class="pz-vcol pz-vcol--yes pz-in"><h3>${s.yes.t}</h3><ul role="list">${s.yes.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>
          </div></div>`;
      case 'gallery':
        return `<div class="pz-copy pz-wide pz-center">${eb(s.eyebrow)}${s.title ? `<h2 class="pz-title pz-title--md">${words(s.title)}</h2>` : ''}
          <div class="pz-gallery pz-gallery--${s.imgs.length}">${s.imgs.map((im) => `<figure class="pz-in"><img src="${im.src}" alt="${im.alt || ''}"></figure>`).join('')}</div></div>`;
      case 'cards':
        return `<div class="pz-copy pz-wide"><div class="pz-cards pz-cards--${s.items.length}">${s.items
          .map((it) => `<article class="pz-in">${it.img ? `<div class="pz-card-img"><img src="${it.img}" alt=""></div>` : ''}<div class="pz-card-copy">${it.k ? `<span class="pz-k">${it.k}</span>` : ''}<strong>${it.t}</strong>${it.d ? `<span class="pz-d">${it.d}</span>` : ''}</div></article>`)
          .join('')}</div></div>`;
      case 'logos':
        return `<div class="pz-copy pz-wide pz-center">${eb(s.eyebrow)}<div class="pz-logos">${s.imgs.map((im) => `<img class="pz-in" src="${im.src}" alt="${im.alt}">`).join('')}</div></div>`;
      case 'tools':
        return `<div class="pz-copy pz-wide pz-center">${eb(s.eyebrow)}${s.title ? `<h2 class="pz-title pz-title--md">${words(s.title)}</h2>` : ''}${sub(s.sub)}
          <ul class="pz-tools" role="list">${s.items.map((it) => `<li class="pz-in">${it.k}</li>`).join('')}</ul></div>`;
      case 'thanks':
        return `<div class="pz-copy pz-center"><img class="pz-logo pz-in" src="${(document.documentElement.dataset.root || '/') + 'assets/img/viskoo-icon.svg'}" alt="" width="56" height="56">
          <h2 class="pz-title pz-title--xl pz-title--grad">${words('Obrigado.')}</h2>
          <p class="pz-sub pz-in">Josias Viskoo · Viskoo</p></div>`;
      case 'plans':
        return '<div class="pz-plans"></div>';
      default:
        return '';
    }
  }

  /* ---------- palco ---------- */
  let stage, track, bar, count, slides = [], idx = 0, placeholder = null;

  function open() {
    slides = build();
    stage = document.createElement('div');
    stage.className = 'pz';
    stage.setAttribute('role', 'dialog');
    stage.setAttribute('aria-modal', 'true');
    stage.setAttribute('aria-label', 'Apresentação da página');
    stage.innerHTML = `
      <div class="pz-bar"><i></i></div>
      <div class="pz-track">${slides.map((s, i) => `<section class="pz-slide pz-bg--${s.bg} pz-t--${s.type}" data-i="${i}" aria-hidden="true">${render(s)}</section>`).join('')}</div>
      <div class="pz-ui">
        <span class="pz-count"></span>
        <button class="pz-btn" data-go="-1" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M14.5 6 8.5 12l6 6"/></svg></button>
        <button class="pz-btn" data-go="1" aria-label="Próximo"><svg viewBox="0 0 24 24"><path d="m9.5 6 6 6-6 6"/></svg></button>
        <button class="pz-btn" data-fs aria-label="Tela cheia"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
        <button class="pz-btn" data-close aria-label="Sair da apresentação"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>`;
    document.body.appendChild(stage);
    document.body.classList.add('pz-open');
    track = $('.pz-track', stage);
    $$('.pz-tools li, .pz-logos img, .pz-gallery figure, .pz-cards article', stage).forEach((el) => el.style.setProperty('--i', [...el.parentNode.children].indexOf(el)));
    bar = $('.pz-bar i', stage);
    count = $('.pz-count', stage);

    // planos reais entram na apresentação
    const ps = slides.findIndex((s) => s.type === 'plans');
    if (ps > -1) {
      const node = slides[ps].node;
      placeholder = document.createComment('planos');
      node.parentNode.insertBefore(placeholder, node);
      $('.pz-plans', track.children[ps]).appendChild(node);
    }

    stage.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    stage.addEventListener('touchend', onTouchEnd, { passive: true });
    try { if (stage.requestFullscreen && window.matchMedia('(pointer: fine)').matches) stage.requestFullscreen().catch(() => {}); } catch (e) {}
    go(0, true);
    requestAnimationFrame(() => stage.classList.add('is-on'));
  }

  function close() {
    if (!stage) return;
    if (placeholder) { placeholder.parentNode.insertBefore($('.pz-plans > section', stage), placeholder); placeholder.remove(); placeholder = null; }
    document.removeEventListener('keydown', onKey);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    stage.remove();
    stage = null;
    document.body.classList.remove('pz-open');
    btn.focus();
  }

  function go(n, first) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (n === idx && !first) return;
    const prev = track.children[idx];
    const next = track.children[n];
    const dir = n >= idx ? 1 : -1;
    if (prev && prev !== next) {
      prev.classList.remove('is-active');
      prev.classList.add(dir > 0 ? 'is-out-left' : 'is-out-right');
      prev.setAttribute('aria-hidden', 'true');
      setTimeout(() => prev.classList.remove('is-out-left', 'is-out-right'), 900);
    }
    next.classList.remove('is-out-left', 'is-out-right');
    // reinicia as animações de entrada
    next.classList.remove('is-active');
    void next.offsetWidth;
    next.classList.add('is-active');
    next.setAttribute('aria-hidden', 'false');
    next.scrollTop = 0;
    // vídeo só toca no slide que está na tela
    $$('video', track).forEach((v) => { if (next.contains(v) && !reduce) { v.muted = true; v.play().catch(() => {}); } else v.pause(); });
    idx = n;
    bar.style.transform = `scaleX(${(n + 1) / slides.length})`;
    count.textContent = `${n + 1} / ${slides.length}`;
    stage.dataset.bg = slides[n].bg;
  }

  function onClick(e) {
    const t = e.target;
    if (t.closest('[data-close]')) return close();
    if (t.closest('[data-fs]')) {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (stage.requestFullscreen) stage.requestFullscreen().catch(() => {});
      return;
    }
    const g = t.closest('[data-go]');
    if (g) return go(idx + +g.dataset.go);
    // nos planos o clique é do conteúdo (abas, botões)
    if (t.closest('.pz-plans, a, button')) return;
    go(idx + (e.clientX < window.innerWidth * 0.3 ? -1 : 1));
  }

  function onKey(e) {
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); go(idx + 1); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(idx - 1); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1);
    else if (e.key === 'Escape' && !document.fullscreenElement) close();
    else if (e.key.toLowerCase() === 'f') stage.querySelector('[data-fs]').click();
  }

  let tx = 0, ty = 0;
  function onTouchStart(e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }
  function onTouchEnd(e) {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && !e.target.closest('.pz-plans .rail-track, .pz-plans .plans')) go(idx + (dx < 0 ? 1 : -1));
  }

  btn.addEventListener('click', open);
  if (reduce) document.documentElement.classList.add('pz-reduce');
  // atalho: ?apresentar abre direto (útil para mandar o link pronto)
  // ?apresentar=5 começa no slide 5
  const qp = new URLSearchParams(location.search);
  if (qp.has('apresentar')) window.addEventListener('load', () => { open(); const n = parseInt(qp.get('apresentar'), 10); if (n > 1) go(n - 1); });
})();
