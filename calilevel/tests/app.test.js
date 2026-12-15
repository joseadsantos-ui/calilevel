// Testes do CALILEVEL. Rode com: npm install && npm test
const {JSDOM}=require("jsdom"),fs=require("fs"),path=require("path");
const raiz=path.join(__dirname,"..");
const ler=p=>fs.readFileSync(path.join(raiz,p),"utf8");
// monta uma página única com o CSS e os JS embutidos, para o jsdom executar
const html=ler("index.html")
  .replace('<link rel="stylesheet" href="css/estilo.css">',()=>"<style>"+ler("css/estilo.css")+"</style>")
  .replace('<script src="js/dados.js"></script>',()=>"<script>"+ler("js/dados.js")+"</script>")
  .replace('<script src="js/app.js"></script>',()=>"<script>"+ler("js/app.js")+"</script>");
const erros=[];
const d=new JSDOM(html,{runScripts:"dangerously",url:"https://x.test/",pretendToBeVisual:true,
  beforeParse(w){w.addEventListener("error",e=>erros.push(e.message))}});
const w=d.window,$=s=>w.document.querySelector(s),ok=(c,m)=>{if(!c){console.log("FALHOU:",m);process.exitCode=1}else console.log("ok:",m)};
ok($("#app").innerHTML.includes("Missão Diária"),"quest renderiza");
ok(w.document.querySelectorAll(".chk").length===4,"4 exercícios do Jin-Woo");
ok(/15×/.test($("#app").innerHTML),"nível 1 escala flexões para 15");
ok($(".b[onclick='concluir()']").disabled,"concluir bloqueado antes de marcar tudo");
for(let i=0;i<4;i++)w.marca(i);
ok(!$(".b[onclick='concluir()']").disabled,"concluir liberado após marcar tudo");
w.concluir();
ok(w.eval("S").xp===100&&w.eval("S").streak===1&&w.eval("S").total===1,"XP, sequência e total após concluir");
ok(w.eval("S").stats.FOR===15&&w.eval("S").stats.CORE===15,"atributos somam repetições");
w.concluir();ok(w.eval("S").xp===100,"não conclui duas vezes no mesmo dia");
w.eval("S").xp=0;w.eval("S").level=1;w.ganhaXp(300);ok(w.eval("S").level===2&&w.eval("S").xp===25,"sobe de nível ao atingir o XP e guarda o excedente".replace("... ",""));
w.escolher("rocklee");ok($("#app").innerHTML.includes("Rock Lee"),"troca de personagem");
w.location.hash="#personagens";w.R();
$("#cn").value="Killua <img src=x onerror=alert(1)>";$("#cf").value="agilidade";w.criar();
ok(!$("#app").innerHTML.includes("<img src=x"),"nome customizado é escapado (sem XSS)");
ok(w.eval("S").plan.id==="custom"&&$("#app").innerHTML.includes("Burpees"),"treino customizado por foco");
w.eval("S").last="2000-01-01";w.eval("S").streak=5;w.eval("S").concl="";w.virada();ok(w.eval("S").streak===0&&w.eval("S").pend,"falta quebra sequência e gera penalidade leve");
w.R();ok($("#app").innerHTML.includes("penalidade"),"penalidade aparece");
w.penal(1);ok(!w.eval("S").pend,"penalidade cumprida");
w.eval("S").level=50;ok(w.eval("rank(50)")==="S"&&w.eval("fator()")===1,"rank S e carga máxima no nível 50");
w.location.hash="#perfil";w.R();ok($("#app").innerHTML.includes("Status do caçador"),"perfil renderiza");
w.apagar();w.apagar();ok(w.eval("S").level===1&&w.eval("S").total===0,"apagar exige confirmação e zera");
ok(erros.length===0,"sem erros de JS: "+erros.join("|"));
w.location.hash="#perfil";w.R();
ok(!$("#app").innerHTML.includes("Instalar app</button>"),"sem botão de instalar antes do evento");
const ev=new w.Event("beforeinstallprompt");ev.prompt=()=>{w.__p=1};w.dispatchEvent(ev);
ok($("#app").innerHTML.includes("Instalar app</button>"),"botão de instalar aparece com beforeinstallprompt");
w.instalar();ok(w.__p===1&&!$("#app").innerHTML.includes("Instalar app</button>"),"instalar dispara o prompt e some o botão");

