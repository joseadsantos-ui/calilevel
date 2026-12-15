# Histórico de versões

## 5.0 — refeito a partir do que aprendemos publicando
- Pacote com os arquivos soltos na raiz do zip (sem pasta dentro de pasta), o que evitava o 404 no GitHub Pages.
- Mensagem de diagnóstico na página: se "Carregando o CALILEVEL…" não sumir, faltam as pastas `css` e `js`. Aviso também para quem desativou o JavaScript.
- Service worker mais robusto: um arquivo ausente no servidor não impede o cache dos demais.
- Versão de arquivo único (`calilevel-unico.html`) como plano B de publicação, gerada por `tools/gerar-unico.js`.
- README refeito, sem imagens, com passo a passo de publicação e tabela dos erros que realmente aconteceram (origin existente, push rejeitado, 404, página em branco, tradução do Chrome).
- Testes: 81 verificações, incluindo diagnóstico, robustez do cache e versão de arquivo único.
- Cache do modo sem internet atualizado para `calilevel-v5`. O comportamento do aplicativo não mudou.

## 4.0 — projeto reorganizado
- Estilo separado do HTML: todo o visual está em `css/estilo.css`, formatado e comentado por seção.
- JavaScript separado em `js/dados.js` (dados) e `js/app.js` (lógica).
- Nenhum `style=` no HTML nem no JavaScript: os estilos soltos viraram classes utilitárias.
- Barras de XP e de atributos agora usam o elemento `<progress>`, mais acessível.
- Aviso e treino guiado usam o atributo `hidden` em vez de mexer em `style.display`.
- Testes automáticos incluídos na pasta `tests/` (`npm test`), com 76 verificações, inclusive da estrutura dos arquivos.
- Documentação refeita. Cache do modo sem internet atualizado para `calilevel-v4`, com os novos arquivos.
- O comportamento do aplicativo não mudou.

## 3.0 — lista de melhorias
- Dificuldade em 4 níveis e nota de 1 a 5 estrelas por personagem.
- Treino por região do corpo (6 regiões, 9 exercícios novos).
- Amigos e ranking por nível, sem servidor, com cartões validados.
- Aba Ferramentas: temporizador, intervalos (Tabata) e contador de repetições.

## 2.0 — melhoria geral
- Treino guiado com séries, descanso e cronômetro; instruções e versão mais fácil para cada exercício.
- 8 novos personagens (total 16) com busca; calendário de 28 dias; 8 conquistas e títulos por rank.
- Backup e restauração do progresso por código; som e vibração opcionais.

## 1.0 — aplicativo instalável (PWA)
- Manifesto, ícones, service worker e botão de instalar.

## 0.1 — primeira versão
- Missão diária, XP, rank, penalidade leve, descanso, 8 personagens e criador de personagem.
