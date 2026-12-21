# BR Foot | Contexto vigente

Atualizado em 20/12/2026. Este arquivo substitui a fotografia anterior do projeto. O histórico completo permanece nos commits e PRs do GitHub.

## Produto
BR Foot (Brasil Manager 26) é um jogo local de carreira e gestão de futebol brasileiro, executado em um único arquivo HTML. Diretriz: **realismo no motor, simplicidade na mão do jogador**. EA SPORTS FC 26 é referência de categorias e experiência, não de código, telas, textos, marcas ou assets.

## Estado do projeto
- Contratos v15 (16/12/2026) usam luvas à vista e multa opcional como limite para novas ofertas e contrapropostas. O usuário confirma a venda. Saves antigos continuam sem multa.
- A versão estável declarada é v13.0.0. A v14 foi integrada à `main` pelo PR #20 em `645fad0` e aguarda validação física no Safari e publicação.
- Repositório oficial: https://github.com/GOMZ797/BR-foot
- A base v15 entrou na main pelo [PR #21](https://github.com/GOMZ797/BR-foot/pull/21). Consulte o [handoff](docs/HANDOFF.md) e o [roadmap](docs/ROADMAP.md) antes de retomar.
- O HTML da branch é autocontido: CSS e JavaScript embutidos, sem scripts/ativos externos. O espelho `src/game.js` deve permanecer idêntico ao script de `index.html`.

O [ajuste econômico](docs/ECONOMIA.md) do PR #29 mantém o formato de save e inclui projeção mensal, simulação de contratações e cota por desempenho.

## Sistemas atuais
Brasileirão A/B, Copa do Brasil, Libertadores simplificada, cinco copas macro-regionais, base anual de jovens, mercado, finanças, diretoria, notícias, partidas ao vivo, calendário e saves locais.

## Decisões permanentes
1. Não aposentar atletas automaticamente.
2. Não regredir atributos técnicos por idade.
3. Preservar saves, histórico e compatibilidade nas migrações.
4. Navegação principal em cinco áreas: Início, Elenco, Competições, Mercado e Clube.
5. Mobile com navegação inferior; desktop com barra lateral.
6. Detalhes avançados progressivos. Toda ação visível deve funcionar e dar feedback.
7. Alterações incrementais, sem reescrita ampla.
8. Trabalhar em branches e PRs. Não gravar diretamente na `main`.

## Compatibilidade mobile
- Alvo de teste iPhone XR: 414×896 CSS px retrato e 896×414 paisagem, DPR 2.
- Viewport com `viewport-fit=cover`, áreas seguras do iOS e layout responsivo.
- Inputs com fonte de 16px para evitar zoom automático do Safari.
- Botões e controles secundários com alvo mínimo de toque de 44px.
- Navegação inferior considera safe-area e conteúdo reserva espaço para não ficar encoberto.
- O E2E usa Chromium emulado. Safari real em iPhone ainda precisa de validação manual.

## Saves e privacidade
Os saves são locais no navegador via `localStorage`, com exportação/importação JSON e tratamento de falha de armazenamento. Para uso contínuo no iPhone, preferir abrir em uma origem HTTPS estável e usar Safari normal, não aba privada. Fazer backup JSON antes de limpar dados do navegador ou trocar a origem. Arquivo aberto via `file://` pode ter persistência diferente conforme o navegador.

## Arquitetura e qualidade
- `index.html`: jogo distribuível e executável.
- `src/game.js`: espelho legível do JavaScript.
- `tests/`: regressão, partidas ao vivo, carreira longa, cenários, finanças, migrações, matriz combinatória, stress e Chromium E2E.
- `.github/workflows/quality.yml`: Quality Gate em três jobs: funcional/simulação, Chromium E2E e stress.
- Node.js 22 para testes locais; o jogo não requer servidor nem dependência de runtime.

## Limites conhecidos
Série C/D, estaduais completos e suspensão acumulada não estão implementados. Os regionais são cinco competições macro-regionais. Libertadores e outros sistemas ainda usam simplificações documentadas no código. A agenda compacta reúne os torneios em 72 datas. A carreira legada adota a agenda na primeira virada com abertura de janeiro ainda disponível.

## Regra de continuidade
Ao terminar cada sessão, substituir o estado vigente em `PROJECT_CONTEXT.md`, `docs/HANDOFF.md`, `docs/ROADMAP.md` e `README.md`; manter documentos concisos. Não anexar diários repetitivos. Não registrar tokens, credenciais ou saves pessoais.

## Mercado da v15

A janela da rodada 10 é substituída na 35 e o mercado fecha na 38. Empréstimos dividem a folha e reservam uma vaga no clube de origem até a compra ou devolução. O gerador consulta até 12 clubes com alvos acessíveis por janela. Cada clube faz no máximo uma oferta, com limite de três compradores por jogador. A IA considera necessidade por posição, perfil, pedido de saída e verba disponível.

A contraproposta aceita preserva o preço anterior e espera confirmação. Recusar encerra apenas aquela negociação. Na venda, confira novamente caixa, verba da IA, projeção com salário, sanções, empréstimos e vagas. Transfira o contrato vigente uma vez e encerre todas as ofertas pelo atleta. O formato de save continua v15 e a migração aceita ofertas sem preço anterior.
