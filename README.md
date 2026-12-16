# Casa Brasa

Landing page responsiva criada como projeto acadêmico para a aula de PC. A proposta é apresentar a identidade visual de um restaurante fictício, com foco em navegação simples, fotografia de comida e uma experiência visual inspirada no calor da brasa.

> **Projeto demonstrativo:** Casa Brasa não representa um restaurante em funcionamento. Cardápio, endereço, redes sociais e contato são ilustrativos; não há sistema de pedidos ou reservas.

**Site publicado:** https://lucasdevFrontdev.github.io/Casa-Brasa/

## O que a página apresenta

- **Início:** apresentação da marca, chamada principal e carrossel de imagens.
- **Nossa casa:** texto de apresentação do conceito do restaurante.
- **Experiência:** blocos visuais sobre o ambiente e a proposta da marca.
- **Cardápio:** três itens ilustrativos, sem preços ou compra online.
- **Contato:** identificação demonstrativa, sem envio de mensagens.
- **Navegação responsiva:** menu adaptável para telas menores e links para as seções da página.

## Tecnologias utilizadas

| Tecnologia | Uso neste projeto |
|---|---|
| HTML5 | Estrutura e conteúdo das seções. |
| CSS3 | Identidade visual, layout responsivo, efeitos e animações. |
| JavaScript | Menu, rolagem, elementos que aparecem durante a navegação, ano do rodapé e interações. |
| Bootstrap 5.3 | Grid, navegação responsiva e carrossel. |
| Bootstrap Icons | Ícones da interface. |
| jQuery 3.7 | Estados visuais dos cards do cardápio. |
| GSAP 3 e ScrollTrigger | Animações de elementos e efeitos acionados pela rolagem. |
| Chart.js 4 | Gráfico conceitual da seção “Nossa essência”. |
| Google Fonts | Fontes DM Sans e Playfair Display. |

As bibliotecas são carregadas por CDN. Por isso, é necessária uma conexão com a internet para que fontes, ícones, bibliotecas e imagens externas sejam carregados. A página não usa backend, banco de dados ou processo de compilação.

## Arquivos principais

```text
Casa-Brasa/
├── .github/
│   └── workflows/
│       └── pages.yml
├── index.html
├── styles.css
├── script.js
├── LICENSE
└── README.md
```

- `index.html`: conteúdo da página e inclusão das bibliotecas externas.
- `styles.css`: cores, tipografia, organização dos blocos e comportamento em diferentes larguras de tela.
- `script.js`: interações da interface, animações e atualização do ano no rodapé.
- `.github/workflows/pages.yml`: publicação automática no GitHub Pages.

## Executar localmente

1. Faça o download do repositório ou clone-o.
2. Abra a pasta no editor de sua preferência.
3. Inicie um servidor local — por exemplo, a extensão Live Server no VS Code — ou abra o arquivo `index.html` no navegador.
4. Mantenha a internet conectada para carregar os recursos externos.

Não é necessário executar `npm install`: o repositório não possui `package.json` nem dependências instaladas localmente.

## Verificações manuais

O projeto ainda não possui uma suíte automatizada de testes. Antes de publicar alterações, confira manualmente:

- [ ] A página abre sem erros visíveis no navegador.
- [ ] O menu abre e fecha em telas pequenas.
- [ ] Os links do menu levam às seções corretas.
- [ ] O carrossel permite avançar e voltar entre as imagens.
- [ ] Os cards e as animações não impedem a leitura ou a navegação.
- [ ] O layout funciona em celular, tablet e desktop.
- [ ] A página continua utilizável com a preferência de movimento reduzido ativada.
- [ ] Imagens, fontes e bibliotecas externas carregam quando há conexão.

Essas verificações são uma lista de conferência, não uma afirmação de que todos os testes já foram executados.

## Publicação

O workflow `.github/workflows/pages.yml` é acionado em alterações enviadas para a branch `main` e também pode ser iniciado manualmente pela aba **Actions** do GitHub. Ele envia os arquivos estáticos para o GitHub Pages.

O status da publicação deve ser conferido na aba **Actions**. Uma execução concluída com falha não deve ser considerada uma publicação bem-sucedida.

## Observações sobre o conteúdo

As imagens são carregadas do Unsplash e os recursos de interface vêm de CDNs externas. Os textos, pratos e elementos de contato fazem parte da apresentação fictícia; substitua-os por informações reais somente se o projeto passar a representar um negócio verdadeiro.
