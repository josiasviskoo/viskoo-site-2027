// Biblioteca de componentes do Viskoo Design System.
// Cada função recebe dados e devolve HTML. As páginas só montam blocos.

import { SITE, wa, NUMBERS, PROOFS, CASES, PILLARS, CLIENTS, YEARS, VISKOO_SITES_URL } from './site.mjs';

const arr = (x) => (Array.isArray(x) ? x : x ? [x] : []);
const attr = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const ext = (href = '') => /^https?:/.test(href) && !href.startsWith(SITE.url);

/* ---------------------------------------------------------------
   Peças básicas
   --------------------------------------------------------------- */

export const btn = ({ label, href, style = 'primary', size = '' }) =>
  `<a class="btn btn--${style}${size ? ` btn--${size}` : ''}" href="${attr(href)}"${ext(href) ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;

export const ctaRow = (ctas, extra = '') =>
  arr(ctas).length ? `<div class="cta-row${extra}">${arr(ctas).map((c, i) => btn({ style: i ? 'ghost' : 'primary', ...c })).join('')}</div>` : '';

const eyebrow = (text, tone = 'ember') => (text ? `<p class="eyebrow eyebrow--${tone}">${text}</p>` : '');

export const head = ({ eyebrow: e, tone, title, sub, center, h = 'h2', id }) => `
      <header class="section-head${center ? ' section-head--center' : ''} reveal">
        ${eyebrow(e, tone)}
        <${h} class="section-title"${id ? ` id="${id}"` : ''}>${title}</${h}>
        ${sub ? `<p class="section-sub">${sub}</p>` : ''}
      </header>`;

const section = ({ id, tone, cls = '', label }, inner) =>
  `\n    <section class="section${tone === 'coal' ? ' section--coal' : ''}${cls ? ` ${cls}` : ''}"${id ? ` id="${id}"` : ''}${label ? ` aria-label="${attr(label)}"` : ''}>${inner}\n    </section>`;

const railNav = `
        <div class="rail-nav">
          <button class="rail-btn" data-dir="-1" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M14.5 6 8.5 12l6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <button class="rail-btn" data-dir="1" aria-label="Próximo"><svg viewBox="0 0 24 24"><path d="m9.5 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>`;

const rail = (items, tag = 'ul') => `
      <div class="rail" data-rail>
        <${tag} class="rail-track" role="list">${items.join('')}
        </${tag}>${railNav}
      </div>`;

/* ---------------------------------------------------------------
   Hero
   --------------------------------------------------------------- */

