import { wa, SITE } from '../site.mjs';
import { features, cta } from '../ui.mjs';
const w = wa('Olá! Assisti a Aula Secreta e quero que a Viskoo aplique o método para mim.');

export default {
  path: '/aula-secreta/',
  priority: 0.4,
  crumb: 'Aula Secreta',
  title: 'Aula Secreta para donos de negócio | OPlanoÚnico™ | Viskoo',
  description: 'Uma aula direta para donos de negócio e empreendedores que querem entender como empresas estruturadas vendem todos os dias pela internet. Liberada por tempo limitado.',
  waText: 'Olá! Assisti a Aula Secreta e quero conversar.',
  body: [
    `
    <section class="hero hero--text hero--video">
      <div class="hero-copy reveal">
        <p class="eyebrow eyebrow--ember">Aula secreta para donos de negócio · tempo limitado</p>
        <h1 class="hero-title">Entenda o plano<br>antes de começar.</h1>
        <p class="hero-sub">Para o empreendedor que toca a empresa: como negócios estruturados vendem todos os dias pela internet, sem depender de sorte.</p>
      </div>
      <div class="video reveal">
        <iframe src="https://www.youtube-nocookie.com/embed/opIfEweGgck?rel=0" title="Aula Secreta OPlanoÚnico" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <p class="aula-for reveal"><strong>Para quem é:</strong> dono, sócio ou empreendedor que decide o marketing da própria empresa. É agência ou freela? <a href="/white-label/">Veja o White Label</a>.</p>
      <div class="cta-row cta-row--center reveal"><a class="btn btn--primary btn--lg" href="${w}" target="_blank" rel="noopener">Quero que a Viskoo aplique para mim</a></div>
      <div class="hero-glow" aria-hidden="true"></div>
    </section>`,
    features({
      eyebrow: 'Na aula',
      title: 'O que você vai entender.',
      cols: 3,
      items: [
        { t: 'Por que o marketing falha', d: 'O erro de começar pela ferramenta em vez da estrutura.' },
        { t: 'Estrutura mínima', d: 'O necessário para vender com previsibilidade.' },
        { t: 'Onde o dinheiro escapa', d: 'Os desperdícios mais comuns, e como fechar cada um.' },
        { t: 'Criativo, tráfego e dados', d: 'O papel real de cada peça no resultado.' },
        { t: 'Quando vira execução', d: 'O momento em que marketing deixa de ser teoria.' },
        { t: 'Próximo passo', d: 'Como aplicar na sua empresa, com ou sem a Viskoo.' },
      ],
    }),
    cta({ title: 'Quer aplicar com a gente?', ctas: [{ label: 'Falar no WhatsApp', href: w }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};
