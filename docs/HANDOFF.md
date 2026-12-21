# BR Foot | Retomada • 20/12/2026

**Integração** — PR #26 integrado em feature/v15-emprestimos pelo commit 35ad66f. Confira o [PR #21](https://github.com/GOMZ797/BR-foot/pull/21) e a CI. Após a integração retome a main atual. Leia AGENTS.md e docs/PROMPT_MESTRE.md.

**Jogo validado em 77da1cc** — Central progressiva, Elenco com campo e trocas, atalhos e retornos de menu, partida protegida contra saída acidental, mandos de liga equilibrados e ajuste de conversão compartilhado. Calendários já sorteados permanecem intactos. [Quality Gate](https://github.com/GOMZ797/BR-foot/actions/runs/50706482332) passou nos quatro jobs, inclusive Chromium, WebKit XR e stress. PR #27 temporário encerrado sem integração. O commit seguinte só adiciona documentação e diagnósticos. Consulte [resultados e reprodução](BALANCEAMENTO_XR.md).

**Próxima ação** — Revalide o SHA integrado e compare o blob de index.html com c53c9dd6ef1b49e124068f7a6705750490cfeae0. Pendente testar no Safari físico após autorização de publicação privada. O [site](https://br-foot-xr.enchantingpatch32.chatgpt.site) continua na versão 1, anterior ao PR #26. Não sobrescrever saves. Para reverter este lote restaure os arquivos de jogo de aa90458 e ajuste os testes correspondentes.

**Limites** — ainda há diferença entre simulação rápida e ao vivo. Antes de alterar o motor novamente, separar efeito do clima, limite de força e substituições. Os resultados financeiros de uma carreira não justificam mudança global de preços. Não há aprovação para alterar a política de envelhecimento dos atletas.