export const hero = ({ eyebrow: e, tone = 'ember', title, sub, ctas, img, alt = '', h = 'h1', id, note, frame = 'low', eager = true, person }) => `
    <section class="hero${img ? (frame ? ` hero--${frame}` : '') : ' hero--text'}${person ? ' hero--expert' : ''}"${id ? ` id="${id}"` : ''}>
      <div class="hero-copy reveal">
        ${eyebrow(e, tone)}
        <${h} class="hero-title">${title}</${h}>
        ${sub ? `<p class="hero-sub">${sub}</p>` : ''}
        ${ctaRow(ctas)}
        ${note ? `<p class="hero-note">${note}</p>` : ''}
      </div>
      ${person ? `<figure class="hero-person"><img src="${person.src}" alt="${attr(person.alt)}" width="${person.w}" height="${person.h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></figure>\n      ` : ''}${img ? `<div class="hero-media" data-parallax><img src="${img}" alt="${attr(alt)}" width="1672" height="941"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}></div>` : '<div class="hero-glow" aria-hidden="true"></div>'}
    </section>`;

/** Faixa que liga um serviço ao pilar do método. */
export const pillarBand = (n, extra) => {
  const p = PILLARS.find((x) => x.n === n);
  return `
    <div class="pillar-band reveal">
      <a href="/#pilares">
        <span class="pillar-band-k">OPlanoÚnico™ · Pilar ${p.n}</span>
        <span class="pillar-band-name">${p.name}</span>
        <span class="pillar-band-text">${extra || p.text}</span>
        <span class="pillar-band-go" aria-hidden="true">›</span>
      </a>
    </div>`;
};

/** Banner discreto do Viskoo Sites (site por assinatura, compra direta). */
export const sitesBanner = () => `
    <aside class="sites-banner reveal" aria-label="Viskoo Sites">
      <a href="${VISKOO_SITES_URL}" target="_blank" rel="noopener">
        <span class="sites-banner-k"><img src="/assets/img/viskoo-icon.svg" alt="" width="18" height="18">Viskoo Sites</span>
        <span class="sites-banner-t">Quer algo mais simples e para já?</span>
        <span class="sites-banner-d">Assine online, responda um questionário e receba o site pronto em até 24 horas úteis.</span>
        <span class="sites-banner-go">Conhecer <span aria-hidden="true">›</span></span>
      </a>
    </aside>`;

/* ---------------------------------------------------------------
   Vitrine
   --------------------------------------------------------------- */

export const tiles = (items, label = '', id = '') => `
    <section class="grid"${id ? ` id="${id}"` : ''}${label ? ` aria-label="${attr(label)}"` : ''}>${items
      .map(
        (t) => `
      <article class="tile reveal"${t.bg ? ` style="--tile-bg:${t.bg}"` : ''}>
        <div class="tile-copy">
          ${eyebrow(t.eyebrow, t.tone || 'ember')}
          <h3 class="tile-title">${t.title}</h3>
          ${t.sub ? `<p class="tile-sub">${t.sub}</p>` : ''}
          ${ctaRow(t.ctas)}
        </div>
        ${t.img ? `<div class="tile-media"><img src="${t.img}" alt="${attr(t.alt || '')}" loading="lazy"></div>` : ''}
      </article>`
      )
      .join('')}
    </section>`;

export const features = ({ id, tone, eyebrow: e, title, sub, items, cols = 3, center }) =>
  section(
    { id, tone },
    `${head({ eyebrow: e, title, sub, center })}
      <div class="feats feats--${cols}">${items
        .map(
          (f) => `
        <article class="feat reveal">
          ${f.k ? `<span class="feat-k">${f.k}</span>` : ''}
          <h3>${f.t}</h3>
          <p>${f.d}</p>
        </article>`
        )
        .join('')}
      </div>`
  );

export const split = ({ id, tone, eyebrow: e, title, body = [], bullets = [], img, alt = '', reverse, ctas, imgFit = 'cover' }) =>
  section(
    { id, tone },
    `
      <div class="split${reverse ? ' split--rev' : ''}">
        <div class="split-copy reveal">
          ${eyebrow(e)}
          <h2 class="section-title">${title}</h2>
          ${arr(body).map((p) => `<p class="split-p">${p}</p>`).join('')}
          ${bullets.length ? `<ul class="checks" role="list">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
          ${ctaRow(ctas, ' cta-row--left')}
        </div>
        <figure class="split-media split-media--${imgFit} reveal"><img src="${img}" alt="${attr(alt)}" loading="lazy"></figure>
      </div>`
  );

export const steps = ({ id, tone, eyebrow: e, title, sub, items }) =>
  section(
    { id, tone },
    `${head({ eyebrow: e, title, sub })}${rail(
      items.map(
        (s, i) => `
          <li class="step">
            <span class="step-num">${s.n || String(i + 1).padStart(2, '0')}${s.unit ? `<small>${s.unit}</small>` : ''}</span>
            <h3>${s.t}</h3>
            <p>${s.d}</p>
          </li>`
      ),
      'ol'
    )}`
  );

