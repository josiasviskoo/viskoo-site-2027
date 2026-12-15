# viskoo-site-2027

Site completo da Viskoo, com um design system próprio inspirado na clareza editorial de grandes marcas de produto (vitrine em tiles, navegação de vidro, tipografia grande e movimento contido). Dark mode, DM Sans + DM Mono, laranja #f58220.

HTML, CSS e JS puros no ar. As páginas públicas são geradas por um script Node sem dependências:

```bash
node src/build.mjs            # regenera as páginas, sitemap.xml e o índice da busca
python3 -m http.server 8000   # abra http://localhost:8000
```

Edite sempre `src/`, nunca o `index.html` gerado: ele é sobrescrito a cada build.

## Estrutura

| Caminho | O que é |
|---|---|
| `src/site.mjs` | Dados globais: contato, números reais, prints, cases, pilares, catálogo de serviços |
| `src/ui.mjs` | Componentes (hero, faixa do pilar, recursos, texto+imagem, números, prints, cases, portfólio, planos com abas, comparativo, FAQ, fundador, CTA) |
| `src/layout.mjs` | Documento: head/SEO/Pixel, mega menu, rodapé, WhatsApp flutuante, lightbox |
| `src/pages/*.mjs` | Uma página por arquivo (`path`, `title`, `description`, `body`…) |
| `src/search-terms.mjs` | Dicionário da busca do menu: termos que as pessoas digitam, significado e destino. Para afinar a busca, acrescente palavras em `k` |
| `src/content/` | Textos legais (privacidade, termos) |
| `src/build.mjs` | Gera `<path>/index.html`, `404.html`, `sitemap.xml`, `assets/js/search-index.js` |
| `assets/css/tokens.css` | Design system: cores, tipografia, espaço, raios, vidro, movimento |
| `assets/css/main.css` | Componentes-base: nav, flyout, hero, tile, botões, rail, planos, manifesto, rodapé |
| `assets/css/pages.css` | Componentes das páginas internas |
| `assets/js/main.js` | Menu, busca, trilhos, animações, abas, lightbox, liberação dos preços |
| `assets/js/planos-gate.js` | Liberação mensal dos preços (link do mês / `?planos`) |
| `assets/js/calculadora.js` | Calculadora de orçamento |
| `assets/img/heroes/` | Ilustrações dos serviços geradas com Codex |
| `assets/img/casos/` | Prints reais de resultado de clientes |
| `design/originais/` | PNGs originais em alta resolução |

Páginas internas/funcionais mantidas como estavam (não passam pelo gerador): `-app`, `anuncios-saas`, `ata`, `proposta`, `assinatura`, `cadastro` (+ `.api-cadastro`), `dns`, `quiz`, `site-briefing`, `site-ultra-rapido-briefing`, `backups-de-scripts`. Elas usam o `index.css` da raiz.

## Princípios de conteúdo

- **A Viskoo vende resultado, não serviço.** O centro é marketing: entender o cliente e criar um posicionamento exclusivo.
- Site, anúncio, CRM, IA etc. aparecem só como *ferramentas de execução*: o cartão leva o resultado no título e a ferramenta numa etiqueta.
- Os tiles da home são os 5 pilares do OPlanoÚnico™, escritos como resultado.
- Prova vem de prints reais (`assets/img/casos/`), não de números inventados.

## Princípios do design system

- **Dark mode** por padrão (`color-scheme: dark`). Página preta, superfícies `#161617`, texto `#f5f5f7`.
- **Tipografia** igual ao viskoo.com.br: **DM Sans** (títulos 700 com tracking apertado, subtítulos 300) e **DM Mono** em etiquetas maiúsculas. Fontes hospedadas localmente em `assets/fonts/`.
- **Um acento só**: laranja Viskoo `#f58220` (o mesmo do ícone); o resto é neutro.
- **Vitrine**: cada pilar é um tile: eyebrow em gradiente, título curto, subtítulo.
- **Vidro**: a navegação usa `backdrop-filter: saturate(180%) blur(20px)`. Ao abrir um menu, uma cortina desfoca a página.
- **Movimento**: entradas com fade e deslocamento de 32px, curva `cubic-bezier(0.28, 0.11, 0.32, 1)`. Respeita `prefers-reduced-motion`.
- **Imagens com fundo preto** se fundem aos tiles; a borda superior some com `mask-image`.
