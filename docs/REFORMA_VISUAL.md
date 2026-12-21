# Reforma de interface e carreiras

## Diagnóstico

O layout anterior usava cinco entradas principais, mas as páginas internas repetiam cartões, títulos e botões de largura total. A configuração inicial era renderizada somente quando não existia uma carreira em memória. O fluxo de reinício dependia de apagar o save atual.

## Redesign

| Área | Organização nova |
|---|---|
| Entrada | Identidade própria, continuar, nova carreira, vagas, exportação, exclusão e importação |
| Central | Próximo compromisso em destaque, decisões, atalhos, situação na liga, forma recente e agenda expansível |
| Elenco | Campo e XI sugerido, condição física, navegação dedicada para lista de jogadores filtrável, táticas e base |
| Competições | Campanha na liga e acesso a tabela/calendário, com copas independentes |
| Mercado | Caixa, margem, janela e abas de alvos, propostas, livres e contratos; histórico expansível |
| Clube | Visão financeira e esportiva, entradas diretas para finanças, diretoria, notícias, backup e carreiras |
| Subpáginas | Navegação contextual, títulos legíveis, tabelas e controles de toque consistentes |

Referências de organização: [EA Career Mode Deep Dive](https://www.ea.com/games/ea-sports-fc/fc-26/news/pitch-notes-fc26-career-mode-deep-dive) e [NN/g Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/). A composição é original e não utiliza assets da EA ou imagens externas. A identidade usa paleta de carvão, verde de campo, acento cítrico e superfícies sem efeitos de vidro. 

## Saves e riscos

A chave bm26_v1 continua como vaga 1. Duas outras chaves guardam carreiras independentes. O ponteiro bm26_active_career determina a carreira retomada. Cada arquivo exportado mantém o esquema v15, independente do slot. A criação/importação só confirma após gravação bem-sucedida. A quota do navegador pode limitar o número de vagas utilizáveis; nesse caso o jogo preserva as anteriores e orienta exportação e liberação de espaço. A exclusão é por vaga com confirmação. A sessão ao vivo impede trocar de carreira. 

## Testes

- tests/career-slots.js verifica criação com outro clube, dados originais preservados, alternância, cancelamento, recarga, falta de espaço e exclusão confirmada.
- tests/webkit-xr.js amplia as capturas das áreas principais e testa uma segunda carreira por toque e recarga.
- Revisão do navegador físico e publicação desta reforma ainda pendentes.

A reforma altera UI e ciclo de persistência, sem recalibrar regras de jogo.
