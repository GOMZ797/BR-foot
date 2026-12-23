# BR Foot | Contexto vigente

A sequência atual de evolução segue [as 11 diretrizes](docs/DIRETRIZES.md). Consulte o HANDOFF para o passo ativo. As versões anteriores são referência histórica.

Atualizado em 22/12/2026. Este arquivo substitui a fotografia anterior do projeto. O histórico completo permanece nos commits e PRs do GitHub.

## Produto
BR Foot (Brasil Manager 26) é um jogo local de carreira e gestão de futebol brasileiro, executado em um único arquivo HTML. Diretriz: **realismo no motor, simplicidade na mão do jogador**. EA SPORTS FC 26 é referência de categorias e experiência, não de código, telas, textos, marcas ou assets.

## Estado do projeto
- Código oficial https://github.com/GOMZ797/BR-foot
- Partidas usam modelo compartilhado de chances e duelo tático. O campo apresenta jogadores em perspectiva 2.5D e gols paralelos da rodada.
- Classificações mostram zonas por linha. Mercado apresenta impacto de caixa e salário, com confirmação.
- Notícias ilustradas e identidade visual brasileira com arte original. PRs #47 e #48 publicados no Site privado. Consulte docs/HANDOFF.md para os identificadores e a retomada.
 
## Sistemas atuais
Brasileirão A/B, Copa do Brasil, Libertadores simplificada, estaduais por UF em formato adaptado, base anual de jovens, mercado, finanças, diretoria, notícias, partidas ao vivo, calendário e saves locais.

## Decisões permanentes
1. Não aposentar atletas automaticamente.
2. Não regredir atributos técnicos por idade.
3. Preservar saves, histórico e compatibilidade nas migrações.
4. Navegação principal em cinco áreas: Início, Elenco, Competições, Mercado e Clube.
5. Mobile com navegação inferior; desktop com barra lateral.
6. Detalhes avançados progressivos. Toda ação visível deve funcionar e dar feedback.
7. Mudanças devem resolver problemas observáveis e ter testes de comportamento.
8. Trabalhar em branches e PRs. Não gravar diretamente na `main`.

## Compatibilidade mobile
- Alvo de teste iPhone XR: 414×896 CSS px retrato e 896×414 paisagem, DPR 2.
- Viewport com `viewport-fit=cover`, áreas seguras do iOS e layout responsivo.
- Inputs com fonte de 16px para evitar zoom automático do Safari.
- Botões e controles secundários com alvo mínimo de toque de 44px.
- Navegação inferior considera safe-area e conteúdo reserva espaço para não ficar encoberto.
- O E2E cobre Chromium e WebKit emulados. Safari real em iPhone ainda precisa de validação manual.

## Saves e privacidade
Os saves são locais no navegador via `localStorage`, com exportação/importação JSON e tratamento de falha de armazenamento. Para uso contínuo no iPhone, preferir abrir em uma origem HTTPS estável e usar Safari normal, não aba privada. Fazer backup JSON antes de limpar dados do navegador ou trocar a origem. Arquivo aberto via `file://` pode ter persistência diferente conforme o navegador.

## Arquitetura e qualidade
- `index.html`: jogo distribuível e executável.
- `src/game.js`: espelho legível do JavaScript.
- `tests/`: regressão, partidas ao vivo, carreira longa, cenários, finanças, migrações, matriz combinatória, stress e Chromium E2E.
- `.github/workflows/quality.yml`: Quality Gate com testes funcionais, stress, Chromium e WebKit.
- Node.js 22 para testes locais; o jogo não requer servidor nem dependência de runtime.

## Limites conhecidos
Séries C/D, regulamentos estaduais completos e suspensão acumulada não estão implementados. Os participantes de 2026 de SP, RJ e RS estão documentados em src/game.js. Libertadores e outros sistemas ainda usam simplificações documentadas no código. A agenda compacta reúne os torneios em 72 datas. A carreira legada adota a agenda na primeira virada com abertura de janeiro ainda disponível.

## Regra de continuidade
Ao retomar, leia `docs/HANDOFF.md` e use `docs/CONTEXT_INDEX.md` por assunto. Ao terminar cada sessão, substituir o handoff; atualizar contexto, roadmap e README quando mudarem. Manter documentos concisos. Não anexar diários repetitivos. Não registrar tokens, credenciais ou saves pessoais.

## Mercado da v15

A janela da rodada 10 é substituída na 35 e o mercado fecha na 38. Empréstimos dividem a folha e reservam uma vaga no clube de origem até a compra ou devolução. O gerador consulta até 12 clubes com alvos acessíveis por janela. Cada clube faz no máximo uma oferta, com limite de três compradores por jogador. A IA considera necessidade por posição, perfil, pedido de saída e verba disponível.

A contraproposta aceita preserva o preço anterior e espera confirmação. Recusar encerra apenas aquela negociação. Na venda, confira novamente caixa, verba da IA, projeção com salário, sanções, empréstimos e vagas. Transfira o contrato vigente uma vez e encerre todas as ofertas pelo atleta. O formato de save continua v15 e a migração aceita ofertas sem preço anterior.

## Fontes visuais
Edite src/game.js e src/matchday.css. Execute npm run sync:html e npm run check antes do commit.

## Experiência visual
Edite src/experience.js, src/experience.css, src/match-world.js e src/match-world.css. Execute npm run sync:html. O montador incorpora as fontes ao HTML.


## Mundo da partida
Movimentação por função, progressão de posse, cobertura, biotipos aproximados e atributos individuais alimentam campo e motor. A redação usa resultados e lances reais da simulação, com reações fictícias e ilustrações locais. Entrosamento e força evoluem entre partidas e temporadas. Consulte docs/HANDOFF.md para a publicação e os limites.
