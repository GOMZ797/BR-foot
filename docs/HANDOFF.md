# BR Foot | Central progressiva • 20/12/2026

**Prioridade de Rodrigo** — organizar a navegação do XR em blocos progressivos. Retomar [PR #26](https://github.com/GOMZ797/BR-foot/pull/26), feature/central-xr sobre feature/v15-emprestimos. Leia [AGENTS.md](../AGENTS.md) e [prompt mestre](PROMPT_MESTRE.md). Confira as pontas antes de editar. O PR #21 contém o motor v15.

**Implementado em 7ee6d06** — partida e métricas, duas decisões visíveis com expansão das demais, agenda sem repetir o jogo atual, simulação anual separada. A barra fixa preserva os quatro destinos removidos dos atalhos. Sem mudança no formato dos saves.

**Verificado localmente** — npm test completo e node tests/central.js passaram. 40 clubes no teste da Central. Regressão de 11.400 partidas em 15 temporadas, 100 partidas ao vivo e equivalência do JS incorporado. Não somar execuções repetidas.

**Próxima ação** — executar node tests/webkit-xr.js e Chromium E2E, conferir as capturas da Central, toque, rotação, nomes longos e acesso às ofertas. NÃO EXECUTADO nesta revisão por indisponibilidade do navegador. Verificar CI antes de integrar. Se houver regressão, reverter o lote visual da Central para 1c5e876. Preservar saves.

**Publicação anterior** — [BR Foot privado](https://br-foot-xr.enchantingpatch32.chatgpt.site), versão 1 com blob b95f5fc8daa8c7a2eacce34ce7d7b2126f533307. O PR #26 não está publicado. Safari físico, retomada e backup pendentes. Confirmar autorização antes de publicar.