/** Números com contagem animada. Aceita chaves de NUMBERS ou objetos. */
export const stats = ({ id, tone, eyebrow: e, title, sub, items }) => {
  const list = items.map((k) => (typeof k === 'string' ? NUMBERS[k] : k));
  const body = `
      <div class="stats stats--${list.length} reveal">${list
        .map(
          (n) => `
        <div class="stat"><strong class="stat-num" data-count="${n.count}"${n.years ? ' data-years' : ''} data-prefix="${attr(n.prefix || '')}" data-suffix="${attr(n.suffix || '')}">${n.prefix || ''}${n.count}${n.suffix || ''}</strong><span>${n.label}</span></div>`
        )
        .join('')}
      </div>`;
  return title ? section({ id, tone }, head({ eyebrow: e, title, sub }) + body) : section({ id, tone, cls: 'section--tight' }, body);
};

/** IA + gente: três etapas com um registro ilustrativo de rotina e o bloco "na contramão".
    Cada registro termina numa linha humana: a IA prepara, uma pessoa decide. */
export const aiHuman = ({ id = 'ia', eyebrow: e, title, sub, items, turn, img }) =>
  section(
    { id },
    `${
      img
        ? `<div class="ai-intro">${head({ eyebrow: e, title, sub })}
        <figure class="ai-figure reveal"><img src="${img.src}" srcset="${img.srcset}" sizes="(max-width: 734px) 88vw, 520px" alt="${attr(img.alt)}" width="1000" height="1000" loading="lazy" decoding="async"></figure>
      </div>`
        : head({ eyebrow: e, title, sub })
    }
      <div class="ai-grid">${items
        .map(
          (it) => `
        <article class="ai-card reveal">
          <p class="ai-k"><span>${it.n}</span>${it.k}</p>
          <h3>${it.t}</h3>
          <p class="ai-d">${it.d}</p>
          <div class="ai-log">
            <p class="ai-log-head" aria-hidden="true"><i></i><i></i><i></i><span>exemplo de rotina</span></p>
            <ul role="list" aria-label="Exemplo de rotina: ${attr(it.k)}">${it.log
              .map(([kind, txt]) => `<li class="ai-l ai-l--${kind}"><b aria-hidden="true">${{ ok: '✓', warn: '!', up: '↗', down: '↘', run: '›', eq: '≈', you: '●' }[kind] || '›'}</b>${txt}</li>`)
              .join('')}</ul>
          </div>
        </article>`
        )
        .join('')}
      </div>
      <div class="ai-turn">
        <div class="ai-turn-copy reveal">
          ${turn.eyebrow ? eyebrow(turn.eyebrow) : ''}
          <h3 class="ai-turn-title">${turn.title}</h3>
          ${arr(turn.body).map((p) => `<p>${p}</p>`).join('')}
        </div>
        <div class="ai-split reveal">
          <div class="ai-col"><h4>${turn.ai.title}</h4><ul role="list">${turn.ai.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>
          <div class="ai-col ai-col--human"><h4>${turn.human.title}</h4><ul role="list">${turn.human.items.map((x) => `<li>${x}</li>`).join('')}</ul></div>
          <p class="ai-sign">${turn.sign}</p>
          ${ctaRow(turn.ctas, ' cta-row--left')}
        </div>
      </div>`
  );

/** Faixa de destaque em fundo cinza: uma headline curta entre seções. */
export const band = ({ id, kicker, title, sub }) => `
    <section class="band"${id ? ` id="${id}"` : ''}>
      <div class="band-inner reveal">
        ${kicker ? `<p class="band-kicker">${kicker}</p>` : ''}
        <h2 class="band-title">${title}</h2>
        ${sub ? `<p class="band-sub">${sub}</p>` : ''}
      </div>
    </section>`;

