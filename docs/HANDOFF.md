# BR Foot — retomada 21/12/2026

Leia AGENTS.md e docs/PROMPT_MESTRE.md. O jogo está publicado no endereço privado https://br-foot-xr.enchantingpatch32.chatgpt.site, versão 3, commit da hospedagem 6278fdcda09d699012aaee04eb808a9a2a16d3a6. A implantação retornou succeeded, acesso customizado preservado. A navegação no navegador de verificação exigiu login, sem acesso ao jogo autenticado ou ao iPhone físico.

A entrada não retoma automaticamente o último save. A tela de carreiras oferece nova carreira e teste temporário isolado, com escolha explícita de divisão e clube. O teste não persiste após recarga. Saves anteriores permanecem no armazenamento do navegador. Nova identidade azul e branca, entrada com diagrama de campo e navegação de seleção redesenhada. O motor permanece preservado.

Evidência local: node --check e tests/entry-v3.cjs passaram com save sintético do Palmeiras e novo teste Flamengo. Chromium local indisponível por binário ausente; verificar Quality Gate desta branch. Antes de integrar, conferir os testes de navegador e estresse. Próxima ação após integração: avaliar visual das telas internas em navegador autenticado e no iPhone XR, conferir seleção e navegação por toque. Não apagar saves. Reversão da hospedagem pela versão 2. Manter index.html e src/game.js sincronizados.
