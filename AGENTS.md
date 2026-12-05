# Instruções para agentes e chats | BR Foot

Antes de executar qualquer tarefa, leia:
1. `CONTINUITY.md`
2. `AGENTS.md`
3. `docs/PRODUCT_VISION.md`
4. `docs/ROADMAP.md`
5. `docs/UX_ARCHITECTURE.md`
6. `docs/EA_FC26_REFERENCE.md`
7. `README.md` e os testes relacionados ao código que será alterado.

## Fonte de verdade

- Código oficialmente integrado: branch `main`.
- Contexto, decisões e handoff: `CONTINUITY.md`.
- Direção do produto: `docs/PRODUCT_VISION.md`.
- Experiência e navegação: `docs/UX_ARCHITECTURE.md`.
- Fases e prioridades: `docs/ROADMAP.md`.
- Referência de sistemas: `docs/EA_FC26_REFERENCE.md`.
- O GitHub prevalece sobre resumos de conversas, que podem estar desatualizados.

## Regras de execução

- Conferir o head de `main`, branches, PRs ativos e Actions antes de começar.
- Nunca fazer commit direto em `main`; usar branch `feature/*` ou `fix/*`.
- Fazer mudanças pequenas, testáveis e sem misturar fases estruturais.
- Não apagar saves, histórico, migrações ou funcionalidades sem necessidade demonstrada.
- Manter `src/game.js` e o script embutido em `index.html` exatamente sincronizados.
- Atualizar testes para cada comportamento; nunca enfraquecer testes para deixar CI verde.
- Executar `npm test` com Node.js 22+ e teste Chromium E2E para mudanças relevantes de interface/navegação.
- Conferir o resultado real do GitHub Actions antes de reportar aprovação.
- Atualizar `CONTINUITY.md`, `CHANGELOG.md` e `docs/ROADMAP.md` no mesmo PR.
- Informar branch, PR, commit, arquivos, testes, resultados, riscos e próxima ação.

## Direção de produto confirmada

- Realismo no motor; simplicidade na interface.
- Interface limpa, visualmente forte, organizada em blocos e com menus hierárquicos.
- Poucas ações principais por contexto; páginas internas para profundidade.
- Opções avançadas recolhidas por padrão.
- Toda automação precisa funcionar, dar feedback e ter teste.
- Todo controle visível precisa ter ação real ou explicar por que está indisponível.
- Priorizar celular e validar também desktop.
- Estudar categorias de mecânicas do EA SPORTS FC 26, sem copiar código, assets, textos, marcas ou telas proprietárias.
- A direção visual pode se inspirar no contraste roxo/verde do futebol moderno, mas a identidade BR Foot precisa ser original.

## Regras de carreira que exigem aprovação explícita para mudar

- Jogadores não se aposentam automaticamente.
- Atributos técnicos não sofrem regressão por idade.
- O jogo é uma carreira/gestão brasileira, com simulação realista e controle casual.

## Propriedade intelectual

Usar EA SPORTS FC 26 como referência funcional e de arquitetura de experiência. Não copiar telas, layouts exatos, textos, logos, artes, sons, arquivos ou código proprietário. Projetar uma implementação original.

## Classificação de decisões

- **Confirmado:** aprovado pelo responsável ou já implementado.
- **Em andamento:** está em branch/PR, ainda não integrado.
- **Proposta:** recomendação futura, não implementar como fato aprovado.
- **Pendente:** depende de decisão do responsável.