/** Selos de parceria oficial, discretos, no fim da página. */
export const partners = ({ id = 'parceiros', label = 'Parceiros oficiais', items }) =>
  section(
    { id, cls: 'section--partners', label },
    `
      <div class="partners reveal">
        <p class="partners-label">${label}</p>
        <ul class="partners-list" role="list">${items
          .map(
            (p) => `
          <li class="partner"><img src="${p.src}" alt="${attr(p.name)}" width="${Math.round((p.w / 160) * 34)}" height="34" loading="lazy" decoding="async"><span>${p.tag}</span></li>`
          )
          .join('')}
        </ul>
      </div>`
  );

/** Carrossel infinito de logos de clientes.
    Cada logo recebe a mesma área visual: as largas ficam mais baixas e as quadradas mais altas,
    para nenhuma marca parecer maior que a outra. A segunda volta da faixa é só visual (aria-hidden). */
export const logos = ({ id = 'clientes', label = 'Empresas que confiam na Viskoo', items = CLIENTS, area = 7600, maxH = 54 }) => {
  const size = (c) => {
    const r = c.w / 160;
    const h = Math.min(maxH, Math.round(Math.sqrt(area / r)));
    return { w: Math.round(h * r), h };
  };
  const list = (hidden) =>
    items
      .map((c) => {
        const { w, h } = size(c);
        return `<li class="logos-item"><img src="${c.src}" alt="${hidden ? '' : attr(c.name)}" width="${w}" height="${h}" loading="lazy" decoding="async"></li>`;
      })
      .join('');
  return section(
    { id, cls: 'section--logos', label },
    `
      <p class="logos-label reveal">${label}</p>
      <div class="logos reveal">
        <div class="logos-track">
          <ul class="logos-set" role="list">${list(false)}</ul>
          <ul class="logos-set" aria-hidden="true">${list(true)}</ul>
        </div>
      </div>`
  );
};

export const proofs = ({ id = 'resultados', tone, eyebrow: e = 'Resultados', title = 'A gente não promete.<br><span class="muted">Mostra o print.</span>', sub, items = PROOFS, withStats = ['leads', 'lancamento', 'milhoes'] }) => {
  const list = withStats ? withStats.map((k) => NUMBERS[k]) : [];
  return section(
    { id, tone },
    `${head({ eyebrow: e, title, sub })}
      ${
        list.length
          ? `<div class="stats stats--3 reveal">${list
              .map(
                (n) => `
        <div class="stat"><strong class="stat-num" data-count="${n.count}"${n.years ? ' data-years' : ''} data-prefix="${attr(n.prefix || '')}" data-suffix="${attr(n.suffix || '')}">${n.prefix || ''}${n.count}${n.suffix || ''}</strong><span>${n.label}</span></div>`
              )
              .join('')}
      </div>`
          : ''
      }${rail(items.map((p) => `
          <li class="proof"><button class="zoom" data-zoom="${p.src}" aria-label="Ampliar: ${attr(p.alt)}"><img src="${p.src}" alt="${attr(p.alt)}" loading="lazy"></button></li>`))}`
  );
};

export const cases = ({ id = 'cases', tone = 'coal', eyebrow: e = 'Experiência', title = `Mais de <span data-count="${YEARS}" data-years>${YEARS}</span> anos.<br><span class="muted">Resultado no faturamento.</span>`, sub, items = CASES }) =>
  section(
    { id, tone },
    `${head({ eyebrow: e, title, sub })}
      <div class="cases">${items
        .map(
          (c) => `
        <article class="case reveal">
          <button class="case-media zoom" data-zoom="${c.img}" aria-label="Ampliar: ${attr(c.alt)}"><img src="${c.img}" alt="${attr(c.alt)}" loading="lazy"></button>
          <div class="case-copy">
            <p class="case-tag">${c.tag}</p>
            <h3>${c.title}</h3>
            <p>${c.text}</p>
          </div>
        </article>`
        )
        .join('')}
      </div>`
  );