// ---- novos recursos ----
const St=()=>w.eval("S"),Fo=()=>w.eval("F");
ok(w.eval("CH.length")===16,"16 personagens");
w.eval('S=novo();S.level=1;virada()');w.location.hash="#quest";w.R();
ok(w.document.querySelectorAll("button[onclick^='foco']").length===4,"botão ▶ em cada exercício");
w.foco(0);ok(Fo().sets===3&&Fo().v===15,"flexões 15 viram 3 séries");
ok([0,1,2].map(k=>{Fo().set=k;return w.eval("rs()")}).reduce((a,b)=>a+b)===15,"reps por série somam a meta");
Fo().set=0;w.serie();ok(Fo().fase==="desc"&&Fo().set===1,"série concluída leva ao descanso");
w.pular();ok(Fo().fase==="trab","pular descanso volta ao trabalho");
w.serie();w.pular();w.serie();ok(Fo()===null&&St().done[0]===true,"última série conclui o exercício");
w.foco(3);ok(Fo().tm&&Fo().t===600,"corrida vira cronômetro de 10 min");
w.alt();w.eval("F.t=2");w.tick();w.tick();ok(Fo()===null&&St().done[3]===true,"cronômetro chega a zero e conclui");
w.foco(1);w.eval("F.set=F.sets-1");w.serie();w.foco(2);w.eval("F.set=F.sets-1");w.serie();
w.concluir();ok(St().hist[w.eval("ymd()")]&&Object.keys(St().chars).length===1,"histórico e personagem registrados");
w.location.hash="#perfil";w.R();ok($("#app").innerHTML.includes("✓</span>")||$("#app").innerHTML.includes("✓ <b>Despertar"),"conquista Despertar liberada");
ok($("#app").querySelectorAll(".cal i.on").length===1,"calendário marca o dia concluído");
w.eval("S.level=7;S.xp=40");w.exp();const cod=$("#bk").value;ok(cod.length>20,"código de backup gerado");
w.eval("S=novo()");w.R();$("#bk").value=cod;w.imp();ok(St().level===7&&St().xp===40,"backup restaura o progresso");
$("#bk").value="abc!";w.imp();ok(St().level===7,"código inválido não altera nada");
$("#bk").value=w.btoa(JSON.stringify({v:1,level:"99",xp:1,streak:1,best:1,total:1}));w.imp();ok(St().level===7,"backup com tipos errados é recusado");
w.som();ok(St().som===false,"alterna som");
w.location.hash="#personagens";w.R();w.busca("naruto");
ok($("#app").innerHTML.includes("Rock Lee")&&!$("#app").innerHTML.includes("Baki Hanma"),"busca filtra por anime");
ok(w.eval("Object.keys(DICA).length")>=15&&w.eval("CH.every(c=>c.ex.every(e=>DICA[e[0]]))"),"todo exercício tem instrução e versão mais fácil");
ok(erros.length===0,"sem erros de JS (novos recursos): "+erros.join("|"));

