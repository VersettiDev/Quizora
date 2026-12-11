# Quizora 1.0.0

## Apresentação

Aplicação web de perguntas e respostas para aprendizado e entretenimento, iniciada como projeto da Uniube. Interface em português brasileiro, com identidade visual própria, tema escuro e navegação responsiva.

A versão **1.0.0** finaliza o escopo existente. O repositório e o remoto GitHub foram preservados; a entrega é identificada pela tag **`v1.0.0`**.

## Funcionalidades

- **Explorar (`/`)**: seis categorias, três dificuldades e seleção persistente.
- **Partida (`/partida/`)**: cinco perguntas sem repetição, quatro alternativas, cronômetro de 30 segundos, correção imediata e explicação.
- **Resultados (`/resultados/`)**: pontuação, acertos, precisão, tempo de resposta, melhor sequência, tempos esgotados e opção de jogar novamente.
- **Ranking e histórico (`/ranking/`)**: classificação das partidas deste navegador, filtro de período e consulta a resultados anteriores.

O projeto é exclusivamente frontend. Não há backend, APIs, autenticação, banco de dados externo, analytics ou outros serviços externos. Logo, favicon, ilustrações e fontes são locais.

### Banco de perguntas e regras

O banco autoral contém **90 perguntas**, distribuídas igualmente entre Conhecimentos gerais, Ciência e natureza, História, Geografia, Tecnologia e Entretenimento. São **15 por categoria e cinco por dificuldade** (Fácil, Médio e Difícil).

Cada partida utiliza as cinco perguntas da categoria e dificuldade escolhidas. A ordem das perguntas e das alternativas é embaralhada novamente a cada partida. Uma pergunta não se repete dentro da mesma partida; entre partidas, o conjunto da mesma combinação é o mesmo, com nova ordem.

- Há apenas uma alternativa correta por pergunta.
- Selecionar uma alternativa confirma a resposta imediatamente e bloqueia novas respostas.
- Ao esgotar os 30 segundos, a pergunta conta como erro, sem pontuar, e mostra a explicação.
- O botão **Próxima pergunta** inicia o prazo da pergunta seguinte. O tempo de leitura do feedback não é descontado desse novo prazo.
- Na última pergunta, **Ver resultado** conclui e registra a partida uma única vez.
- **Jogar novamente** usa a mesma categoria e dificuldade, com um novo sorteio.
- Sair pela navegação mantém a partida em andamento. A opção **Partida** retoma o jogo; **Iniciar partida** começa um novo desafio e substitui a partida em andamento.
- O cronômetro usa um prazo absoluto. Recarregar a página ou deixar a aba em segundo plano não renova os 30 segundos. Ao retornar depois do prazo, a pergunta atual é registrada como tempo esgotado; o jogo aguarda a leitura do feedback antes de continuar.

#### Pontuação

Cada acerto recebe:

1. Pontuação base: **100** no Fácil, **150** no Médio ou **200** no Difícil.
2. Bônus de tempo: segundos restantes arredondados para cima, de **1 a 30** pontos.
3. Bônus de sequência: **0, 10, 20, 30 e 40** pontos para o primeiro ao quinto acerto consecutivo.

Erro ou tempo esgotado vale zero e interrompe a sequência. Por exemplo, cinco acertos no Médio, cada um respondido em um segundo, rendem **995 pontos**. A precisão é a proporção de acertos nas cinco perguntas. O tempo de resposta soma os intervalos usados para responder, limitados a 30 segundos por pergunta; não inclui o tempo de leitura do feedback.

#### Ranking e histórico

O ranking compara partidas concluídas, sem perfis fictícios. A ordenação usa pontuação decrescente, depois quantidade de acertos, menor tempo de resposta e, por fim, conclusão mais antiga. As dificuldades possuem pontuações base distintas.

O filtro **Esta semana** considera o período desde segunda-feira, à meia-noite, no fuso do navegador. **Todos os tempos** considera todas as partidas retidas. A visualização **Histórico** ordena as partidas da mais recente para a mais antiga. Clique no desafio ou em **Ver resultado** no pódio para consultar uma partida.