export const gallery = ({ id, tone, eyebrow: e, title, sub, images, ratio = 'site' }) =>
  section(
    { id, tone },
    `${head({ eyebrow: e, title, sub })}${rail(
      images.map((src) => `
          <li class="shot shot--${ratio}"><button class="zoom" data-zoom="${src}" aria-label="Ampliar trabalho"><img src="${src}" alt="Trabalho desenvolvido pela Viskoo" loading="lazy"></button></li>`)
    )}`
  );

/* ---------------------------------------------------------------
   Planos (preços com o mesmo bloqueio mensal do site atual)
   --------------------------------------------------------------- */

const price = (p) => {
  if (!p) return '';
  if (typeof p === 'object' && p.gated) return `<span class="price" data-gated="${attr(p.gated)}">R$ •••</span>`;
  return `<span class="price">${p}</span>`;
};

const plan = (p) => `
        <article class="plan${p.featured ? ' plan--featured' : ''} reveal">
          ${p.badge || p.featured ? `<p class="plan-badge">${p.badge || 'Recomendado'}</p>` : ''}
          ${p.kicker ? `<p class="plan-kicker">${p.kicker}</p>` : ''}
          <h3 class="plan-name">${p.name}</h3>
          ${p.tag ? `<p class="plan-tag">${p.tag}</p>` : ''}
          <div class="plan-price">${price(p.price)}${p.period ? `<span class="plan-period">${p.period}</span>` : ''}</div>
          ${btn({ style: p.featured ? 'primary' : 'ghost', ...p.cta })}
          <ul class="plan-list" role="list">${arr(p.features)
            .map((f) => `<li>${f}</li>`)
            .join('')}${arr(p.off)
            .map((f) => `<li class="off">${f}</li>`)
            .join('')}</ul>
        </article>`;

export const plans = ({ id = 'planos', tone, eyebrow: e, title, sub, groups, items, note, gatedNote = true }) => {
  const gs = groups || [{ items }];
  const anyGated = gs.some((g) => g.items.some((p) => p.price && p.price.gated));
  const tabs =
    gs.length > 1
      ? `<div class="tabs reveal" role="tablist">${gs
          .map((g, i) => `<button class="tab${i ? '' : ' is-active'}" role="tab" aria-selected="${!i}" data-tab="${id}-${i}">${g.label}</button>`)
          .join('')}</div>`
      : '';
  const body = gs
    .map(
      (g, i) => `
      <div class="plans plans--${g.items.length}${gs.length > 1 ? ' tab-panel' : ''}${i ? '' : ' is-active'}"${gs.length > 1 ? ` data-panel="${id}-${i}" role="tabpanel"` : ''}>${g.items.map(plan).join('')}
      </div>${g.note ? `<p class="plans-note${gs.length > 1 ? ' tab-panel' : ''}${i ? '' : ' is-active'}"${gs.length > 1 ? ` data-panel="${id}-${i}"` : ''}>${g.note}</p>` : ''}`
    )
    .join('');
  const gn = anyGated && gatedNote ? `<p class="plans-note plans-note--gated">Valores apresentados no diagnóstico ou pelo link do mês. <a href="${wa('Olá! Quero saber os valores dos planos da Viskoo.')}" target="_blank" rel="noopener">Pedir valores no WhatsApp</a></p>` : '';
  return section({ id, tone }, `${head({ eyebrow: e, title, sub, center: true })}${tabs}${body}${note ? `<p class="plans-note">${note}</p>` : ''}${gn}`);
};

export const compare = ({ id, tone, eyebrow: e, title, sub, cols, rows }) =>
  section(
    { id, tone },
    `${head({ eyebrow: e, title, sub, center: true })}
      <div class="compare reveal"><table>
        <thead><tr><th></th>${cols.map((c, i) => `<th${i === cols.length - 1 ? ' class="hl"' : ''}>${c}</th>`).join('')}</tr></thead>
        <tbody>${rows
          .map(
            (r) =>
              `<tr><th scope="row">${r[0]}</th>${r
                .slice(1)
                .map((v, i) => `<td${i === r.length - 2 ? ' class="hl"' : ''}>${v === true ? '<span class="yes">✓</span>' : v === false ? '<span class="no" aria-label="Não incluso">×</span>' : v}</td>`)
                .join('')}</tr>`
          )
          .join('')}</tbody>
      </table></div>`
  );

