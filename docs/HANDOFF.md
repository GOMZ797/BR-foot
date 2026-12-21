# BR Foot | Campo e Central • 20/12/2026

**Prioridade de Rodrigo** — validar Elenco e Central no XR. Retomar [PR #26](https://github.com/GOMZ797/BR-foot/pull/26), feature/central-xr sobre feature/v15-emprestimos. Leia [AGENTS.md](../AGENTS.md) e [prompt mestre](PROMPT_MESTRE.md). Confira as pontas antes de editar. O PR #21 contém o motor v15.

**Elenco em 9245fc8** — campo com o XI do motor, reservas aptos, troca manual persistida e recuperação da escalação se a gravação falhar. Teste node tests/pitch.js com 40 clubes × 5 formações × 4 planos, 8.800 trocas, 17.600 recusas. Regressão com 11.400 partidas, 100 ao vivo e Central dos 40 clubes passaram. A execução de npm test omitiu falhas de arquivos históricos ausentes no resultado do processo. Arquivos recuperados, teste corrigido para falhar e 9/9 migrações aprovadas na reexecução isolada. Reverter o lote de Elenco para c8e3183 se necessário.

**Central em 7ee6d06** — partida e métricas, duas decisões visíveis com expansão das demais, agenda sem repetir o jogo atual, simulação anual separada. A barra fixa preserva os quatro destinos removidos dos atalhos. Sem mudança no formato dos saves.

**Verificado localmente** — npm test completo e node tests/central.js passaram. 40 clubes no teste da Central. Regressão de 11.400 partidas em 15 temporadas, 100 partidas ao vivo e equivalência do JS incorporado. Não somar execuções repetidas.

**Próxima ação** — executar node tests/webkit-xr.js com Playwright e WebKit, verificar pitch-414, pitch-896, pitch-compare, cancelamento, persistência e recarga do XI. Executar npm test completo com os arquivos históricos e Chromium E2E, conferir as capturas da Central, toque, rotação, nomes longos e acesso às ofertas. NÃO EXECUTADO nesta revisão por indisponibilidade do navegador. Verificar CI antes de integrar. Se houver regressão, reverter o lote visual da Central para 1c5e876. Preservar saves.

**Publicação anterior** — [BR Foot privado](https://br-foot-xr.enchantingpatch32.chatgpt.site), versão 1 com blob b95f5fc8daa8c7a2eacce34ce7d7b2126f533307. O PR #26 não está publicado. Safari físico, retomada e backup pendentes. Confirmar autorização antes de publicar.
