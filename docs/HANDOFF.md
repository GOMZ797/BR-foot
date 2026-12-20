# BR Foot | 20/12/2026

**Lote visual em revisão** — feature/central-xr sobre feature/v15-emprestimos, CSS em 83d67fb. Prioridade atual de Rodrigo: equilíbrio da central inspirado no modo carreira. Conferir contraste, nomes compridos e botões em retrato e paisagem. HTML publicado abaixo ainda é o anterior. Safari físico NÃO EXECUTADO. Reversão: restaurar somente o CSS de index.html de 8d68d1a.

**Prioridade de Rodrigo** — abrir o jogo no Safari do iPhone XR. O link anterior era um arquivo local do computador e no celular houve tela branca ou falha. A causa da tela branca no Safari continua sem diagnóstico.

## Comece aqui

1. Leia [AGENTS.md](../AGENTS.md) e o [prompt mestre](PROMPT_MESTRE.md). Confira a [main](https://github.com/GOMZ797/BR-foot/commits/main), o [PR #21](https://github.com/GOMZ797/BR-foot/pull/21) e os testes da ponta atual. Se estiver aberto, continue em `feature/v15-emprestimos`. Se integrado, use a main atualizada. Preserve trabalho local. Se fechado sem merge, compare as revisões antes de escolher a base.
2. A v14 entrou pelo PR #20 em `645fad0`. A v15 em `9045850` já inclui empréstimos, ofertas concorrentes, contrapropostas, contratos, luvas e multas. Não reaplique os PRs antigos. Consulte [regras](../PROJECT_CONTEXT.md) e [roadmap](ROADMAP.md) na branch de trabalho.
3. **Próxima ação** — abrir [BR Foot privado](https://br-foot-xr.enchantingpatch32.chatgpt.site) no Safari do XR com a conta proprietária e seguir o teste abaixo. O link local anterior deve ser descartado. O painel de publicação confirmou a URL HTTPS da versão 1. O navegador de verificação excedeu o tempo limite, sem evidência visual. Não republicar o mesmo pacote para tentar corrigir um problema ainda sem diagnóstico.

## Evidências e limites

- [CI da ponta da v15](https://github.com/GOMZ797/BR-foot/actions/runs/50060021463) aprovada em `29996d4` nos quatro jobs. HTML idêntico ao da revisão abaixo.

- [Quality Gate #76](https://github.com/GOMZ797/BR-foot/actions/runs/49839013926) aprovado em `90458501fe567e554d95525032a98df7c34ef762`. Passaram funcional/simulação, stress, Chromium e WebKit XR. Para reproduzir o último, use Playwright 1.56.1 com WebKit e `node tests/webkit-xr.js`. Confira novamente a CI ao mudar o SHA.
- HTML local v15 XR com SHA-256 `13cc2c97860a572dc73093afe81970de698cec77e6e0bb3a31cdf99ccd9136bd`. Passaram 100 mil partidas com semente `0xCAFE2026` e 40 restaurações com armazenamento simulado. O HTML preparado para o site e o index.html de `9045850` têm o mesmo blob Git `b95f5fc8daa8c7a2eacce34ce7d7b2126f533307`.
- Site privado `br-foot-xr`, projeto `appgprj_6b22b3d47064819182cc5d9c8060f93a`. Fonte preparada no repositório do site em `4266e46db734edc1be4e2fa196bafcc01eacd9d2`. Publicação privada confirmada em 17/12/2026. Não dependa de arquivos deste computador.
- **NÃO EXECUTADO** — validação da URL publicada em Safari físico. Conferir autenticação, menu, toque, rotação, carreira, fechamento e retomada, exportação e importação em perfil limpo. Preservar o save original. Se falhar, localizar a etapa (acesso, entrega do HTML, inicialização ou leitura do save) antes de alterar o motor. Em regressão, restaurar a versão privada anterior se existir ou retirar a versão defeituosa.

## Depois do acesso mobile

Próximo tema do produto para avaliação — empresários e pedidos de saída, incluindo interação com multas e ofertas pendentes. Manter as regras dos contratos já implementadas. Para novo escopo, seguir a fase 0 e registrar as decisões de Rodrigo aqui.

Ao encerrar, substitua este resumo. Mantenha uma prioridade, revisão e PR, decisões aprovadas, evidências, limites e próximo passo. Não cole conversas, segredos ou saves.