export const faq = ({ id = 'faq', tone, eyebrow: e = 'Dúvidas', title = 'Antes de decidir.', items }) =>
  section(
    { id, tone },
    `${head({ eyebrow: e, title })}
      <div class="faq">${items
        .map(
          (q) => `
        <details class="faq-item reveal">
          <summary>${q.q}<span class="faq-x" aria-hidden="true"></span></summary>
          <div class="faq-a">${q.a}</div>
        </details>`
        )
        .join('')}
      </div>`
  );

export const versus = ({ id, tone, eyebrow: e, title, no, yes, noTitle = 'O que não é', yesTitle = 'O que é' }) =>
  section(
    { id, tone },
    `${title ? head({ eyebrow: e, title }) : ''}
      <div class="versus reveal">
        <div class="versus-col versus-col--no"><h3>${noTitle}</h3><ul role="list">${no.map((x) => `<li>${x}</li>`).join('')}</ul></div>
        <div class="versus-col versus-col--yes"><h3>${yesTitle}</h3><ul role="list">${yes.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      </div>`
  );

export const founder = ({ id = 'josias', tone = 'coal', eyebrow: e = '', title = 'Josias Viskoo.', body, ctas }) =>
  section(
    { id, tone },
    `
      <div class="founder">
        <figure class="founder-media reveal"><img src="/marketing/assets/img/josias-viskoo-marketing-819x1024.png" alt="Josias Viskoo, fundador da Viskoo" loading="lazy" width="819" height="1024"></figure>
        <div class="founder-copy reveal">
          ${eyebrow(e)}
          <h2 class="section-title">${title}</h2>
          ${arr(body).map((p) => `<p class="split-p">${p}</p>`).join('')}
          ${ctaRow(ctas, ' cta-row--left')}
        </div>
      </div>`
  );

export const cta = ({ kicker, title, sub, ctas, id }) => `
    <section class="manifesto"${id ? ` id="${id}"` : ''}>
      <div class="manifesto-inner">
        ${kicker ? `<p class="manifesto-kicker reveal">${kicker}</p>` : ''}
        <h2 class="manifesto-title manifesto-title--sm reveal">${title}</h2>
        ${sub ? `<p class="manifesto-sub reveal">${sub}</p>` : ''}
        ${ctaRow(arr(ctas).map((c) => ({ size: 'lg', ...c })), ' cta-row--center reveal')}
      </div>
    </section>`;

export const linkCards = ({ id, tone, eyebrow: e, title, sub, groups, h }) =>
  section(
    { id, tone },
    `${head({ eyebrow: e, title, sub, h })}${groups
      .map(
        (g) => `
      <div class="lc-group reveal">
        ${g.label ? `<h3 class="lc-label">${g.label}</h3>` : ''}
        <div class="lcs">${g.items
          .map(
            (c) => `
          <a class="lc" href="${c.href}"${ext(c.href) ? ' target="_blank" rel="noopener"' : ''}>
            ${c.tool ? `<span class="lc-tool">${c.tool}</span>` : ''}
            <span class="lc-name">${c.name}</span>
            <span class="lc-desc">${c.desc}</span>
            <span class="lc-go" aria-hidden="true">›</span>
          </a>`
          )
          .join('')}
        </div>
      </div>`
      )
      .join('')}`
  );

export const prose = ({ title, html, updated }) => `
    <section class="section prose-wrap">
      <article class="prose">
        <h1 class="hero-title">${title}</h1>
        ${html}
      </article>
    </section>`;

export const raw = (html) => html;
