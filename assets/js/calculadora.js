/* Calculadora de orçamento: mesmos itens e preços do site atual.
   Os valores só aparecem com o link do mês (PlanosGate). */
(function () {
  var RECURRING = [
    { id: 'sm', name: 'Social Media', desc: 'Planejamento, design e publicação de conteúdo para redes sociais.', tiers: [
      { label: '4 conteúdos/mês', price: 800 }, { label: '8 conteúdos/mês', price: 1400 }, { label: '12 conteúdos/mês', price: 2200 }
    ] },
    { id: 'mkt', name: 'Marketing', desc: 'Estratégia de marketing digital, campanhas e posicionamento de marca.', tiers: [
      { label: 'Essencial', price: 1200 }, { label: 'Marketing Completo', price: 2400 }, { label: 'Full Service', price: 4000 }
    ] },
    { id: 'trafego', name: 'Tráfego Pago', desc: 'Gestão de campanhas de anúncios (Meta, Google) com otimização contínua.', tiers: [
      { label: 'Nível 01', price: 797 }, { label: 'Nível 02 — Diagnóstico', price: 897 }, { label: 'Nível 03 — Criativo', price: 2200 }
    ] },
    { id: 'trafego-parceiro', name: 'Tráfego Pago para Parceiros', desc: 'Gestão de tráfego white-label para parceiros com carteira de clientes.', tiers: [
      { label: '1 cliente', price: 350 }, { label: 'Até 3 clientes', price: 1000 }, { label: 'Até 5 clientes', price: 1600 }, { label: 'Até 10 clientes', price: 2800 }
    ] },
    { id: 'seo', name: 'SEO/GEO', desc: 'Otimização para buscadores tradicionais e busca por IA (GEO).', tiers: [
      { label: 'SEO Local', price: 700 }, { label: 'Regional + GEO', price: 1400 }, { label: 'Nacional', price: 2500 }
    ] },
    { id: 'tv', name: 'Viskoo TV', desc: 'Sinalização digital para telas no ponto físico do negócio.', tiers: [
      { label: '1 tela', price: 250 }, { label: 'Até 3 telas', price: 450 }, { label: 'Telas ilimitadas', price: 700 }
    ] },
    { id: 'loja', name: 'Loja Virtual (assinatura)', desc: 'Loja virtual própria, com hospedagem inclusa e suporte mensal.', tiers: [
      { label: 'Starter', price: 299 }, { label: 'Completo', price: 499 }
    ] },
    { id: 'lp', name: 'Landing Page (assinatura)', desc: 'Página de conversão dedicada, em modelo de assinatura mensal.', tiers: [
      { label: 'Layout Pronto', price: 220 }, { label: 'Layout Exclusivo', price: 370 }, { label: 'One-Page Completa', price: 600 }
    ] },
    { id: 'host', name: 'Hospedagem', desc: 'Infraestrutura para manter sites e sistemas no ar com segurança.', tiers: [
      { label: '15Gb SSD', price: 79 }, { label: '60Gb SSD', price: 119 }, { label: '80Gb SSD', price: 149 }
    ] },
    { id: 'aut-manut', name: 'Automações — Manutenção', desc: 'Acompanhamento e manutenção mensal de automações já implementadas.', tiers: [
      { label: 'Recorrente', price: 450 }
    ] },
    { id: 'ai-manut', name: 'Agentes IA — Manutenção', desc: 'Acompanhamento e manutenção mensal de agentes de IA em operação.', tiers: [
      { label: 'Recorrente', price: 500 }
    ] },
    { id: 'gn-gestao', name: 'Google Negócios — Gestão', desc: 'Gestão mensal do perfil no Google (posts, avaliações, visibilidade).', tiers: [
      { label: 'Mensal', price: 220 }
    ] }
  ];

  var ONETIME = [
    { id: 'site', name: 'Site Institucional', desc: 'Site institucional completo, sob medida para o negócio.', tiers: [
      { label: 'Starter', price: 1800 }, { label: 'Profissional', price: 3200 }, { label: 'Premium', price: 5500 }
    ] },
    { id: 'site-express', name: 'Site Express', desc: 'Site institucional simples, pronto em até 7 dias úteis.', tiers: [
      { label: 'Express', price: 1200 }
    ] },
    { id: 'branding', name: 'Branding', desc: 'Identidade visual, do logotipo ao manual de marca completo.', tiers: [
      { label: 'Identidade', price: 2200 }, { label: 'Branding Completo', price: 4800 }, { label: 'Full Brand', price: 8500 }
    ] },
    { id: 'uiux', name: 'UI/UX', desc: 'Auditoria, redesign ou criação de produto digital do zero.', tiers: [
      { label: 'Auditoria UX', price: 1200 }, { label: 'Redesign', price: 3000 }, { label: 'Produto Digital', price: 6000 }
    ] },
    { id: 'apps', name: 'Apps', desc: 'Desenvolvimento de aplicativo mobile, do MVP ao produto completo.', tiers: [
      { label: 'MVP', price: 5000 }, { label: 'Produto Completo', price: 'consulta' }
    ] },
    { id: 'aut-impl', name: 'Automações — Implementação', desc: 'Criação de um fluxo único ou de um pacote completo de automações.', tiers: [
      { label: 'Fluxo Único', price: 700 }, { label: 'Pacote de Automações', price: 2000 }
    ] },
    { id: 'ai-impl', name: 'Agentes IA — Implementação', desc: 'Criação de um agente de IA ou de um time multi-agente.', tiers: [
      { label: '1 Agente', price: 1200 }, { label: 'Multi-agente', price: 2500 }
    ] },
    { id: 'gn-setup', name: 'Google Negócios — Setup', desc: 'Configuração completa e otimização inicial do perfil no Google.', tiers: [
      { label: 'Setup Completo', price: 450 }
    ] }
  ];

  var selection = {};
  var revealed = window.PlanosGate && PlanosGate.isRevealed();
  var WA = 'https://wa.me/5516993438187?text=';

  function fmtBRL(n) { return 'R$ ' + Math.round(n).toLocaleString('pt-BR'); }
  function priceLabel(p) { if (!revealed) return 'R$ •••'; return p === 'consulta' ? 'Sob consulta' : fmtBRL(p); }
  function findItem(id) {
    return RECURRING.concat(ONETIME).filter(function (x) { return x.id === id; })[0];
  }
  function computeTotal(items) {
    var sum = 0, hasConsulta = false, chosen = [];
    items.forEach(function (it) {
      var idx = selection[it.id];
      if (idx === undefined) return;
      var tier = it.tiers[idx];
      if (tier.price === 'consulta') hasConsulta = true; else sum += tier.price;
      chosen.push({ item: it, tier: tier });
    });
    return { sum: sum, hasConsulta: hasConsulta, chosen: chosen };
  }
  function waLink(group, chosen) {
    var names = chosen.map(function (c) { return c.item.name + ' (' + c.tier.label + ')'; }).join(', ');
    return WA + encodeURIComponent('Olá! Usei a calculadora da Viskoo e montei um orçamento (' + group + ') com: ' + names + '. Gostaria de conversar sobre esse orçamento.');
  }
  function renderList(container, items) {
    items.forEach(function (it) {
      var row = document.createElement('div');
      row.className = 'calc-item';
      row.innerHTML = '<div class="calc-item-head"><h4>' + it.name + '</h4><p>' + it.desc + '</p></div><div class="calc-tiers">' +
        it.tiers.map(function (t, i) {
          return '<button type="button" class="calc-tier" aria-pressed="false" data-item="' + it.id + '" data-tier="' + i + '"><span>' + t.label + '</span><strong>' + priceLabel(t.price) + '</strong></button>';
        }).join('') + '</div>';
      row.querySelectorAll('.calc-tier').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = Number(b.dataset.tier);
          if (selection[it.id] === i) delete selection[it.id]; else selection[it.id] = i;
          renderAll();
        });
      });
      container.appendChild(row);
    });
  }
  function renderResult(container, items, group) {
    var r = computeTotal(items);
    if (!r.chosen.length) { container.innerHTML = '<p class="calc-empty">Marque um nível em algum item para ver o resumo.</p>'; return; }
    var total = revealed ? fmtBRL(r.sum) + (r.hasConsulta ? ' <small>+ itens sob consulta</small>' : '') : 'R$ •••';
    container.innerHTML = '<ul class="calc-breakdown" role="list">' + r.chosen.map(function (c) {
      return '<li><span>' + c.item.name + ' <em>' + c.tier.label + '</em></span><strong>' + priceLabel(c.tier.price) + '</strong></li>';
    }).join('') + '</ul><div class="calc-total"><span>Total</span><strong>' + total + '</strong></div>' +
      '<a class="btn btn--primary" target="_blank" rel="noopener" href="' + waLink(group, r.chosen) + '">Falar sobre esse orçamento</a>';
  }
  function renderAll() {
    document.querySelectorAll('.calc-tier').forEach(function (b) {
      var on = selection[b.dataset.item] === Number(b.dataset.tier);
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', on);
    });
    document.querySelectorAll('.calc-item').forEach(function (row) {
      row.classList.toggle('has-selection', selection[row.querySelector('.calc-tier').dataset.item] !== undefined);
    });
    var rec = computeTotal(RECURRING), one = computeTotal(ONETIME);
    document.getElementById('summaryRecurring').textContent = revealed ? fmtBRL(rec.sum) : 'R$ •••';
    document.getElementById('summaryOnetime').textContent = revealed ? fmtBRL(one.sum) + (one.hasConsulta ? ' +' : '') : 'R$ •••';
    renderResult(document.getElementById('resultRecurring'), RECURRING, 'Mensal recorrente');
    renderResult(document.getElementById('resultOnetime'), ONETIME, 'Investimento único');
  }
  if (!document.getElementById('listRecurring')) return;
  renderList(document.getElementById('listRecurring'), RECURRING);
  renderList(document.getElementById('listOnetime'), ONETIME);
  renderAll();
})();