### Persistência e recuperação

- Preferências: `quizora:preferences:v1`.
- Partida ativa, respostas, ordem das alternativas, resultado selecionado e histórico: `quizora:game:v1`.
- São mantidas as **100 partidas concluídas mais recentes**. Não são armazenados dados pessoais.
- O estado é versionado. Identificadores, combinações, respostas, índices, horários e estrutura são validados na leitura. Registros inválidos são ignorados sem impedir o jogo; pontuações são sempre calculadas a partir das respostas válidas.
- Escritas usam o estado mais recente e verificam a identidade da partida e a pergunta para evitar respostas ou conclusões duplicadas em ações atrasadas. Eventos de armazenamento sincronizam mudanças entre abas.
- Se o LocalStorage estiver bloqueado ou cheio, o jogo continua em memória e exibe um aviso. Nessa situação, recarregar ou fechar a página pode perder os dados da sessão.

## Tecnologias

O `package-lock.json` registra as versões exatas. A finalização da versão 1.0.0 não adiciona dependências.

| Tecnologia                  | Versão            | Uso                              |
| --------------------------- | ----------------- | -------------------------------- |
| Next.js                     | 16.5.1            | App Router e exportação estática |
| React / React DOM           | 19.3.1            | Interface e estado local         |
| TypeScript                  | 5.9.3             | Tipagem estrita                  |
| Tailwind CSS                | 4.3.5             | Base CSS, tokens e utilitários   |
| Motion                      | 15.0.2            | Transições                       |
| Lucide React                | 1.89.0            | Ícones                           |
| ESLint / eslint-config-next | 9.39.5 / 16.5.1   | Validação de código              |
| Prettier                    | 3.10.2            | Formatação                       |
| DM Sans / Space Grotesk     | Fontsource 5.3.1  | Fontes locais                    |
| Node.js / npm utilizados    | 24.21.0 / 11.19.0 | Execução e testes nativos        |

## Instalação

Requisitos: **Node.js 24** e **npm 10 ou superior**. O arquivo `.nvmrc` indica Node.js 24.

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Não é necessário configurar `.env`, credenciais ou serviços.

Para gerar e servir a versão estática:

```bash
npm run build
npm start
```

O build gera `out/`. O comando `start` serve esses arquivos estáticos; não usa `next start`, pois o projeto utiliza `output: "export"`.

## Screenshots

Capturas reais do Quizora 1.0.0 executado localmente com **Playwright e Chromium**. A partida foi concluída pela interface; os resultados e o ranking foram gerados e persistidos pelo próprio jogo.

### Desktop · 1920 × 1080

|                                                            Início — escolha do desafio                                                            |                                                  Partida — perguntas, tempo e pontuação                                                  |
| :-----------------------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------: |
|          [![Início do Quizora em desktop](docs/screenshots/inicio-desktop-1920x1080.png)](docs/screenshots/inicio-desktop-1920x1080.png)          | [![Partida real do Quizora em desktop](docs/screenshots/partida-desktop-1920x1080.png)](docs/screenshots/partida-desktop-1920x1080.png)  |
|                                                      **Resultados — desempenho da partida**                                                       |                                                 **Ranking — pontuação local registrada**                                                 |
| [![Resultados reais do Quizora em desktop](docs/screenshots/resultados-desktop-1920x1080.png)](docs/screenshots/resultados-desktop-1920x1080.png) | [![Ranking local do Quizora em desktop](docs/screenshots/ranking-desktop-1920x1080.png)](docs/screenshots/ranking-desktop-1920x1080.png) |

### Mobile · 390 × 844

|                                                                       Início                                                                       |                                                                          Partida                                                                           |                                                                              Resultados                                                                              |                                                                           Ranking                                                                           |
| :------------------------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------: |
| [<img src="docs/screenshots/inicio-mobile-390x844.png" alt="Início do Quizora em mobile" width="195">](docs/screenshots/inicio-mobile-390x844.png) | [<img src="docs/screenshots/partida-mobile-390x844.png" alt="Partida real do Quizora em mobile" width="195">](docs/screenshots/partida-mobile-390x844.png) | [<img src="docs/screenshots/resultados-mobile-390x844.png" alt="Resultados reais do Quizora em mobile" width="195">](docs/screenshots/resultados-mobile-390x844.png) | [<img src="docs/screenshots/ranking-mobile-390x844.png" alt="Ranking local do Quizora em mobile" width="195">](docs/screenshots/ranking-mobile-390x844.png) |

