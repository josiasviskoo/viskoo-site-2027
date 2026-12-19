import { waPage } from '../site.mjs';
import { hero, pillarBand, features, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Automações', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/automacoes/',
  priority: 0.7,
  crumb: 'Automações',
  title: 'Automação de Marketing e Processos | Viskoo',
  description: 'Fluxos automáticos que conectam ferramentas, leads, notificações e rotinas: menos retrabalho e nenhum lead esquecido, sem contratar mais gente.',
  waText: 'Olá! Estou na página Automações e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Automações',
      title: 'Menos tarefa.<br>Mais venda.',
      sub: 'Lead que chega às 23h recebe resposta. Proposta que esfria recebe follow-up. Sem ninguém lembrar.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Automatizar processos', href: w('quero automatizar processos') }],
      img: '/assets/img/heroes/automacoes.webp', alt: 'Rede de esferas de vidro conectadas por luz',
    }),
    pillarBand('03', 'Velocidade de resposta é conversão. Automação garante que nenhum lead espere.'),
    features({
      eyebrow: 'Operação',
      title: 'Sistemas conversando.<br><span class="muted">Equipe focada em vender.</span>',
      items: [
        { t: 'Integrações', d: 'CRM, WhatsApp, e-mail, planilhas e ERP sem copiar e colar.' },
        { t: 'Notificações', d: 'Alertas e tarefas disparados no momento certo.' },
        { t: 'Controle', d: 'Fluxos documentados e fáceis de acompanhar.' },
      ],
    }),
    band({
      kicker: 'Ferramenta de automação não falta.',
      title: 'O que falta é saber <span class="ember">o que automatizar primeiro</span>.',
      sub: 'Por isso a gente mapeia onde o lead esfria e conecta só o que traz venda.',
    }),
    plans({
      tone: 'coal',
      title: 'Menos retrabalho, mais resultado.',
      items: [
        { name: 'Fluxo Único', tag: 'Resolva o gargalo principal.', price: { gated: 'R$ 700' }, period: 'pagamento único', cta: pl('Fluxo Único'), features: ['1 automação do zero', 'Integração entre até 2 sistemas', 'Documentação do fluxo', 'Teste antes da entrega'], off: ['Múltiplos fluxos', 'Manutenção inclusa'] },
        { name: 'Pacote de Automações', featured: true, tag: 'A operação conectada.', price: { gated: 'R$ 2.000' }, period: 'pagamento único', cta: pl('Pacote de Automações'), features: ['Até 5 automações', 'Múltiplas integrações (CRM, WhatsApp, e-mail)', 'Mapeamento de processos antes', 'Documentação completa', 'Suporte por 30 dias', '1 revisão de escopo'] },
        { name: 'Manutenção', tag: 'Fluxos sempre funcionando.', price: { gated: 'R$ 450' }, period: '/mês', cta: pl('Manutenção'), features: ['Monitoramento mensal dos fluxos', 'Correções quando necessário', 'Relatório de execuções e erros', 'Atualização quando APIs mudam', '1 pequena melhoria por mês'] },
      ],
    }),
    faq({ items: [{ q: 'Funciona com o CRM que eu já uso?', a: 'Na maioria dos casos, sim. E se ainda não tem, conheça o <a href="/crm/">Viskoo CRM</a>.' }] }),
    cta({ title: 'Nenhum lead esquecido.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
