# BR Foot — retomada

## Estado e continuidade
- Código oficial: https://github.com/GOMZ797/BR-foot
- Site privado: https://br-foot-xr.enchantingpatch32.chatgpt.site/
- PR #42 integrado em `cd53d7122511d5b659900ff316dd3e4fe16c74b3`. Quality Gate aprovado nos quatro jobs.
- Site privado publicado com sucesso em 22/12/2026, commit do site `3cb38cf5e4c2e321df49bec05ebc6daa8feadff9`. Acesso mantido para o proprietário.
- Verificado no site publicado com teste temporário de Flamengo, classificação, artilharia, escalação e campo ao vivo.
- Grafo de consulta anterior: https://br-foot-grafo-consulta.enchantingpatch32.chatgpt.site/ . Pode estar desatualizado. A fonte e este documento prevalecem.

## O que mudou
- Campo ao vivo com passes animados, identificação de posse, finalização e jogadores desenhados.
- Escalação com nota efetiva por posição, troca por toque ou arraste e salvamento do XI.
- Classificação com zonas de acesso, copas continentais e queda. Série B com playoffs de ida e volta para duas vagas.
- Artilharia por competição e escudos de reserva com cores e siglas do clube.
- Correções de formatação financeira e nota de jogador que causavam falhas na interface.

## Validar e publicar
1. Verifique `main`, os resultados do Quality Gate e o SHA do merge.
2. No repositório de origem do Site, preserve `.openai/hosting.json`, atualize `dist/index.html` com o arquivo de `main` e publique como privado no endereço existente.
3. Confirme status `succeeded` e teste partida, classificação, artilharia e troca de jogadores em viewport de iPhone XR.
4. Atualize este handoff com o SHA e resultado da publicação. Não apague saves locais.

## Limites
As regras continentais e a Copa do Brasil ainda usam um formato adaptado ao conjunto de clubes. Escudos sem imagem cadastrada são representações próprias. WebKit emulado e viewport móvel não substituem um iPhone físico.