Clique nas imagens para abrir os arquivos na resolução original. As capturas mostram a área visível de cada viewport; conteúdos abaixo da dobra continuam acessíveis por rolagem no aplicativo. [Detalhes da captura e catálogo dos arquivos](docs/screenshots/README.md).

## Testes e validações

```bash
npm test
npm run lint
npm run typecheck
npm run format:check
npm run build
```

Os testes usam `node:test` e os recursos nativos do Node.js 24 para executar TypeScript, sem instalar bibliotecas de teste. Cobrem a integridade e distribuição das 90 perguntas, os sorteios, cronômetro e limites, bloqueio de respostas duplicadas, avanço, pontuação e sequência, conclusão única, recarga, JSON inválido, ranking, filtro semanal e indisponibilidade do LocalStorage. O teste integrado percorre início, respostas, retomada, conclusão, nova partida e consulta ao histórico usando as funções reais de persistência.

Para formatar o código, execute `npm run format`.

Validações executadas para a entrega **1.0.0**, em **10/12/2026**, sobre o código funcional preservado nesta finalização:

| Validação         | Resultado                          |
| ----------------- | ---------------------------------- |
| Testes existentes | 10 aprovados, nenhuma falha        |
| ESLint            | Aprovado, sem avisos               |
| Typecheck         | Aprovado                           |
| Build             | Aprovado, todas as rotas estáticas |

Os únicos arquivos alterados na finalização são a documentação e os metadados de versão. Não foram adicionadas funcionalidades ou alterados componentes, estilos, regras de jogo ou dependências.

## Organização

```text
public/              # Logotipo reutilizável
src/
  app/               # Rotas, layout, metadados e favicon
  components/        # Navegação, marca e componentes compartilhados
  data/              # Metadados e banco de 90 perguntas
  features/          # Telas e estilos por funcionalidade
  lib/
    game.ts          # Regras, estatísticas, validação e consultas puras
    game-store.ts    # Ações e assinatura do estado persistido
    browser-store.ts # Adaptador LocalStorage com fallback em memória
    preferences.ts   # Categoria e dificuldade
  styles/            # Base visual, navegação e componentes compartilhados
  types/             # Contratos TypeScript
tests/               # Testes nativos do banco, regras e persistência
```

As páginas continuam compatíveis com exportação estática. A hidratação recupera o estado local no cliente; acessos diretos a partidas ou resultados sem dados válidos apresentam uma orientação para escolher um desafio.

## Limitações

- **Persistência local:** o histórico e as preferências pertencem ao navegador. Limpar seus dados remove o progresso, e não há sincronização entre dispositivos. Se o LocalStorage estiver bloqueado ou cheio, o fallback em memória pode ser perdido ao recarregar ou fechar a página.
- **Histórico:** são retidas as 100 partidas concluídas mais recentes.
- **Sorteio:** cada combinação de categoria e dificuldade contém cinco perguntas. Entre partidas da mesma combinação, o conjunto se repete, com perguntas e alternativas reordenadas.
- **Desenvolvimento no Windows:** em uma etapa anterior, o Watchpack reportou `EINVAL` ao tentar ler `D:\System Volume Information`. Esse aviso não impediu o build. A execução da saída estática com `npm start` evita o observador de arquivos.
- O ESLint 9 foi mantido para preservar a compatibilidade com os intervalos dos plugins existentes; o npm informa que essa linha está descontinuada.

A aplicação mantém idioma `pt-BR`, foco visível, navegação por teclado, feedback textual e suporte a `prefers-reduced-motion`. As quatro telas foram capturadas e inspecionadas em desktop e mobile com Chromium. Essa revisão de captura não constitui uma auditoria completa de acessibilidade ou compatibilidade entre navegadores.