// ---- v3: dificuldade, regiões, amigos, ferramentas ----
w.eval('S=novo();S.level=10;virada()');w.location.hash="#quest";w.R();
ok(w.document.querySelectorAll("nav button").length===5,"5 abas de navegação");
const base=w.eval("qtd(planoAtual().ex[0])");
w.inten(1.5);const dura=w.eval("qtd(planoAtual().ex[0])");w.inten(.6);const facil=w.eval("qtd(planoAtual().ex[0])");
ok(facil<base&&base<dura,"dificuldade muda a carga (iniciante < normal < extremo): "+facil+"<"+base+"<"+dura);
ok($("#app").innerHTML.includes("Dificuldade: Iniciante"),"quest mostra a dificuldade atual");
w.inten(1.5);ok($("#app").innerHTML.includes("Extremo é só para quem"),"aviso ao escolher Extremo");w.inten(1);
ok(w.eval("CH.every(c=>{const d=dif(c);return d>=1&&d<=5})")&&w.eval("dif(CH.find(c=>c.id==='asta'))")>w.eval("dif(CH.find(c=>c.id==='rocklee'))"),"estrelas de dificuldade de 1 a 5 e coerentes");
w.location.hash="#personagens";w.R();ok($("#app").innerHTML.includes("★")&&$("#app").innerHTML.includes("Treino por região do corpo"),"cards mostram estrelas e há seletor de região");
w.regiao("pernas");ok(w.eval("planoAtual().nome")==="Pernas e glúteos"&&w.eval("planoAtual().ex.length")===4,"região do corpo vira o plano ativo");
ok(w.eval("Object.values(REG).every(r=>r.ex.every(e=>DICA[e[0]]))")&&w.eval("Object.values(FOCO).every(r=>r.ex.every(e=>DICA[e[0]]))"),"toda região e foco têm instruções dos exercícios");
for(let i=0;i<4;i++)w.marca(i);w.concluir();ok(Object.keys(St().chars).length===0,"treino por região não conta como personagem");
// amigos
w.eval('S=novo();S.nome="Zé";S.level=3;S.total=5;virada()');w.location.hash="#amigos";w.R();
w.cartao();const cart=$("#mc").value;ok(cart.startsWith("CL1:"),"cartão de caçador gerado");
const mk=o=>"CL1:"+w.btoa(unescape(encodeURIComponent(JSON.stringify(o))));
$("#ac").value=mk({n:"Ana",l:9,s:4,t:20,d:Date.now()});w.addAmigo();
$("#ac").value=mk({n:"Beto",l:1,s:0,t:0,d:Date.now()});w.addAmigo();
ok(St().amigos.length===2,"2 amigos adicionados");
const txt=$("#app").textContent;ok(txt.indexOf("Ana")<txt.indexOf("Zé")&&txt.indexOf("Zé")<txt.indexOf("Beto"),"ranking ordenado por nível");
$("#ac").value=mk({n:"Ana",l:12,s:4,t:25,d:Date.now()});w.addAmigo();ok(St().amigos.length===2&&St().amigos[0].l===12,"mesmo nome atualiza em vez de duplicar");
for(const ruim of ["lixo","CL1:%%%",mk({n:"X",l:999,s:0,t:0,d:1}),mk({n:"",l:1,s:0,t:0,d:1}),mk({n:"X",l:"5",s:0,t:0,d:1}),mk({n:"X",l:1,s:-1,t:0,d:1})]){$("#ac").value=ruim;w.addAmigo()}
ok(St().amigos.length===2,"cartões inválidos ou forjados fora dos limites são recusados");
$("#ac").value=mk({n:"<img src=x onerror=alert(1)>",l:2,s:0,t:0,d:1});w.addAmigo();
ok(!$("#app").innerHTML.includes("<img src=x"),"nome de amigo é escapado (sem XSS)");
w.remAmigo(0);ok(St().amigos.length===2,"remover amigo funciona");
// ferramentas
w.location.hash="#ferramentas";w.R();
$("#tm").value="0";$("#ts").value="3";w.tmGo();ok(w.eval("TL.tmp.t")===3&&w.eval("TL.tmp.run"),"temporizador inicia em 3 s");
w.tick();w.tick();w.tick();ok(w.eval("TL.tmp.t")===0&&!w.eval("TL.tmp.run")&&$("#tmv").textContent==="0:00","temporizador chega a zero e para");
$("#itr").value="5";$("#ide").value="5";$("#inn").value="2";w.itGo();ok(w.eval("TL.it.t")===5&&w.eval("TL.it.n")===2,"tabata configurado");
for(let i=0;i<5;i++)w.tick();ok(w.eval("TL.it.fase")==="desc","tabata passa para descanso");
for(let i=0;i<5;i++)w.tick();ok(w.eval("TL.it.fase")==="trab"&&w.eval("TL.it.r")===2,"tabata passa para a rodada 2");
for(let i=0;i<10;i++)w.tick();ok(!w.eval("TL.it.run")&&$("#iti").textContent==="Concluído!","tabata termina após as rodadas");
w.cnt(1);w.cnt(1);ok($("#cnt2").textContent==="2","contador soma");w.cnt(0);ok($("#cnt2").textContent==="0","contador zera");
ok(erros.length===0,"sem erros de JS (v3): "+erros.join("|"));

