# Casa Brasa 🔥

**Projeto acadêmico de desenvolvimento web — aula de PC.**

Landing page responsiva para um restaurante fictício, criada para praticar estruturação semântica, estilização, bibliotecas JavaScript, animações, componentes interativos e publicação de um site estático no GitHub Pages.

🌐 **Site:** https://renaneduardodesigner.github.io/Casa-Brasa/

## Conceito visual

A identidade combina preto profundo, carvão, laranja de brasa e fotografia gastronômica. A interface foi pensada para desktop, notebook, tablet e celular, com navegação adaptável e efeitos que respeitam a preferência do usuário por movimento reduzido.

## Tecnologias e bibliotecas

| Tecnologia | Como é usada no projeto |
|---|---|
| HTML5 | Estrutura semântica e acessível |
| CSS3 | Design responsivo, grid/flexbox, variáveis, efeitos e animações |
| JavaScript (ES6+) | Interações, rolagem, menu e lógica da página |
| Bootstrap 5.3 | Grid responsivo, navbar, collapse e carousel |
| Bootstrap Icons | Ícones da interface |
| jQuery 3.7 | Eventos e estados interativos dos cards |
| GSAP 3 + ScrollTrigger | Animações de entrada e entradas coreografadas, animações do hero, efeitos acionados pela rolagem e microinterações |
| Chart.js 4 | Gráfico conceitual dos três pilares da marca |
| Google Fonts | Tipografia DM Sans e Playfair Display |

As bibliotecas são carregadas por CDN; não é necessário processo de build ou instalação de pacotes para publicar no GitHub Pages. O projeto mantém alternativas em CSS e JavaScript nativo para que o conteúdo continue acessível caso uma biblioteca externa não carregue.

## Estrutura do projeto

- `index.html` — conteúdo, seções e carregamento das bibliotecas.
- `styles.css` — identidade visual, layout responsivo e animações.
- `script.js` — interações, jQuery, GSAP, ScrollTrigger e gráfico Chart.js.
- `.github/workflows/pages.yml` — fluxo de publicação do GitHub Pages.

## Como executar localmente

1. Baixe ou clone este repositório.
2. Abra `index.html` no navegador ou use a extensão Live Server no VS Code.
3. Para carregar as bibliotecas externas, mantenha conexão com a internet.

## Publicação

O projeto é um site estático e pode ser hospedado pelo GitHub Pages. A origem de publicação deve apontar para a branch `main` e a pasta raiz (`/(root)`) caso seja usada a publicação por branch.

## Observação acadêmica

Casa Brasa é uma marca fictícia criada para fins educacionais. Fotos são carregadas de fontes externas (Unsplash), e-mail, localização, redes sociais e itens do cardápio são demonstrativos. O gráfico apresenta pilares conceituais da identidade, não indicadores reais de vendas ou desempenho.
