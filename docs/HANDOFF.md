# BR Foot | Handoff atual

Atualizado em 05/12/2026. Documento de estado; substituir este conteúdo a cada sessão, sem anexar novos diários.

## Onde estamos
- Repositório: https://github.com/GOMZ797/BR-foot
- Estável: `main`, commit conhecido `8d58c668a7a6211d3a91bc9437ec0019905f183d`.
- Em andamento: [PR #12](https://github.com/GOMZ797/BR-foot/pull/12), branch `feature/lineup-suggestion-and-fatigue-alerts`.
- Versão estável declarada: v13.0.0.
- Próximo objetivo: terminar validação da escalação inteligente e liberar o jogo para teste do usuário.

## Entrega do PR #12
A tela Elenco sugere onze titulares, exibe posição/overall/desgaste e contagem de lesionados, permite salvar o XI, respeita a escalação salva quando válida, substitui automaticamente titulares indisponíveis e permite voltar à seleção automática. Desgaste alto é alerta, não bloqueio. O jogo ainda não possui suspensão acumulada.

## Correção desta sessão
- Corrigida a tela Elenco para detectar uma escalação salva mesmo quando sua formação não corresponde mais à formação atual.
- Quando a formação muda, o jogo apresenta uma mensagem explícita e mostra a seleção segura para a formação atual.
- `src/game.js` e o script embutido em `index.html` foram mantidos idênticos.
- Adicionado teste E2E para troca de formação, fallback e salvamento do novo XI.
- Adicionada asserção de regressão para exigir o aviso da tela.
- Código alterado na branch do PR; consultar o HEAD atual diretamente no GitHub antes de qualquer nova alteração.

## Validação
- O PR registra execução direta anterior de 2.000.000 decisões de escalação e 200.000 partidas completas, em duas sementes para cada bateria. Esses números são evidência anterior à correção desta sessão, não uma nova execução.
- A correção e os novos testes ainda precisam do Quality Gate oficial no HEAD final.
- Exigir os três jobs verdes: funcional/simulação, Chromium E2E e stress. O job stress deve concluir as duas sementes de escalação e as duas sementes de partidas.
- Não fazer merge com checks ausentes, pendentes ou de SHA anterior.

## Próxima ação exata
1. Sincronizar a branch do PR #12 com `main` e resolver qualquer divergência sem sobrescrever código ou documentação atual.
2. Conferir que o PR está mergeable.
3. Aguardar a execução automática do Quality Gate disparada pela atualização da branch e conferir os três jobs no SHA exato.
4. Se aprovado, integrar PR #12.
5. Depois do merge, fornecer a versão executável da `main` para o usuário testar e continuar a auditoria da Central/Elenco.
6. Não iniciar o calendário unificado antes de estabilizar as automações do Elenco e da Central.

## Regras para a próxima sessão
Ler este arquivo, `PROJECT_CONTEXT.md`, `docs/ROADMAP.md` e `docs/UX_REFERENCE.md`. Consultar GitHub novamente; não confiar em SHA ou status deste texto se o repositório tiver avançado. Trabalhar em branch, atualizar os arquivos de contexto por substituição e encerrar com resultado de testes, riscos e próxima ação. Não registrar segredos.
