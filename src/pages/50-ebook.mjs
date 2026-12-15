import { wa } from '../site.mjs';
import { hero, features, steps, proofs, founder, plans, faq, cta, stats } from '../ui.mjs';
const BUY = 'https://pay.kiwify.com.br/cEaPOqS';

export default {
  path: '/ebook/',
  noindex: true,
  ribbon: false,
  crumb: 'Ebook OPlanoÚnico™',
  title: 'Ebook OPlanoÚnico™ | Organize o marketing da sua empresa',
  description: 'O método da Viskoo em 5 pilares: o que fazer antes de anunciar, postar ou contratar qualquer ferramenta. R$ 27,90 com 7 dias de garantia e bônus de 1h com Josias.',
  waText: 'Olá! Tenho uma dúvida sobre o ebook OPlanoÚnico™.',
  body: [
    hero({
      eyebrow: 'Ebook OPlanoÚnico™',
      title: 'Organize antes<br>de escalar.',
      sub: 'O método que tira empresas do improviso, em 5 pilares: o que fazer antes de anunciar, postar ou contratar qualquer ferramenta.',
      ctas: [{ label: 'Quero o ebook por R$ 27,90', href: '#planos' }, { label: 'Ver os 5 pilares', href: '#pilares-ebook' }],
      img: '/assets/img/heroes/metodo.webp', frame: 'funil', alt: 'Prisma de vidro em cinco camadas',
      note: 'De R$ 97 por R$ 27,90 · 7 dias de garantia',
    }),
    steps({
      id: 'pilares-ebook',
      eyebrow: 'O que você aprende',
      title: 'Os 5 pilares do OPlanoÚnico™.',
      items: [
        { t: 'Mensagem Base', d: 'O que atrai o cliente certo, sem depender de sorte na comunicação.' },
        { t: 'Base Receptiva', d: 'Site, redes e atendimento prontos para quem te encontrar confiar e comprar.' },
        { t: 'Ponto de Decisão', d: 'Menos fricção na conversão: vender mais sem gastar mais em anúncio.' },
        { t: 'Aquisição Ativa', d: 'Cada real em anúncio mais eficiente, com direção clara.' },
        { t: 'Painel de Decisão', d: 'Parar de adivinhar. Decidir com dado.' },
      ],
    }),
    features({
      tone: 'coal',
      eyebrow: 'Não é mais um curso de 10 horas',
      title: 'Prático, direto,<br><span class="muted">pronto para aplicar.</span>',
      items: [
        { t: 'Exercícios por pilar', d: 'Para registrar exatamente o que ajustar na sua empresa.' },
        { t: 'Diagnóstico rápido', d: 'Checklist para descobrir hoje qual pilar está travando o crescimento.' },
        { t: 'Plano de ação editável', d: 'Modelo pronto para registrar o que mudar primeiro.' },
      ],
    }),
    proofs({ eyebrow: 'Resultados', title: 'O mesmo método,<br><span class="muted">aplicado com clientes reais.</span>' }),
    founder({ body: ['Fundador da Viskoo. O OPlanoÚnico™ é o mesmo método que aplico lado a lado com clientes, todos os dias, para organizar mensagem, tráfego, página e dados em um só plano.', 'Aplicado em empresas de estética, saúde, educação, varejo, serviços e e-commerce.'] }),
    plans({
      title: 'Garanta por menos de R$ 30.',
      sub: 'Acesso imediato em PDF.',
      gatedNote: false,
      items: [
        { name: 'Ebook OPlanoÚnico™', featured: true, badge: 'Bônus: 1h com Josias', kicker: 'De R$ 97', price: 'R$ 27,90', period: 'à vista ou 2x sem juros', cta: { label: 'Quero o ebook agora', href: BUY },
          features: ['Os 5 pilares explicados na prática', 'Exercícios de aplicação em cada capítulo', 'Checklist de diagnóstico rápido', 'Modelo de plano de ação editável', 'Atualizações gratuitas do método', '<strong>Bônus:</strong> 1h de análise ao vivo com Josias', 'Suporte via WhatsApp'] },
      ],
      note: '7 dias de garantia: se o método não fizer sentido para a sua empresa, devolvemos 100% do valor.',
    }),
    faq({ tone: 'coal', items: [
      { q: 'Como vou receber o ebook?', a: 'Assim que a compra for aprovada, você recebe por e-mail o link de download em PDF.' },
      { q: 'Preciso entender de marketing?', a: 'Não. Foi escrito para dono de empresa, sem jargão técnico.' },
      { q: 'Quais as formas de pagamento?', a: 'Pix ou cartão em até 2x, com liberação automática.' },
      { q: 'Tem garantia?', a: 'Sim, 7 dias. Se não fizer sentido, devolvemos seu dinheiro.' },
    ] }),
    cta({ title: 'Pare de testar ação solta.', ctas: [{ label: 'Quero o ebook agora', href: BUY }, { label: 'Tirar dúvida', href: wa('Olá! Tenho uma dúvida sobre o ebook OPlanoÚnico™.') }] }),
  ].join('\n'),
};
