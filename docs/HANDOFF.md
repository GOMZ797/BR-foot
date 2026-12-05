# BR Foot — Passagem de bastão

Documento vivo. Atualizar ao fim de toda sessão que altere código, documentação, decisões ou plano.

## Última atualização
- Data: 2026-12-05
- Branch: `main`
- Main conferido: `f8d9e06c30633a3a9a67d53ba059524224e08228`
- Última entrega integrada: [PR #10](https://github.com/GOMZ797/BR-foot/pull/10)
- Release declarada no projeto: `v13.0.0`

## Objetivo do produto
BR Foot é uma carreira/gestão de futebol brasileiro. A simulação precisa ser crível e profunda; a operação precisa ser casual.

**Realismo no motor. Simplicidade na mão do jogador.**

O usuário é treinador/gestor, não operador de painel técnico. A referência é a arquitetura de carreira e as categorias de sistema do EA SPORTS FC 26, adaptadas a uma experiência original brasileira. Não copiar código, telas exatas, textos, assets, marcas ou identidade protegida.

## Decisões confirmadas que não podem regredir
- Navegação principal em cinco áreas: Início, Elenco, Competições, Mercado e Clube.
- Profundidade por páginas internas e detalhes progressivos; não despejar dezenas de controles na primeira tela.
- Presets nomeados antes de ajustes finos. Opções avançadas recolhidas por padrão.
- Toda ação visível deve funcionar, informar estado/resultado ou explicar por que está indisponível.
- Toda automação deve ter regra verificável, usar dados atuais, dar feedback e possuir teste.
- Preservar saves/migrações.
- Jogadores não se aposentam automaticamente e atributos técnicos não regridem por idade, salvo aprovação explícita para mudar essas regras.

## Estado integrado no main
| PR | Entrega | Estado/validação |
|---|---|---|
| [#7](https://github.com/GOMZ797/BR-foot/pull/7) | Navegação em cinco áreas e Central simplificada | Integrado; Quality Gate completo aprovado |
| [#9](https://github.com/GOMZ797/BR-foot/pull/9) | Desempate por pênaltis da Libertadores, placar persistido/visível e presets táticos simples | Integrado; Quality Gate pré e pós-merge aprovado |
| [#10](https://github.com/GOMZ797/BR-foot/pull/10) | Primeira camada visual BR Foot, navegação adaptável e painéis responsivos | Integrado em `f8d9e06`; Quality Gate da branch aprovado nos três jobs |

### Validação do PR #10
- Commit testado antes do merge: `99298ae5df16c30aa43b3730beff2064bacef199`.
- Funcional/simulação: sucesso.
- Stress repetido: sucesso.
- Chromium E2E: sucesso, 88 verificações aprovadas, zero falhas.
- Mobile 390 px: sem overflow horizontal.
- Desktop 1440 px: sem overflow; navegação lateral fixa; painel principal em duas colunas.
- O Quality Gate pós-merge do main (run `47524854206`) ainda estava com stress em andamento no último polling; funcional e E2E já tinham concluído com sucesso. Confirmar antes de marcar pós-merge 100%.

## Estrutura canônica de documentação
- `PROJECT_CONTEXT.md`: visão, decisões e estado oficial.
- `docs/HANDOFF.md`: última sessão, testes e próxima tarefa executável.
- `docs/ROADMAP.md`: fases, critérios e pendências.
- `docs/UX_REFERENCE.md`: referências oficiais, mapa de sistemas e regras de interface.
- `CHANGELOG.md`: histórico de mudanças.
- `README.md`: entrada do projeto e links para os documentos.

O GitHub é a fonte de verdade. Antes de começar qualquer sessão, conferir main, PRs abertos, commits recentes e Actions. Não usar resumos antigos como se fossem o estado atual.

## Estado funcional e lacunas conhecidas
- Sistemas existentes: Brasileirão A/B, Copa do Brasil, Libertadores simplificada, cinco macro-regionais, mercado, finanças, diretoria, notícias, jogos ao vivo e base anual.
- Elencos são gerados pelo simulador, não elencos reais/licenciados.
- Calendário ainda não reúne todos os torneios numa cronologia única.
- Formatos de Libertadores, Copa do Brasil e macro-regionais são simplificados.
- Base atual ainda é uma promessa anual, não uma academia contínua.
- Motor precisa de validação estatística por múltiplas temporadas, além de testes funcionais.
- Algumas telas e automações ainda precisam de auditoria individual.
- O código principal segue concentrado em `src/game.js`; modularizar gradualmente, sem reescrita total.

## Direção visual integrada
- Fundo grafite `#0B0D12`; superfícies `#151923` e `#1D2230`.
- Roxo profundo `#37003C` como impacto; verde-lima `#C7F36B` para ações principais; ciano `#55D6E8` para informação.
- Mobile: navegação inferior com cinco áreas.
- Desktop: navegação lateral fixa e conteúdo em colunas quando fizer sentido.
- Cartões com hierarquia, respiro e uma ação principal evidente.
- O PR #10 é a primeira camada visual, não o redesign final de cada tela. Ainda precisa de revisão visual e funcional tela por tela.

## Próxima tarefa exata
**Fase UX-2: auditoria de telas e automações, começando pela Central e Elenco.**

1. Inventariar todos os botões, abas, filtros e ações das telas Início e Elenco.
2. Identificar automações que parecem existir, mas não executam a ação completa ou não dão feedback.
3. Corrigir uma automação por vez, começando por escalação sugerida e alertas de desgaste/rotação.
4. Para cada alteração, validar estado atual, preview/confirm quando necessário, feedback, erro, save/load e regressão.
5. E2E em 390 px e 1440 px; screenshots para verificar hierarquia, contraste e densidade.
6. Atualizar este handoff e o roadmap com resultado real, não com intenção.

**Não iniciar calendário unificado junto dessa auditoria.** O calendário é a fase estrutural seguinte, depois de estabilizar os fluxos da interface e definir regras de datas/descanso/conflitos.

## Protocolo obrigatório para qualquer chat/agente
1. Ler `PROJECT_CONTEXT.md`, este arquivo, `docs/ROADMAP.md` e `docs/UX_REFERENCE.md`.
2. Conferir o estado real de main, branches, PRs e Actions.
3. Distinguir Confirmado / Em andamento / Proposta / Pendente.
4. Trabalhar em branch `feature/*` ou `fix/*`; nunca commitar direto em main.
5. Manter `src/game.js` exatamente sincronizado com o JavaScript incorporado em `index.html`.
6. Não remover saves, regras de carreira ou sistemas sem mapear impacto e migração.
7. Testar mudanças; não enfraquecer testes para deixar CI verde.
8. Atualizar os documentos canônicos no mesmo PR.
9. Encerrar com branch, PR, SHA, arquivos, resultados reais, riscos e próxima tarefa.

## Prompt para abrir qualquer novo chat
> Continue o BR Foot. Antes de trabalhar, leia `PROJECT_CONTEXT.md`, `docs/HANDOFF.md`, `docs/ROADMAP.md` e `docs/UX_REFERENCE.md` do repositório https://github.com/GOMZ797/BR-foot. Confira o estado atual do GitHub. Continue exatamente da próxima tarefa registrada, preserve decisões aprovadas, trabalhe em branch, execute os testes e atualize o handoff antes de encerrar. Não dependa do histórico de outros chats.
