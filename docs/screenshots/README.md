# Screenshots — Quizora 1.0.0

Capturas reais obtidas em **10/12/2026** com **Playwright 1.66.0** e **Chromium 160.0.8195.19**, usando a exportação estática local do projeto.

## Galeria

| Tela       | Desktop · 1920 × 1080                         | Mobile · 390 × 844                         |
| ---------- | --------------------------------------------- | ------------------------------------------ |
| Início     | [Abrir PNG](inicio-desktop-1920x1080.png)     | [Abrir PNG](inicio-mobile-390x844.png)     |
| Partida    | [Abrir PNG](partida-desktop-1920x1080.png)    | [Abrir PNG](partida-mobile-390x844.png)    |
| Resultados | [Abrir PNG](resultados-desktop-1920x1080.png) | [Abrir PNG](resultados-mobile-390x844.png) |
| Ranking    | [Abrir PNG](ranking-desktop-1920x1080.png)    | [Abrir PNG](ranking-mobile-390x844.png)    |

A [galeria no README principal](../../README.md#screenshots) apresenta todas as imagens.

## Procedimento

- Aplicação servida em `http://localhost:4173` com `npm start -- --listen 4173 --no-clipboard`, usando a exportação estática existente.
- Chromium em modo headless, escala de pixels 1, idioma `pt-BR` e fuso `America/Sao_Paulo`.
- Capturas de viewport, sem montagem, manipulação artificial do DOM, injeção de estilos ou edição das imagens. Fontes locais e transições de entrada concluídas antes das capturas.
- Uma partida de Conhecimentos gerais no nível Médio foi iniciada e concluída com cliques nas alternativas e nos botões de avanço. O próprio jogo registrou cinco respostas, 100% de acertos e 1.000 pontos. O cronômetro permaneceu real, sem manipulação do relógio ou da pontuação.
- Resultados e ranking vieram desse registro real. O contexto mobile reutilizou o estado salvo da partida concluída; uma nova partida foi iniciada pela interface para capturar o jogo em andamento.
- As imagens representam o conteúdo visível nas dimensões indicadas. Elementos abaixo da dobra exigem rolagem normal no aplicativo.

## Verificação

As oito imagens foram abertas e inspecionadas. As dimensões foram conferidas no cabeçalho dos PNGs. Não houve rolagem horizontal nas páginas capturadas nem erros JavaScript reportados pelo navegador durante o percurso.

A disponibilidade do navegador integrado não foi necessária: o Playwright foi instalado em uma pasta temporária fora do repositório e utilizou o Chromium disponível no ambiente. Nenhuma dependência, configuração, funcionalidade ou estilo do projeto foi alterado. A limitação anterior de captura foi resolvida por este procedimento autorizado.
