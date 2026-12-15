# CALILEVEL — treino calistênico em níveis

**[Abrir o aplicativo CALILEVEL](https://joseadsantos-ui.github.io/calilevel/)**

Aplicativo de calistenia com missão diária, XP, rank (E a S) e treinos inspirados em 16 personagens de anime, mais um criador para qualquer personagem. Funciona no celular e no computador, instala como aplicativo (PWA) e abre sem internet depois da primeira visita.

Projeto de fã, sem vínculo com os criadores das obras. Os treinos são inspirados nos personagens e não são oficiais.

## Publicar no GitHub Pages (passo a passo)

O ponto mais importante: o `index.html` precisa ficar **na raiz** do repositório, ao lado das pastas `css`, `js` e `icons`. Se ele ficar dentro de outra pasta, o Pages mostra 404 ou uma página em branco.

**Jeito A: pelo navegador (sem Git, o mais seguro)**
1. Descompacte o `calilevel.zip` numa pasta nova. Os arquivos já saem soltos, sem pasta dentro de pasta.
2. No GitHub, clique em **+ → New repository**, dê um nome (ex.: `calilevel-app`), deixe **Public** e **não marque** README, `.gitignore` nem licença. Clique em **Create repository**.
3. Na página do repositório vazio, clique em **uploading an existing file**.
4. Abra a pasta descompactada, selecione **tudo o que está dentro dela** (`index.html`, `css`, `js`, `icons`, `sw.js`, `manifest.webmanifest`, `README.md` e os outros) e arraste para a página. Não arraste a pasta em si.
5. Antes de salvar, confira que as pastas `css`, `js` e `icons` aparecem na lista. Clique em **Commit changes**.
6. Vá em **Settings → Pages**, escolha **Deploy from a branch**, `main` e `/ (root)`, e clique em **Save**.
7. Espere 1 a 2 minutos e abra `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

**Jeito B: pelo Git (PowerShell)**
Faça numa pasta nova, nunca numa pasta que já seja um repositório. Descompacte o zip e entre na pasta que tem o `index.html`:

    git status                 # deve dizer: fatal: not a git repository
    git init
    git add .
    git commit -m "CALILEVEL"
    git branch -M main
    git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
    git push -u origin main

Se o `git status` mostrar outra coisa, você está numa pasta que já é um repositório: saia dela.

**Plano B: arquivo único**
Se tudo der errado, o arquivo `calilevel-unico.html` funciona sozinho. Crie um repositório vazio, envie só esse arquivo **renomeado para `index.html`** e ligue o Pages como acima. Limite: não instala como app e não abre sem internet. Para gerar de novo: `node tools/gerar-unico.js`.

## Como saber se deu certo
- Na página principal do repositório, `index.html`, `css`, `js` e `icons` aparecem logo na raiz.
- O endereço do Pages abre o app, com a missão diária.
- Se aparecer "Carregando o CALILEVEL…" e a mensagem não sumir, as pastas `css` e `js` não foram enviadas.

## Se algo der errado

| O que você viu | Causa | O que fazer |
|---|---|---|
| `error: remote origin already exists` | a pasta já tinha um endereço de repositório | `git remote set-url origin <endereço-novo>` ou `git remote remove origin` e depois `git remote add origin <endereço-novo>` |
| `rejected ... fetch first` ou `remote contains work that you do not have` | o repositório do GitHub não está vazio (ex.: README criado pelo GitHub) ou a pasta é de outro projeto | use um repositório novo e vazio. Nunca use `git push --force` num repositório com trabalho seu |
| 404, ou página em branco só com o nome do repositório | não há `index.html` na raiz | confira a lista de arquivos do repositório e envie o conteúdo da pasta, não a pasta |
| "Carregando o CALILEVEL…" que não some | faltam `css/` e `js/` no repositório | envie as pastas que faltam |
| README com imagem quebrada | o arquivo da imagem não foi enviado | este README não usa imagens |
| nome do repositório traduzido (ex.: "nível de Califórnia") | tradução automática do Chrome | clique no ícone de tradução e escolha "Mostrar original" |
| `Author identity unknown` no commit | o Git não sabe quem você é | `git config --global user.name "Seu Nome"` e `git config --global user.email "seu@email.com"` |
| app continua antigo depois de atualizar | cache do navegador e do modo sem internet | aumente o número em `sw.js` (`calilevel-v5` para `v6`) e recarregue com Ctrl + F5 |

## Instalar como aplicativo
- **Android (Chrome):** menu ⋮ → Instalar app, ou o botão "Instalar app" na aba Status.
- **iPhone (Safari):** Compartilhar → Adicionar à Tela de Início.
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço.

## O que o aplicativo faz
- **Missão diária:** exercícios do treino escolhido. Marque cada um ao terminar; com todos marcados, conclua a missão (+100 XP).
- **Treino guiado (botão ▶):** divide o exercício em séries, mostra as repetições, cronometra o descanso de 45 s e faz a contagem regressiva nos exercícios por tempo. Cada exercício tem instrução e versão mais fácil.
- **Nível e rank:** a carga sobe devagar com o nível (nível 1 ≈ 17% da carga máxima; nível 50, rank S, = 100%).
- **Dificuldade:** Iniciante (60%), Normal (100%), Difícil (125%) e Extremo (150%). Cada personagem mostra uma nota de 1 a 5 estrelas.
- **Sequência, penalidade leve e descanso:** quebrar a sequência gera uma penalidade opcional. Há um dia de descanso por semana que mantém a sequência.
- **Treinos:** 16 personagens, busca por nome ou anime, criador de personagem por foco e treino por região do corpo (peito e tríceps, costas e ombros, pernas e glúteos, abdômen e core, braços e ombros, corpo inteiro).
- **Amigos e ranking:** troque "cartões de caçador" com amigos e veja o ranking por nível (sem servidor; veja os limites).
- **Ferramentas:** temporizador, intervalos (Tabata) e contador de repetições.
- **Status:** nível, XP, atributos, calendário de 28 dias e 8 conquistas.
- **Ajustes:** som e vibração, backup por código, apagar progresso.

## Estrutura do projeto

    index.html              página (só estrutura; sem CSS nem JavaScript embutidos)
    css/estilo.css          todo o visual, com cores em variáveis (tema claro e escuro)
    js/dados.js             dados: personagens, regiões do corpo, dicas, conquistas, ranks
    js/app.js               lógica: estado, missão, treino guiado, amigos, ferramentas
    manifest.webmanifest    nome, cores e ícones do aplicativo instalável
    sw.js                   cache para funcionar sem internet
    icons/                  ícones 192, 512, adaptável (maskable) e do iPhone
    tools/gerar-unico.js    gera a versão de arquivo único
    tests/app.test.js       testes automáticos (81 verificações)
    package.json            comandos: npm test e npm run unico
    README.md, CHANGELOG.md documentação

Regra do projeto: nada de estilo dentro do HTML ou do JavaScript. Cores e tamanhos ficam em `css/estilo.css`, e o JavaScript só troca classes.

## Como editar
- **Cores e visual:** `css/estilo.css`. As cores ficam nas variáveis do bloco `:root`.
- **Personagens e exercícios:** `js/dados.js`, lista `CH`. Cada exercício é `[nome, unidade, quantidade no rank máximo, atributo]`, com unidade `rep`, `s` ou `min`.
- **Instruções:** objeto `DICA`, em `js/dados.js`. Todo exercício usado precisa ter uma entrada (o teste confere isso).
- **Conquistas:** lista `CQ`. **Dificuldade:** `DIF` em `dados.js` e `fator()` em `app.js`.
- Depois de mudar qualquer arquivo, aumente o número em `sw.js`. Se criar um arquivo novo, inclua-o na lista `ARQUIVOS` do `sw.js`.

## Testes
Precisa do Node.js 20 ou mais novo.

    npm install
    npm test

Os testes conferem a lógica (missão, XP, treino guiado, dificuldade, regiões, amigos, ferramentas, backup), a segurança dos dados importados (cartões e backups inválidos ou forjados, nomes com HTML), a estrutura dos arquivos (sem estilos soltos, todos os arquivos referenciados existem) e a versão de arquivo único.

## Limites conhecidos
- **Sem câmera nem validação:** o app confia na sua palavra. O ganho real só vem de treinar de verdade.
- **Amigos e ranking não são online.** O ranking usa os cartões que você colou, do dia em que foram gerados, e não se atualiza sozinho. Quem gera um cartão pode alterar os números, então o ranking só vale entre amigos de confiança. Um ranking ao vivo e à prova de fraude exige servidor e contas.
- **O progresso fica só no aparelho.** Use o backup por código antes de trocar de celular ou limpar os dados do navegador. Não há sincronização nem notificações de lembrete.
- **Não está na Play Store nem na App Store.** Para a Play Store é preciso empacotar o PWA (por exemplo, com o PWABuilder) e ter conta de desenvolvedor Google, que tem taxa de cadastro.
- **O que não foi verificado:** os testes são automáticos, sem navegador. A aparência das telas, a instalação num celular e o modo sem internet precisam ser conferidos por você depois de publicar.

## Aviso de saúde
Os treinos são sugestões gerais e não substituem um profissional. Comece pela dificuldade "Iniciante" se você é iniciante, use a versão mais fácil dos exercícios e pare se sentir dor, tontura ou mal-estar.
