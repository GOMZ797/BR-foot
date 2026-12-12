# BR Foot | Contexto vigente

Atualizado em 12/12/2026. Este arquivo substitui a fotografia anterior do projeto. O histórico completo permanece nos commits e PRs do GitHub.

## Produto
BR Foot (Brasil Manager 26) é um jogo local de carreira e gestão de futebol brasileiro, executado em um único arquivo HTML. Diretriz: **realismo no motor, simplicidade na mão do jogador**. EA SPORTS FC 26 é referência de categorias e experiência, não de código, telas, textos, marcas ou assets.

## Estado do projeto
- Versão estável declarada: v13.0.0 na `main`.
- Repositório oficial: https://github.com/GOMZ797/BR-foot
- Branch da v14: `feature/v14-gestao-elenco` reúne os PRs #16 a #19. Consulte AGENTS.md e o roadmap antes de retomar.
- Entrega em validação: escalação sugerida, controles mobile, partidas ao vivo e equilíbrio tático dos PRs #12, #14 e #15.
- O HTML da branch é autocontido: CSS e JavaScript embutidos, sem scripts/ativos externos. O espelho `src/game.js` deve permanecer idêntico ao script de `index.html`.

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


## Duelo tático em revisão

A branch `feature/duelo-tatico-balanceado` prossegue do PR #14. O jogador escolhe pressão alta, jogo direto, posse, bloco baixo ou equilíbrio na tela de tática e durante a partida. O motor contabiliza a continuidade da escalação, o custo físico da pressão e a reação dos técnicos ao placar aos 55, 70 e 80 minutos. Os resultados reproduzíveis estão descritos no handoff.
