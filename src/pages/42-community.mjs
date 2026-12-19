import { waPage } from '../site.mjs';
import { hero, features, steps, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Viskoo Community', x);

export default {
  path: '/community/',
  priority: 0.6,
  crumb: 'Viskoo Community',
  title: 'Viskoo Community: Plataforma White Label para Mastermind e Mentoria',
  description: 'Plataforma própria com a sua marca para mastermind, mentoria e comunidade: acesso aprovado, vídeos protegidos, encontros ao vivo e métricas de engajamento.',
  waText: 'Olá! Estou na página Viskoo Community e quero minha plataforma.',
  body: [
    hero({
      eyebrow: 'Viskoo Community',
      title: 'Sua comunidade.<br>Sua plataforma.',
      sub: 'Mais que grupo de WhatsApp e pasta no Drive. Você controla quem assiste, quando assiste e a quais encontros tem acesso.',
      ctas: [{ label: 'Quero minha plataforma', href: '#planos' }, { label: 'Tirar dúvidas', href: w('quero tirar dúvidas') }],
      img: '/assets/img/heroes/community.webp', alt: 'Esferas de vidro em órbita ao redor de uma esfera laranja',
    }),
    features({
      eyebrow: 'O problema',
      title: 'WhatsApp e Drive não foram feitos<br><span class="muted">para gerenciar comunidade.</span>',
      items: [
        { t: 'Acesso', d: 'Aprovação manual e papéis por turma, sem cadastro aberto.' },
        { t: 'Conteúdo', d: 'Vídeos por módulo, com player protegido contra download.' },
        { t: 'Engajamento', d: 'Quem assistiu o quê, ranking e painel de gestão.' },
      ],
    }),
    features({
      tone: 'coal', cols: 4,
      eyebrow: '100% white label',
      title: 'A marca que aparece é a sua.',
      items: [
        { t: 'Domínio próprio', d: 'Sua logo, suas cores, seu endereço.' },
        { t: 'Sem marca Viskoo', d: 'Cadastro, e-mails, notificações e player com a sua marca.' },
        { t: 'Performance', d: 'Servidor otimizado para vídeo e encontros ao vivo.' },
        { t: 'Sob medida', d: 'Módulos e turmas do jeito que o seu negócio funciona.' },
      ],
    }),
    steps({
      eyebrow: 'Como funciona',
      title: 'Organize. Aprove. Engaje.',
      items: [
        { t: 'Organize', d: 'Módulos, turmas e conteúdo dentro da plataforma.' },
        { t: 'Aprove', d: 'Membros criam a conta, você libera o acesso.' },
        { t: 'Engaje', d: 'Encontros ao vivo com RSVP, biblioteca e mural da comunidade.' },
      ],
    }),
    band({
      kicker: 'Grupo de WhatsApp todo mundo cria.',
      title: 'O que falta é uma comunidade com <span class="ember">a sua marca e o seu controle</span>.',
      sub: 'Por isso a plataforma é sua, com acesso, conteúdo e membros no mesmo lugar.',
    }),
    plans({
      tone: 'coal',
      title: 'Plataforma própria, com a sua marca.',
      items: [
        { name: 'Community', featured: true, badge: 'Plano único', tag: 'Para mastermind, mentoria e grupos fechados.', price: { gated: 'R$ 299' }, period: '/mês', cta: { label: 'Quero minha plataforma', href: w('quero minha plataforma') },
          features: ['Domínio e marca próprios', 'Aprovação manual e acesso por turma', 'Biblioteca com player protegido', 'Encontros ao vivo com lembrete e RSVP', 'Mural, comentários e ranking', 'Painel com métricas e expiração automática'] },
      ],
    }),
    faq({ items: [{ q: 'Meus membros vão ver a marca Viskoo?', a: 'Não. Nenhuma tela, e-mail ou notificação menciona a Viskoo.' }] }),
    cta({ title: 'Comunidade com controle.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
