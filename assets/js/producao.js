// Página /producao/: movimento ligado à rolagem, cozinhas, cenas, passos e vídeo.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (n) => Math.min(1, Math.max(0, n));

  /* Progresso da rolagem em --p (0 a 1). "pin": trecho fixo; "enter": do surgir até sair da tela */
  if (!reduce) {
    const els = $$('[data-pd]');
    let tick = false;
    const run = () => {
      tick = false;
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        let p;
        if (el.dataset.pd === 'pin') p = clamp((48 - r.top) / (r.height - vh) / 0.85);
        else if (el.classList.contains('pd-duo')) {
          const c = el.querySelector('.pd-circles').getBoundingClientRect();
          p = clamp((vh - c.top) / (vh * 0.5 + c.height * 0.5));
        } else p = clamp((vh - r.top) / (vh + r.height));
        el.style.setProperty('--p', p.toFixed(4));
        if (el.dataset.pd === 'pin') el.classList.toggle('is-open', p > 0.3);
      });
    };
    const ask = () => { if (!tick) { tick = true; requestAnimationFrame(run); } };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    run();
  }

  /* Ingredientes soltos: cada um sobe e gira na sua velocidade, com um leve atraso */
  const grupos = $$('.pd-soltos').map((el) => ({
    el, on: false, hero: el.classList.contains('pd-soltos--hero'),
    itens: $$('.pd-s', el).map((s) => ({ s, v: +s.dataset.v, r: +s.dataset.r, y: s.offsetTop + s.offsetHeight / 2, c: null })),
  }));
  if (!reduce && grupos.length) {
    let raf = 0;
    const passo = () => {
      raf = 0;
      const vh = window.innerHeight;
      const vis = grupos.filter((g) => g.on && !g.hero);
      const tops = vis.map((g) => g.el.getBoundingClientRect().top);
      let anda = false;
      vis.forEach((g, i) => g.itens.forEach((o) => {
        // 0 quando o ingrediente está no meio da tela
        const alvo = Math.max(-1.5, Math.min(1.5, (tops[i] + o.y) / vh - 0.5));
        o.c = o.c === null ? alvo : o.c + (alvo - o.c) * 0.12;
        if (Math.abs(alvo - o.c) > 0.0005) anda = true; else o.c = alvo;
        o.s.style.transform = `translate3d(0, ${(-o.c * o.v * vh).toFixed(1)}px, 0) rotate(${(o.c * o.r).toFixed(2)}deg)`;
      }));
      if (anda) pede();
    };
    const pede = () => { if (!raf) raf = requestAnimationFrame(passo); };
    const olho = new IntersectionObserver((es) => {
      es.forEach((e) => {
        const g = grupos.find((x) => x.el === e.target);
        g.on = e.isIntersecting;
        g.el.classList.toggle('is-vis', g.on);
        if (!g.on) g.itens.forEach((o) => { o.c = null; });
      });
      pede();
    }, { rootMargin: '40% 0px' });
    grupos.forEach((g) => olho.observe(g.el));
    // as posições em % mudam quando a seção muda de altura
    const mede = new ResizeObserver(() => {
      grupos.forEach((g) => g.itens.forEach((o) => { o.y = o.s.offsetTop + o.s.offsetHeight / 2; }));
      pede();
    });
    grupos.forEach((g) => mede.observe(g.el));
    window.addEventListener('scroll', pede, { passive: true });
  }

  /* Cozinhas (abas com setas do teclado) */
  const tabs = $$('.pd-tabs [role="tab"]');
  const pick = (t, focus) => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).classList.toggle('is-on', on);
    });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      pick(tabs[(i + d + tabs.length) % tabs.length], true);
    });
  });

  /* Cenas: abre ao passar o mouse, tocar ou focar */
  const cenas = $$('.pd-cena');
  cenas.forEach((c) => ['pointerenter', 'click', 'focus'].forEach((ev) =>
    c.addEventListener(ev, () => cenas.forEach((x) => x.classList.toggle('is-on', x === c)))));

  /* Passos: a foto acompanha o texto do centro da tela */
  const fotos = $$('.pd-pm');
  const passos = $$('.pd-passo');
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const n = +e.target.dataset.passo;
    passos.forEach((p, i) => p.classList.toggle('is-on', i === n));
    fotos.forEach((f, i) => f.classList.toggle('is-on', i <= n));
  }), { rootMargin: '-50% 0px -50% 0px' });
  passos.forEach((p) => io.observe(p));
  if (passos[0]) passos[0].classList.add('is-on');

  /* Vídeo: toca só quando visível, e respeita a pausa de quem assiste */
  const v = document.querySelector('.pd-film video');
  if (v) {
    const b = document.querySelector('.pd-play');
    let paused = reduce;
    const sync = () => { b.classList.toggle('is-playing', !v.paused); b.setAttribute('aria-label', v.paused ? 'Reproduzir vídeo' : 'Pausar vídeo'); };
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    b.addEventListener('click', () => { paused = !v.paused; if (paused) v.pause(); else v.play(); });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !paused) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.35 }).observe(v);
  }
})();
