import { hero, features } from '../ui.mjs';

export default {
  path: '/calculadora/',
  priority: 0.5,
  crumb: 'Calculadora',
  title: 'Calculadora de Orçamento | Viskoo',
  description: 'Monte o seu orçamento com a Viskoo: escolha o nível de cada serviço e envie a combinação direto pelo WhatsApp.',
  waText: 'Olá! Estou na calculadora e quero ajuda para montar meu orçamento.',
  scripts: ['/assets/js/calculadora.js'],
  body: [
    hero({
      eyebrow: 'Orçamento',
      title: 'Monte o seu plano<br>em poucos cliques.',
      sub: 'Escolha o nível de cada ferramenta que o seu resultado pede e envie a combinação pelo WhatsApp.',
      ctas: [{ label: 'Começar a montar', href: '#itens' }],
    }),
    `
    <section class="section" id="itens">
      <header class="section-head section-head--center reveal">
        <h2 class="section-title">O que você precisa?</h2>
        <p class="section-sub">Clique no nível desejado em cada linha. Clique de novo para remover. Os valores aparecem com o link do mês.</p>
      </header>
      <div class="calc">
        <div class="calc-group">
          <h3 class="calc-group-title"><span class="calc-badge">Mensal</span> Serviços recorrentes</h3>
          <div class="calc-list" id="listRecurring"></div>
        </div>
        <div class="calc-group">
          <h3 class="calc-group-title"><span class="calc-badge calc-badge--accent">Projeto</span> Pagamento único</h3>
          <div class="calc-list" id="listOnetime"></div>
        </div>
      </div>
      <div class="calc-bar" role="status">
        <span>Mensal<strong id="summaryRecurring">R$ •••</strong></span>
        <span>Único<strong id="summaryOnetime">R$ •••</strong></span>
        <a class="btn btn--primary" href="#resultado">Ver resumo</a>
      </div>
    </section>
    <section class="section section--coal" id="resultado">
      <header class="section-head section-head--center reveal">
        <h2 class="section-title">Seu orçamento, item por item.</h2>
      </header>
      <div class="calc-results">
        <div><h3 class="calc-result-title">Mensal recorrente</h3><div id="resultRecurring"></div></div>
        <div><h3 class="calc-result-title">Investimento único</h3><div id="resultOnetime"></div></div>
      </div>
    </section>`,
  ].join('\n'),
};
