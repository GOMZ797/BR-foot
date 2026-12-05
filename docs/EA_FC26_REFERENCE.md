# Referência de produto | EA SPORTS FC 26

Este documento registra sistemas e categorias de experiência usados como referência para o BR Foot. O objetivo é estudar lógica de produto, profundidade de carreira, automação e organização de menus, não copiar conteúdo proprietário.

## Fontes oficiais

- EA SPORTS, [Career Mode Deep Dive](https://www.ea.com/games/ea-sports-fc/fc-26/news/fc-26-career-mode-deep-dive), publicado em 1º de agosto de 2025.
- EA SPORTS, [Pitch Notes | Career Mode](https://www.ea.com/pt-br/games/ea-sports-fc/fc-26/news/fc-26-pitch-notes-career-mode).

## Categorias de mecânicas a estudar e adaptar

| Sistema | Lógica de produto a estudar | Adaptação BR Foot |
|---|---|---|
| Career Hub | Centralizar contexto, tarefas, agenda e entradas para diferentes áreas | Central com próximo jogo, até três pendências, notícias úteis e ações rápidas |
| Manager Live / desafios | Cenários por temporada, desafios de curto prazo e objetivos especiais | Desafios brasileiros opcionais e carreiras com regras específicas |
| Career setup | Configurar clube, liga, calendário e complexidade de sistemas | Início simples; opções avançadas de carreira recolhidas |
| Gestão de treinador | Identidade tática, perfil, objetivos e compatibilidade com clubes | Perfil do treinador, filosofia e impacto real nas escolhas da IA |
| Manager Market | Troca de treinadores, vagas, estabilidade, desempenho e compatibilidade | Mercado de treinadores com objetivos e encaixe de filosofia |
| Team management | Escalação, papéis, condição, moral e importância da partida | Sugestão automática de escalação, alertas e rotação com prévia |
| Tactical vision | Estilo de jogo com influência sobre comportamento e recrutamento | Presets nomeados no primeiro nível; ajustes finos opcionais |
| Player development | Planos, evolução, papéis e trajetória de carreira | Desenvolvimento com limites de potencial e sem regressão por idade |
| Youth academy | Observação, rede de olheiros, base e integração ao time principal | Evoluir da promessa anual para processo contínuo, ainda proposto |
| Scouting | Relatórios, incerteza de avaliação e procura direcionada | Observação por posição, perfil e orçamento; relatório com confiança |
| Transfers | Busca, propostas, negociação, contratos e empréstimos | Mercado com contexto financeiro, lacunas do elenco e IA menos acumuladora |
| Advanced simulation | Selecionar ligas e profundidade do mundo simulado | Ampliar universo de clubes/competições sem comprometer performance |
| Standings and stats | Tabelas, histórico e estatísticas competitivas | Estatísticas por temporada, campeonato, clube e jogador |
| Unexpected events | Eventos de clube e jogador com escolhas e consequências | Lesões, propostas, pressão da diretoria e eventos com efeitos rastreáveis |
| Authentic gameplay | Simulação com maior influência de tática, contexto e decisões | Realismo no motor, com comandos casuais e opções avançadas opcionais |
| Usability refinements | Reduzir passos, melhorar fluxos de negociação e gestão | Menus hierárquicos, cartões em blocos, feedback e automações testadas |

## Princípios que devem ser preservados

- Mostrar contexto antes da decisão.
- Reduzir a distância entre identificar um problema e resolvê-lo.
- Separar visão geral, ação e detalhe.
- Criar consequências que permaneçam na história da carreira.
- Fazer a IA respeitar necessidades, orçamento, importância de partidas e compatibilidade.
- Permitir que a temporada seja acompanhada de forma simples, mesmo quando o motor processa muitos fatores.

## O que não deve ser copiado

- Código, assets, artes, logotipos, nomes de menus, textos ou composição exata de telas.
- Marca gráfica, identidade de produto, mascote ou materiais exclusivos da EA.
- Uma quantidade excessiva de controles só para aparentar profundidade.

## Avaliação do estado atual

A referência é um mapa de produto, não prova de implementação. Para cada categoria:
- **Existe:** há função correspondente no código.
- **Parcial:** existe uma versão simplificada ou não cobre o fluxo completo.
- **Proposta:** ainda não foi implementada.
- **Pendente:** depende de decisão do responsável pelo produto.

O estado detalhado, os fluxos de navegação e os critérios visuais ficam em [UX_ARCHITECTURE.md](UX_ARCHITECTURE.md).
