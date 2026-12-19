import { SITE, waPage } from '../site.mjs';
import { hero, pillarBand, features, split, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Branding', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/branding/',
  priority: 0.7,
  crumb: 'Branding',
  title: 'Branding e Posicionamento de Marca | Viskoo',
  description: 'Branding estratégico: posicionamento, identidade visual e voz de marca para sua empresa ser percebida como a melhor opção, não como mais uma.',
  waText: 'Olá! Estou na página Branding e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Branding · Posicionamento',
      title: 'Escolhido antes<br>da conversa.',
      sub: 'Marca forte encurta a decisão. O cliente chega convencido e discute menos preço.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Fortalecer minha marca', href: w('quero fortalecer minha marca') }],
    }),
    pillarBand('01', 'Posicionamento é a primeira decisão do método. Todo o resto depende dele.'),
    split({
      eyebrow: 'Design com intenção comercial',
      title: 'Marca que comunica<br><span class="muted">sem precisar falar.</span>',
      body: ['Não é só um logo bonito. É definir como a sua empresa quer ser percebida e garantir que cada ponto de contato diga a mesma coisa.'],
      bullets: ['<strong>Posicionamento:</strong> o lugar que só a sua marca ocupa', '<strong>Identidade:</strong> elementos visuais com padrão e personalidade', '<strong>Consistência:</strong> aplicação em todos os canais e materiais'],
      img: '/assets/img/heroes/marca.webp', alt: 'Marca geométrica em relevo sobre papel preto', imgFit: 'contain',
    }),
    band({
      kicker: 'Logo bonito todo mundo tem.',
      title: 'O que falta é um lugar <span class="ember">só seu</span> na cabeça do cliente.',
      sub: 'Por isso a identidade começa no posicionamento, não na paleta de cores.',
    }),
    plans({
      tone: 'coal',
      title: 'Do logotipo à estratégia de marca.',
      sub: 'Pagamento único.',
      items: [
        { name: 'Identidade', tag: 'Para começar com o pé direito.', price: { gated: 'R$ 2.200' }, cta: pl('Identidade'), features: ['Logotipo principal (2 versões)', 'Paleta de cores e tipografia', 'Cartão e papel timbrado', 'Guia de uso básico', 'Arquivos em PNG, SVG e PDF'], off: ['Manual de marca completo', 'Materiais de marketing'] },
        { name: 'Branding Completo', featured: true, tag: 'Estratégia e identidade juntas.', price: { gated: 'R$ 4.800' }, cta: pl('Branding Completo'), features: ['Diagnóstico e estratégia de marca', 'Logotipo com variações e ícone', 'Paleta, tipografia e estilo fotográfico', 'Manual de marca completo', 'Aplicações: cartão, uniforme, sinalização', '8 templates para redes sociais', '3 rodadas de revisão'] },
        { name: 'Full Brand', tag: 'Marca como ativo estratégico.', price: { gated: 'R$ 8.500' }, cta: pl('Full Brand'), features: ['Workshop de marca e pesquisa de mercado', 'Identidade visual estratégica completa', 'Arquitetura de marca e brand voice', 'Manual executivo (50+ páginas)', 'Aplicações impressas e digitais', 'Templates completos para redes', 'Revisões até a aprovação final'] },
      ],
    }),
    faq({ items: [
      { q: 'Já tenho logo. Faz sentido?', a: 'Sim, se a marca não está gerando a percepção que você quer. Começamos pelo diagnóstico e decidimos se é evolução ou reconstrução.' },
      { q: 'Quanto tempo leva?', a: 'Depende do plano. O cronograma é definido no início, com etapas de aprovação claras.' },
    ] }),
    cta({ title: 'Seja a melhor opção.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};
