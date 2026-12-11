# Quizora

Aplicação web de perguntas e respostas para aprendizado e entretenimento, iniciada como projeto da Uniube. Uma experiência em português brasileiro, pensada para transformar curiosidade em novas descobertas.

## Etapa atual — estrutura e identidade visual

A versão `0.1.0` estabelece a base técnica e as telas demonstrativas:

- **Explorar (`/`)**: seis categorias, três dificuldades e preparação do desafio.
- **Partida (`/partida/`)**: pergunta de exemplo por categoria, seleção visual de alternativas, progresso, cronômetro e pontuação ilustrativos.
- **Resultados (`/resultados/`)**: resumo, métricas e sequência de acertos fictícios.
- **Ranking (`/ranking/`)**: participantes fictícios e filtros demonstrativos por período.
- Identidade própria com logotipo e favicon em SVG, tema escuro, animações suaves, layout responsivo e navegação por teclado.

**As mecânicas de jogo ficam para uma etapa posterior.** Não há correção de respostas, avanço de perguntas, contagem regressiva, cálculo de pontuação, histórico de partidas ou ranking real. Os totais de perguntas nos cartões são exemplos visuais; o conjunto atual contém uma pergunta demonstrativa por categoria.

## Tecnologias e versões

Versões instaladas na implementação inicial; as resoluções exatas ficam no `package-lock.json`.

| Tecnologia                  | Versão           | Uso                                 |
| --------------------------- | ---------------- | ----------------------------------- |
| Next.js                     | 16.5.1           | App Router e exportação estática    |
| React / React DOM           | 19.3.1           | Interface e estado local            |
| TypeScript                  | 5.9.3            | Tipagem estrita                     |
| Tailwind CSS                | 4.3.5            | Base CSS, tokens e utilitários      |
| Motion                      | 15.0.2           | Transições de entrada               |
| Lucide React                | 1.89.0           | Ícones                              |
| ESLint / eslint-config-next | 9.39.5 / 16.5.1  | Lint e regras de React/Next.js      |
| Prettier                    | 3.10.2           | Formatação                          |
| DM Sans / Space Grotesk     | Fontsource 5.3.1 | Fontes hospedadas junto à aplicação |

Ambiente utilizado: **Node.js 24.21.0** e **npm 11.19.0**. O arquivo `.nvmrc` indica Node.js 24. O ESLint 9 foi mantido por compatibilidade com os intervalos de dependências dos plugins incluídos no Next.js; o npm informa que essa linha do ESLint já está descontinuada.

## Executar localmente

Requisitos: Node.js 24 e npm 10 ou superior.

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Não é necessário criar `.env`, credenciais ou serviços externos.

## Validar e gerar a versão estática

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
```

O build gera a pasta `out/`, contendo HTML, CSS, JavaScript e fontes. Para conferir essa saída localmente:

```bash
npm start
```

O comando serve `out/` como arquivos estáticos. Não utiliza `next start`, pois o projeto está configurado com `output: "export"`. Um servidor estático é suficiente para hospedagem; não há servidor de aplicação.

Para formatar o código:

```bash
npm run format
```

## Organização

```text
public/              # Logotipo reutilizável
src/
  app/               # Layout, metadados, favicon e rotas do App Router
  components/        # Navegação, marca e componentes de interface compartilhados
  data/              # Categorias, dificuldades, perguntas e resultados demonstrativos
  features/          # Telas organizadas por funcionalidade
    explore/
    quiz/
    results/
    ranking/
  lib/               # Persistência de preferências no navegador
  styles/            # Base visual, navegação e componentes compartilhados
  types/             # Contratos TypeScript do domínio
```

As páginas do App Router compõem as telas. O estado interativo permanece em componentes cliente; layout e metadados são preparados estaticamente. Estilos compartilhados e regras responsivas ficam separados das telas.

## Persistência e limites

- Categoria e dificuldade são salvas no LocalStorage sob a chave versionada `quizora:preferences:v1`.
- Os valores são validados antes do uso; dados inválidos retornam às preferências padrão.
- Alterações são sincronizadas entre abas. Quando o armazenamento estiver indisponível, as seleções continuam funcionando em memória durante a sessão.
- Não são armazenados dados pessoais, respostas ou pontuações nesta etapa.
- Não há backend, API, autenticação, cookies de sessão ou banco de dados externo.
- Fontes e ilustrações são locais; não há integração com analytics nem carregamento de imagens de terceiros.

## Acessibilidade

Idioma `pt-BR`, hierarquia de títulos, regiões de navegação, atalho para o conteúdo, indicação acessível de seleção, foco visível, menu móvel com controle de foco e fechamento por Esc. As animações respeitam `prefers-reduced-motion`.

## Git

O repositório Git e o remoto GitHub preexistentes foram preservados. Os commits seguem [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/).

A primeira etapa termina na estrutura visual e técnica. A evolução das mecânicas depende de uma nova solicitação.

## Verificação inicial — 10/12/2026

- `lint`, `typecheck`, `format:check` e `build` concluídos com sucesso.
- Rotas `/`, `/partida/`, `/resultados/` e `/ranking/` verificadas por HTTP na saída estática, junto ao logo, favicon e resposta 404.
- Os 15 assets locais referenciados pelos documentos HTML foram encontrados na exportação.
- `npm audit --omit=dev`: nenhuma vulnerabilidade reportada.
- Corrigidos avisos do ESLint e a configuração de rolagem suave do Next.js.
- **Limitação do ambiente:** a inspeção visual completa em navegador não foi concluída, pois a ferramenta de navegador local permaneceu desativada. Essa limitação foi mantida conforme orientação do usuário. Responsividade e interações ainda precisam dessa validação visual.
- **Aviso de desenvolvimento no Windows:** o Watchpack tentou ler `D:\System Volume Information` e reportou `EINVAL`. A configuração explícita da raiz e uma tentativa de polling não eliminaram o aviso. O servidor respondeu às rotas e o build passou. A prévia estática com `npm run build` e `npm start` funciona sem o observador de arquivos; nenhum arquivo ou permissão do sistema foi alterado.
