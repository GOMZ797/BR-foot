# Retomada do BR Foot

Leia [AGENTS.md](../AGENTS.md) e o [roadmap](ROADMAP.md). O PR #19 registrou a continuidade na main em a3d2d61. A branch feature/v14-gestao-elenco reúne os PRs #16, #17 e #18 por ancestralidade. Confira a integração desta branch antes de iniciar outro PR. Evite reaplicar os PRs #12, #14 e #15, já incluídos no #16.

## Estado da v14

O calendário compacto, o duelo tático e as partidas ao vivo usam a seleção por posição, desgaste, entrosamento e importância. No Elenco, a seleção automática oferece quatro estratégias. O XI salvo prevalece enquanto a formação for compatível e os titulares estiverem aptos. Use a ação de voltar à seleção automática para rodar o elenco a cada jogo.

O Chromium local aprovou 173 verificações. Os testes de calendário e rotação cobrem duas divisões, recuperação, transição de save legado, substituição por lesão e retorno. Verifique o Quality Gate pelo SHA remoto antes de declarar a integração validada.

## v15 em desenvolvimento — feature/v15-emprestimos

Esta branch parte do PR #20 (0c5b561). A primeira entrega do mercado permite receber jogadores até a virada da temporada e comprar pelo preço fixado na janela. As folhas dividem o salário em partes iguais, com eventual real excedente a cargo do clube que recebe. Sem compra, devolva o atleta antes da contagem anual do contrato. As sanções e o orçamento se aplicam às duas operações.

Validação local com 175 verificações Chromium e testes de empréstimo, folha, sanção, recarga, compra e devolução. Em quatro simulações com a semente 425, uma por estratégia, o atleta retornou ao clube de origem na virada. Teste de uso físico do Safari no iPhone XR ainda pendente para a v14.

## Próxima ação

Confira o PR #20 e o PR de empréstimos pelo SHA atual. Antes de publicar a v14, teste retomada e backup no Safari físico. Continue a v15 por propostas simultâneas. Parta de openTransferWindow, acceptOffer e counterOffer. Permita mais de um comprador interessado no mesmo atleta, encerre as propostas concorrentes após fechar a venda, valide os orçamentos e teste recarga durante a negociação. Confira a integração e a versão publicada antes de alterar o estado do roadmap.
