# BR Foot — Passagem de bastão

Documento vivo. Atualizar no fim de toda sessão com mudança de código, documentação ou plano.

## Estado atual confirmado
- Data: 2026-12-05
- Repositório: https://github.com/GOMZ797/BR-foot
- Main estável: 8d58c668a7a6211d3a91bc9437ec0019905f183d
- Release declarada: v13.0.0
- PR ativo de trabalho: https://github.com/GOMZ797/BR-foot/pull/12
- Branch: feature/lineup-suggestion-and-fatigue-alerts
- Head atual: 2a974409a0197a95382e71a4f99ff95ad2b70291
- PR #13 foi fechado como duplicata temporária. Usar somente o PR #12.

## Objetivo do produto
BR Foot é um jogo de carreira/gestão de futebol brasileiro. O motor deve ser crível e profundo; a interface deve ser casual, bonita, baseada em blocos e com menus hierárquicos.

Realismo no motor. Simplicidade na mão do jogador.

EA SPORTS FC 26 é referência de categorias de sistemas e arquitetura de experiência, não fonte de código ou ativos. Não copiar telas exatas, textos, logos, artes, identidade ou código proprietário.

## Decisões que não podem regredir
- Cinco áreas principais: Início, Elenco, Competições, Mercado e Clube.
- Mobile com navegação inferior; desktop com barra lateral.
- Detalhes progressivos: opções avançadas recolhidas por padrão.
- Ações visíveis devem executar algo real e dar feedback.
- Toda automação precisa de regra identificável, estado válido, tratamento de erro e testes.
- Não apagar saves nem histórico.
- Jogadores não se aposentam automaticamente e atributos técnicos não regridem por idade, salvo aprovação explícita.

## Entregas integradas no main
| PR | Entrega | Status |
|---|---|---|
| #7 | Navegação em cinco áreas e Central simplificada | Integrado; Quality Gate aprovado |
| #9 | Desempate por pênaltis na Libertadores, placar visível, presets táticos | Integrado; Quality Gate pré e pós-merge aprovado |
| #10 | Primeira camada visual BR Foot e painéis responsivos | Integrado; 88 checks E2E sem falhas e Quality Gate aprovado |
| #11 | Continuidade e handoff central | Integrado; Quality Gate aprovado |

## PR #12 — em validação

### Implementação
- Sugestão de onze jogadores na tela Elenco.
- Mostra posição, overall e desgaste do jogador.
- Mostra quantos lesionados e quantos com desgaste alto.
- Permite aplicar e salvar o XI para partidas seguintes.
- pickLineup prioriza o XI salvo quando a formação corresponde.
- Se titular salvo estiver lesionado ou a formação divergir, o motor usa substituto apto e a tela informa a necessidade de atualizar.
- Permite limpar o XI e voltar à seleção automática.
- O campo startingXI é opcional e serializável; não exige migração destrutiva.
- O sistema atual ainda não modela suspensão acumulada. O desgaste alto é um alerta, não um bloqueio de escalação.

### Testes funcionais e E2E adicionados
- XI de 11 jogadores distintos e aptos.
- Exclusão de lesionados.
- Persistência do XI.
- Fallback quando um jogador salvo se lesiona.
- Troca de formação.
- Confirmação de que o início da partida usa a escalação salva/segura.
- E2E testa aplicar, lesionar titular, ver substituto, salvar substituição e voltar à seleção automática.
- Elenco com menos de 11 disponíveis: aplicar deve falhar sem sobrescrever a escalação anterior.

### Stress medido diretamente sobre o código real
Decisões de escalação: 2.000.000 no total.

| Semente | Decisões | Salvas | Automáticas | IDs obsoletos | Duplicadas | Titular lesionado salvo | Lista curta | Formação divergente | Tempo |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0xB12F007 | 1.000.000 | 500.000 | 500.000 | 2.581 | 2.556 | 2.586 | 2.718 | 2.640 | 48,280 s |
| 0xA17E2026 | 1.000.000 | 500.000 | 500.000 | 2.648 | 2.565 | 2.655 | 2.627 | 2.574 | 47,599 s |

Ambas as sementes passaram sem escalações duplicadas, jogadores lesionados, IDs inexistentes, falha de save ou quebra de fallback. As duas cobriram 60 clubes e cinco formações. O cenário com menos de onze jogadores aptos falhou com segurança e preservou o XI anterior.

Stress estatístico do motor: 200.000 partidas completas.

| Semente | Partidas | Gols/jogo | Finalizações/jogo | Posse mandante | Vitória mandante | Empate | Vitória visitante | Cartões amarelos/jogo |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 0xCAFE2026 | 100.000 | 2,621 | 14,447 | 55,52% | 46,9% | 23,6% | 29,5% | 1,028 |
| 0xD1CE2026 | 100.000 | 2,647 | 14,533 | 55,52% | 46,8% | 23,5% | 29,7% | 1,025 |

As duas rodadas passaram por verificações de placar, posse, finalizações, finalizações no alvo, cartões, identidade dos clubes e faixas estatísticas amplas. Não houve valores inválidos. Foram usadas 40 equipes ativas A/B e cinco formações.

Esses testes foram executados em ambiente JavaScript isolado diretamente sobre o código atual do repositório. O runner do GitHub Actions é CPU; não alegar execução em GPU.

### Estado do Quality Gate
- Run #64, commit 39da6f3: os três jobs passaram antes da inclusão do stress novo (funcional, Chromium E2E e stress existente).
- Head atual 2a974409: não há uma execução nova de Actions associada ao commit. As baterias novas foram executadas diretamente nesta sessão, mas isso não substitui o Quality Gate oficial do head final.
- Não fazer merge do PR #12 até existir um run oficial no head atual com os três jobs verdes e logs mostrando as duas sementes de lineup e as duas sementes de partidas.
- Se o GitHub Actions continuar sem disparar, é necessário gerar um novo evento de push/PR a partir de uma sessão GitHub com permissão para disparar Actions. Não usar resultado do commit antigo como substituto.

## Arquitetura e documentação canônica
- PROJECT_CONTEXT.md: visão, regras e estado de alto nível.
- docs/HANDOFF.md: última sessão, evidências, pendências e próxima tarefa.
- docs/ROADMAP.md: fases e prioridade.
- docs/UX_REFERENCE.md: adaptação funcional e visual do FC 26.
- CHANGELOG.md: histórico.
- README.md: instrução de entrada e testes.

O GitHub é a fonte de verdade. Conferir main, PRs, branches e Actions antes de qualquer alteração.

## Próxima tarefa exata
1. Disparar o Quality Gate oficial para o head 2a974409 do PR #12.
2. Conferir que os três jobs passaram e que o log de stress executou 2 milhões de decisões de escalação e 200 mil partidas completas com as quatro sementes.
3. Só então integrar PR #12.
4. Depois do merge, auditar outras automações do Elenco e a Central, com ações e feedback reais.
5. Não iniciar o calendário unificado até estabilizar os fluxos de Elenco/Central.

## Prompt para qualquer novo chat
Continue o BR Foot. Leia PROJECT_CONTEXT.md, docs/HANDOFF.md, docs/ROADMAP.md e docs/UX_REFERENCE.md do repositório https://github.com/GOMZ797/BR-foot. Confira o main, o PR #12 e os Actions atuais. Não use o run antigo como aprovação do head novo. Continue da próxima tarefa exata, mantenha src/game.js sincronizado com o script de index.html, rode testes e atualize a continuidade antes de encerrar.
