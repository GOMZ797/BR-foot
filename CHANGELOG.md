# Changelog

## Em desenvolvimento

- Cria arquitetura de experiência com navegação em cinco áreas, menus em profundidade, blocos visuais, regras de automação e critérios de aceite.
- Consolida a direção: simulação realista, controles casuais, interface organizada em blocos e opções avançadas recolhidas.
- Expande o mapa de sistemas do EA SPORTS FC 26 como referência funcional, sem copiar ativos ou telas proprietárias.
- Registra uma direção de paleta original BR Foot inspirada no contraste do futebol moderno.

## Em desenvolvimento

- Corrige o mata-mata da Libertadores: empates agora são decididos nos pênaltis, com placar e vencedor persistidos no save.
- Simplifica a postura tática com três escolhas nomeadas (defensiva, equilibrada e ofensiva); o ajuste manual fica recolhido como opção avançada.
- Adiciona testes de regressão para os pênaltis da Libertadores e para os controles táticos.
- Cria documentação permanente de continuidade, visão de produto, referência de mecânicas do EA SPORTS FC 26 e instruções para chats/agentes.

## v13.0.0

- Impede que a virada anual descarte regionais pendentes: regionais e Copa do Brasil são concluídos antes do reset.
- Registra os cinco campeões macro-regionais por temporada e mantém até 12 temporadas no save.
- Prioriza a posição mais carente do elenco ao gerar a promessa da base, em vez de sortear posições sem considerar o plantel.
- Acrescenta potencial individual, faixa estimada de observação e taxa de desenvolvimento influenciada pela estrutura de base e pelo treinador.
- Limita a evolução anual do jovem promovido ao potencial individual, sem reduzir atributos e sem alterar a regra de longevidade.
- Migra saves v14 para v15 e preserva o histórico regional existente.

## v12.0.0

- Adiciona cinco copas regionais simplificadas por macro-região, cobrindo os 40 clubes das Séries A e B.
- Cada regional usa pontos corridos em turno único e final entre os dois primeiros, com pênaltis em caso de empate.
- Integra os campeonatos regionais à simulação da temporada e preserva os campeões no save.
- Adiciona base de jovens com uma promessa por temporada, entre 16 e 18 anos, e apenas duas decisões: promover ou dispensar.
- Migra saves da versão interna 13 para 14, preservando carreira e criando os novos sistemas quando ausentes.
- Mantém a regra permanente de não aposentadoria e não regressão de atributos por idade.
- Preserva uma promessa já revelada e ainda não decidida durante a virada da temporada.
- Testa a simulação integral das Séries A/B, regionais e Copa do Brasil em conjunto.
- E2E Chromium: 73/73 verificações aprovadas; suíte funcional e stress repetido concluídos com sucesso no Quality Gate `47516525513`.


## Regra permanente de longevidade

- Remove aposentadoria automática: jogadores permanecem ativos mesmo após os 38 anos, inclusive no mercado livre.
- Remove queda de overall por idade; atributos técnicos não diminuem na virada da temporada.
- Adiciona teste de longevidade para jogadores no elenco e agentes livres.


## v11.0.0

- Adiciona a Copa do Brasil com os 40 clubes das Séries A e B.
- Implementa fase preliminar com 16 clubes, entrada direta de 24 clubes na fase de 32 e mata-mata até a final.
- Empates eliminatórios são decididos por disputa de pênaltis.
- Registra histórico das seis fases e o clube campeão no save.
- Migra saves anteriores para a versão interna 13 sem apagar carreiras existentes.
- Adiciona testes automatizados da competição para carreiras iniciadas na Série A e na Série B.
- Corrige a inicialização financeira que rebaixava a versão do save de 13 para 12; exportação e migração agora preservam a versão atual.


## v10

- Projetos esportivos de clubes com metas e ciclo de revisão plurianual.
- Memória de clube com histórico de temporadas, desempenho, promoção/rebaixamento e confiança da diretoria.
- Personalidade, filosofia, formação preferida e reputação de treinadores.
- Compatibilidade treinador-clube e mercado autônomo de técnicos.
- Mercado de jogadores influenciado pelo projeto e perfil financeiro/esportivo do clube.
- Motor de cenários contextuais com seed determinística, histórico, cooldown e trava contra processamento mensal duplicado.
- Correção do cálculo de força da partida ao vivo que podia produzir `NaN` por acessar propriedades do objeto errado.
- Migração de saves antigos para o modelo atual.

## v2 a v9

Versões anteriores preservadas em `archive/` para histórico e validação de migração.