// ---- estrutura dos arquivos ----
const existe=p=>fs.existsSync(path.join(raiz,p));
ok(!/style=/.test(ler("index.html"))&&!/style=/.test(ler("js/app.js"))&&!/style=/.test(ler("js/dados.js")),"sem estilos soltos no HTML nem no JS");
const refs=[...ler("index.html").matchAll(/(?:href|src)="([^"#]+)"/g)].map(m=>m[1]).filter(r=>!/^https?:/.test(r));
ok(refs.length>=6&&refs.every(existe),"arquivos referenciados no index.html existem: "+refs.join(", "));
const pre=ler("sw.js").match(/ARQUIVOS = \[([^\]]*)\]/)[1].match(/"([^"]+)"/g).map(x=>x.slice(1,-1)).filter(x=>x!=="./");
ok(pre.every(existe)&&pre.includes("css/estilo.css")&&pre.includes("js/app.js"),"todos os arquivos do cache offline existem");
ok(JSON.parse(ler("manifest.webmanifest")).icons.every(i=>existe(i.src)),"ícones do manifesto existem");
// ---- atributo hidden (toast e treino guiado) ----
w.T("teste");ok($("#toast").hidden===false,"aviso aparece");
w.eval('S=novo();virada()');w.foco(0);ok($("#ov").hidden===false,"treino guiado abre");w.fechaF();ok($("#ov").hidden===true,"treino guiado fecha");
w.location.hash="#perfil";w.R();ok($("#app").querySelectorAll("progress.barra").length===5,"barras de XP e atributos usam <progress>");
ok(erros.length===0,"sem erros de JS (final): "+erros.join("|"));

// ---- robustez de publicação ----
ok(/Carregando o CALILEVEL/.test(ler("index.html"))&&!$("#app").textContent.includes("Carregando o CALILEVEL"),"mensagem de diagnóstico existe e some quando o app carrega");
ok(/<noscript>/.test(ler("index.html")),"aviso para quem desativou o JavaScript");
ok(/Promise\.all\(ARQUIVOS\.map/.test(ler("sw.js")),"service worker não falha se um arquivo estiver ausente");
const {execFileSync}=require("child_process"),os=require("os");
const tmp=path.join(os.tmpdir(),"calilevel-unico-teste.html");
execFileSync("node",[path.join(raiz,"tools","gerar-unico.js"),tmp]);
const hu=fs.readFileSync(tmp,"utf8");
ok(!/<link rel="stylesheet"|<script src=|rel="manifest"/.test(hu),"versão de arquivo único não depende de outros arquivos");
const d2=new JSDOM(hu,{runScripts:"dangerously",url:"https://x.test/",pretendToBeVisual:true});
ok(d2.window.document.querySelector("#app").textContent.includes("Missão Diária"),"versão de arquivo único abre e mostra a missão");
d2.window.close();
w.close();process.exit(process.exitCode||0);
