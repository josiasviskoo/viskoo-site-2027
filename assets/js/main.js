/* Viskoo: interações do site */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Caminhos: o build grava a raiz relativa em <html data-root>.
     Aberto direto do disco (file://), pastas precisam de index.html. */
  const ROOT = document.documentElement.dataset.root || '/';
  const isFile = location.protocol === 'file:';
  const fixDir = (h) => (isFile && !/^[a-z]+:/i.test(h) ? h.replace(/\/(#|$)/, '/index.html$1') : h);
  const link = (h) => withGate(fixDir(h.startsWith('/') && !h.startsWith('//') ? ROOT + h.slice(1) : h));
  if (isFile) document.querySelectorAll('a[href]').forEach((a) => a.setAttribute('href', fixDir(a.getAttribute('href'))));

  /* ------------------------------------------------------
     Preços: liberados só com o link do mês (planos-gate.js)
     ------------------------------------------------------ */
  const GATE = window.PlanosGate && PlanosGate.isRevealed() ? PlanosGate.currentCode() : '';
  if (GATE) {
    document.querySelectorAll('[data-gated]').forEach((el) => { el.textContent = el.dataset.gated; });
    document.documentElement.classList.add('prices-on');
  }
  // Com o link do mês, o código acompanha a navegação interna: os preços
  // continuam visíveis ao trocar de página.
  const withGate = (href) => {
    if (!GATE || !href || href.startsWith('#')) return href;
    try {
      const u = new URL(href, location.href);
      if (u.protocol !== location.protocol || u.host !== location.host || u.searchParams.has(GATE)) return href;
      return href.replace(/^([^?#]*)(\?[^#]*)?(#.*)?$/, (m, path, q, h) => `${path}${q ? q + '&' : '?'}${GATE}${h || ''}`);
    } catch (e) { return href; }
  };
  if (GATE) document.querySelectorAll('a[href]').forEach((a) => a.setAttribute('href', withGate(a.getAttribute('href'))));

  /* ------------------------------------------------------
     Busca: dicionário de termos (src/search-terms.mjs) gerado em search-index.js.
     Ignora acentos, plural, palavras vazias e pequenos erros de digitação.
     ------------------------------------------------------ */
  const STOP = new Set('a o os as e ou de da do das dos d para pra pro pros com sem em no na nos nas num numa um uma uns umas ao aos meu minha meus minhas seu sua seus suas que qual como quero queria gostaria preciso precisa precisando fazer faz ter tem tenho por favor mais muito muita sobre eu voce voces vcs me mim se ser esta estao estou ta to isso essa esse algum alguma fica ficar ficou empresa negocio'.split(' '));
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const stem = (w) => (w.length > 4 && /(oes|aes)$/.test(w) ? w.slice(0, -3) + 'ao' : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
  const toks = (s) => norm(s).split(' ').filter((w) => w && !STOP.has(w)).map(stem);
  const lev = (a, b, max) => {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let rowMin = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        rowMin = Math.min(rowMin, cur[j]);
      }
      if (rowMin > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  };

  const searchIndex = (window.VK_SEARCH || []).map((e) => {
    const kw = e.k ? e.k.split('|') : [];
    const phrases = [e.t, ...kw].map(norm);
    const weights = new Map();
    const add = (list, w) => list.forEach((t) => weights.set(t, Math.max(weights.get(t) || 0, w)));
    add(toks(e.t), 4);
    kw.forEach((k) => add(toks(k), 3));
    add(toks(e.d).filter((t) => t.length >= 4), 1);
    return { ...e, phrases, tokens: [...weights] };
  });

  function search(q) {
    const qn = norm(q);
    if (qn.length < 2) return [];
    let qt = toks(q);
    if (!qt.length) qt = qn.split(' ');
    return searchIndex
      .map((e) => {
        let phrase = 0;
        e.phrases.forEach((p) => {
          if (p === qn) phrase = Math.max(phrase, 60);
          else if (qn.length >= 3 && p.startsWith(qn)) phrase = Math.max(phrase, 30);
          else if (p.length >= 4 && (' ' + qn + ' ').includes(' ' + p + ' ')) phrase = Math.max(phrase, 8 * p.split(' ').length);
        });
        let score = 0, hit = 0;
        qt.forEach((t) => {
          let best = 0;
          e.tokens.forEach(([tok, w]) => {
            let v = 0;
            if (tok === t) v = 4;
            else if (t.length >= 3 && tok.startsWith(t)) v = 2.5;
            else if (tok.length >= 4 && t.startsWith(tok)) v = 2;
            else if (t.length >= 4 && tok.length >= 4 && lev(t, tok, t.length >= 7 ? 2 : 1) <= (t.length >= 7 ? 2 : 1)) v = 2;
            best = Math.max(best, v * w);
          });
          if (best) hit++;
          score += best;
        });
        const cover = hit / qt.length;
        if (!phrase && qt.length > 1 && cover < 0.5) return null;
        const total = phrase + score * (0.5 + cover / 2) + (e.c === 'Serviço' ? 1 : 0);
        return total >= 4 ? { e, total } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.total - a.total)
      .slice(0, 6)
      .map((r) => r.e);
  }

  /* ------------------------------------------------------
     Navegação: flyouts com blur, cortina e busca
     ------------------------------------------------------ */
  const gn = document.getElementById('gn') || document.createElement('div');
  const hasNav = !!document.getElementById('gn');
  const flyout = document.getElementById('gn-flyout');
  const curtain = document.getElementById('gn-curtain');
  const panels = [...document.querySelectorAll('.fly')];
  const triggers = [...document.querySelectorAll('[data-flyout]')];
  const navH = () => (hasNav ? gn.querySelector('.gn-inner').offsetHeight : 0);
  let openTimer, closeTimer, current = null;

  function openFlyout(name) {
    clearTimeout(closeTimer);
    if (current === name) return;
    current = name;
    panels.forEach((p) => p.classList.toggle('is-active', p.dataset.panel === name));
    triggers.forEach((t) => t.classList.toggle('is-active', t.dataset.flyout === name));
    const active = panels.find((p) => p.dataset.panel === name);
    flyout.style.setProperty('--fly-h', `${navH() + active.offsetHeight}px`);
    flyout.setAttribute('aria-hidden', 'false');
    gn.classList.add('is-open');
    curtain.classList.add('is-visible');
    if (name === 'busca') { closeMobile(); setTimeout(() => searchInput.focus(), 200); }
  }

  function closeFlyout() {
    clearTimeout(openTimer);
    if (!hasNav) return;
    current = null;
    flyout.style.setProperty('--fly-h', '0px');
    flyout.setAttribute('aria-hidden', 'true');
    gn.classList.remove('is-open');
    curtain.classList.remove('is-visible');
    triggers.forEach((t) => t.classList.remove('is-active'));
    setTimeout(() => { if (!current) panels.forEach((p) => p.classList.remove('is-active')); }, 400);
  }

  triggers.forEach((t) => {
    const name = t.dataset.flyout;
    if (name === 'busca') {
      t.addEventListener('click', () => (current === 'busca' ? closeFlyout() : openFlyout('busca')));
      return;
    }
    t.addEventListener('mouseenter', () => {
      clearTimeout(openTimer);
      openTimer = setTimeout(() => openFlyout(name), current ? 0 : 160);
    });
    t.addEventListener('mouseleave', () => clearTimeout(openTimer));
    t.querySelector('a').addEventListener('focus', () => openFlyout(name));
  });

  gn.addEventListener('mouseleave', () => {
    if (current === 'busca') return;
    closeTimer = setTimeout(closeFlyout, 220);
  });
  gn.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  if (curtain) curtain.addEventListener('click', closeFlyout);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeFlyout(); closeMobile(); }
  });

  // Busca rápida
  const searchInput = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const resultsTitle = results && results.previousElementSibling;
  const quick = ['Agendar diagnóstico', 'Resultados de clientes', 'OPlanoÚnico™: o método Viskoo', 'Tráfego pago (Google Ads e Meta Ads)', 'White label para agências'];
  const escHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ext = (h) => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
  const waAsk = (q) => `https://wa.me/5516993438187?text=${encodeURIComponent(`Olá! Procurei por "${q}" no site da Viskoo e queria ajuda.`)}`;
  function renderResults(q = '') {
    const typed = norm(q).length >= 2;
    if (resultsTitle) resultsTitle.textContent = typed ? 'Resultados' : 'Links rápidos';
    results.classList.toggle('fly-hits', typed);
    if (!typed) {
      results.innerHTML = quick.map((n) => searchIndex.find((s) => s.t === n)).filter(Boolean)
        .map((s) => `<li><a href="${link(s.u)}"${ext(s.u)}>${s.t}</a></li>`).join('');
    } else {
      const list = search(q);
      results.innerHTML = (list.length
        ? list.map((s) => `<li class="fly-hit"><a href="${link(s.u)}"${ext(s.u)}><span class="fly-hit-t">${s.t}<em>${s.c}</em></span><span class="fly-hit-d">${s.d}</span></a></li>`).join('')
        : `<li class="fly-none">Não encontramos “${escHtml(q)}” no site.</li>`) +
        `<li class="fly-ask"><a href="${waAsk(q)}" target="_blank" rel="noopener">${list.length ? 'Não é isso?' : 'Pergunte direto pra gente:'} falar no WhatsApp sobre “${escHtml(q)}”</a></li>`;
    }
    if (current === 'busca') {
      const active = panels.find((p) => p.dataset.panel === 'busca');
      flyout.style.setProperty('--fly-h', `${navH() + active.offsetHeight}px`);
    }
  }
  if (hasNav) {
    renderResults();
    searchInput.addEventListener('input', (e) => renderResults(e.target.value));
    // Enter abre o primeiro resultado; setas percorrem a lista
    searchInput.addEventListener('keydown', (e) => {
      const first = results.querySelector('a');
      if (e.key === 'Enter' && first) { e.preventDefault(); first.click(); }
      if (e.key === 'ArrowDown' && first) { e.preventDefault(); first.focus(); }
    });
    results.addEventListener('keydown', (e) => {
      const links = [...results.querySelectorAll('a')];
      const i = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? links[i - 1] : searchInput).focus(); }
    });
  }

  // Menu mobile
  const burger = document.getElementById('gn-burger');
  const mobile = document.getElementById('gn-mobile');
  if (mobile) mobile.querySelectorAll('a').forEach((a, i) => a.style.setProperty('--i', i));
  function closeMobile() {
    if (!hasNav) return;
    gn.classList.remove('is-mobile-open');
    burger.setAttribute('aria-expanded', 'false');
    mobile.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }
  if (burger) burger.addEventListener('click', () => {
    const open = !gn.classList.contains('is-mobile-open');
    if (!open) return closeMobile();
    closeFlyout();
    gn.classList.add('is-mobile-open');
    burger.setAttribute('aria-expanded', 'true');
    mobile.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  });

  /* ------------------------------------------------------
     Trilhos horizontais
     ------------------------------------------------------ */
  document.querySelectorAll('[data-rail]').forEach((rail) => {
    const tr = rail.querySelector('.rail-track');
    const [prev, next] = rail.querySelectorAll('.rail-btn');
    const step = () => {
      const card = tr.firstElementChild;
      return card ? (card.offsetWidth + 20) * Math.max(1, Math.floor(tr.clientWidth / (card.offsetWidth + 20)) - 1) : 300;
    };
    const update = () => {
      prev.disabled = tr.scrollLeft < 4;
      next.disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4;
    };
    prev.addEventListener('click', () => tr.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => tr.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    tr.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ------------------------------------------------------
     Revelação ao rolar
     ------------------------------------------------------ */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    if (el.classList.contains('tile')) el.style.transitionDelay = `${(i % 2) * 90}ms`;
    io.observe(el);
  });

  // Pilares e cartões entram em cascata
  document.querySelectorAll('.rail-track').forEach((tr) => {
    [...tr.children].forEach((c, i) => {
      c.classList.add('reveal');
      c.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
      // depois de entrar, devolve o controle do hover ao componente
      c.addEventListener('transitionend', function done(e) {
        if (e.propertyName !== 'opacity') return;
        c.classList.remove('reveal', 'is-in');
        c.style.transitionDelay = '';
        c.removeEventListener('transitionend', done);
      });
      io.observe(c);
    });
  });

  /* Cartões lado a lado entram em cascata (grade de IA, cases, planos, números...) */
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.classList.contains('tile') || el.style.transitionDelay) return;
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    if (sibs.length < 2) return;
    el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 5) * 90}ms`;
    // depois de entrar, tira o atraso para não atrasar o hover
    el.addEventListener('transitionend', function done(e) {
      if (e.target !== el || e.propertyName !== 'opacity') return;
      el.style.transitionDelay = '';
      el.removeEventListener('transitionend', done);
    });
  });

  /* Títulos sobem palavra por palavra, com máscara */
  if (!reduceMotion) {
    document.querySelectorAll('.section-title, .band-title').forEach((title) => {
      if (title.closest('.hero') || title.querySelector('[data-count]')) return;
      let i = 0;
      const walk = (node) => {
        [...node.childNodes].forEach((n) => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              const w = document.createElement('span'); w.className = 'w';
              const inner = document.createElement('span'); inner.textContent = part;
              inner.style.transitionDelay = `${120 + i++ * 55}ms`;
              w.appendChild(inner); frag.appendChild(w);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
        });
      };
      walk(title);
      title.classList.add('words');
      if (!title.closest('.reveal')) { title.classList.add('reveal'); io.observe(title); }
    });
  }

  /* ------------------------------------------------------
     "Exemplo de rotina": as linhas são digitadas quando o painel aparece
     ------------------------------------------------------ */
  if (!reduceMotion) {
    const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
    const typeLog = async (log) => {
      const lines = log._lines;
      await wait(500);
      for (const [i, l] of lines.entries()) {
        l.li.classList.add('is-on', 'is-caret');
        await wait(160);
        for (let n = 1; n <= l.text.length; n++) {
          l.typed.textContent = l.text.slice(0, n);
          l.rest.textContent = l.text.slice(n);
          await wait(24 + Math.random() * 32);
        }
        // a última linha fica com o cursor piscando
        if (i === lines.length - 1) { l.li.classList.add('is-idle'); break; }
        await wait(260);
        l.li.classList.remove('is-caret');
      }
    };
    const logIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        logIO.unobserve(en.target);
        typeLog(en.target);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.ai-log').forEach((log) => {
      log._lines = [...log.querySelectorAll('.ai-l')].map((li) => {
        const node = li.lastChild;
        const box = document.createElement('span');
        const typed = document.createElement('span'); typed.className = 'ai-typed';
        const rest = document.createElement('span'); rest.className = 'ai-rest';
        const text = node.textContent;
        rest.textContent = text;
        box.append(typed, rest);
        node.replaceWith(box);
        return { li, typed, rest, text };
      });
      log.classList.add('is-typing');
      logIO.observe(log);
    });
  }

  /* ------------------------------------------------------
     Zoom suave das imagens hero conforme a rolagem
     ------------------------------------------------------ */
  if (!reduceMotion) {
    const media = [...document.querySelectorAll('[data-parallax] img')];
    let ticking = false;
    const onScroll = () => {
      media.forEach((img) => {
        const r = img.parentElement.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, 1 - (r.top + r.height) / (window.innerHeight + r.height)));
        img.style.setProperty('--s', (1.1 - p * 0.1).toFixed(4));
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();
  }

  /* Imagem ausente: esconde e deixa o fundo gradiente aparecer */
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => { img.style.visibility = 'hidden'; });
  });

  /* Tempo de Viskoo (fundada em 2012): recalcula com o ano do navegador */
  const vkYears = new Date().getFullYear() - 2012;
  document.querySelectorAll('[data-vk-years]').forEach((el) => { el.textContent = vkYears; });
  document.querySelectorAll('[data-years]').forEach((el) => {
    el.dataset.count = vkYears;
    el.textContent = (el.dataset.prefix || '') + vkYears + (el.dataset.suffix || '');
  });

  /* Números aparecem já no valor final (sem contagem: nada de "+3 anos" no caminho) */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      countIO.unobserve(en.target);
      en.target.classList.add('is-landed');
    });
  }, { threshold: 0.6 });
  if (!reduceMotion) document.documentElement.classList.add('vk-count-ready');
  if (!reduceMotion) document.querySelectorAll('[data-count]').forEach((el) => countIO.observe(el));

  /* Qualquer link do menu fecha menus (âncoras na mesma página não recarregam) */
  gn.addEventListener('click', (e) => { if (e.target.closest('a')) { closeFlyout(); closeMobile(); } });

  /* ------------------------------------------------------
     Abas dos planos
     ------------------------------------------------------ */
  document.querySelectorAll('.tabs').forEach((tabs) => {
    const sec = tabs.closest('section');
    tabs.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.querySelectorAll('.tab').forEach((t) => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', t === tab); });
        sec.querySelectorAll('.tab-panel').forEach((p) => {
          const on = p.dataset.panel === tab.dataset.tab;
          p.classList.toggle('is-active', on);
          if (on) p.querySelectorAll('.reveal').forEach((r) => r.classList.add('is-in'));
        });
      });
    });
  });

  /* ------------------------------------------------------
     Lightbox: prints, cases e portfólio
     ------------------------------------------------------ */
  const lb = document.getElementById('lightbox');
  if (lb) {
    const lbImg = lb.querySelector('img');
    let last = null;
    const closeLb = () => { lb.hidden = true; document.body.classList.remove('no-scroll'); if (last) last.focus(); };
    document.addEventListener('click', (e) => {
      const z = e.target.closest('[data-zoom]');
      if (!z) return;
      last = z;
      lbImg.src = z.dataset.zoom;
      lbImg.alt = (z.querySelector('img') || {}).alt || '';
      lb.hidden = false;
      document.body.classList.add('no-scroll');
      lb.querySelector('.lightbox-x').focus();
    });
    lb.addEventListener('click', (e) => { if (e.target !== lbImg) closeLb(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });
  }

  /* ------------------------------------------------------
     Vídeos [data-film]: tocam só quando visíveis e respeitam a pausa de quem assiste
     ------------------------------------------------------ */
  document.querySelectorAll('[data-film]').forEach((film) => {
    const v = film.querySelector('video');
    const b = film.querySelector('.film-play');
    let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sync = () => { b.classList.toggle('is-playing', !v.paused); b.setAttribute('aria-label', v.paused ? 'Reproduzir vídeo' : 'Pausar vídeo'); };
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    b.addEventListener('click', () => { paused = !v.paused; if (paused) v.pause(); else v.play(); });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !paused) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.35 }).observe(v);
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
