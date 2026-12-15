// CALILEVEL — lógica do aplicativo. Os dados ficam em dados.js (carregado antes).
// Estado salvo em localStorage na chave "calilevel.v1".

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ymd=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const dias=(a,b)=>Math.round((new Date(b+"T00:00")-new Date(a+"T00:00"))/864e5);
const KEY="calilevel.v1";
const dif=c=>Math.max(1,Math.min(5,Math.round(c.ex.reduce((a,e)=>a+(e[1]==="rep"?e[2]:e[1]==="s"?e[2]/3:e[2]*2),0)/110)));
const est=n=>"★".repeat(n)+"☆".repeat(5-n);
const rank=l=>RANKS.filter(r=>l>=r[0]).pop()[1];
const need=l=>250+25*l;
const novo=()=>({v:1,nome:"Caçador",level:1,xp:0,streak:0,best:0,total:0,last:"",rest:"",concl:"",pend:false,inten:1,plan:{id:"jinwoo"},done:{},doneDate:"",stats:{FOR:0,VIT:0,AGI:0,CORE:0},hist:{},chars:{},customNames:[],som:true,amigos:[]});
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1){const x=Object.assign(novo(),s);if(!Array.isArray(x.customNames))x.customNames=[];return x}}catch(e){}return novo()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let S=load(),conf=false,tt,inst=null;
function T(m){const t=document.getElementById("toast");t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3500)}
function planoAtual(){const p=S.plan;if(p.id==="reg"&&REG[p.reg])return{nome:REG[p.reg].nome,anime:"Treino por região do corpo",ex:REG[p.reg].ex};if(p.id==="custom"&&FOCO[p.foco])return{nome:p.nome,anime:p.anime,ex:FOCO[p.foco].ex};return CH.find(c=>c.id===p.id)||CH[0]}
const fator=()=>Math.min(1,.15+.017*S.level)*S.inten;
function qtd(e){const p=e[1]==="s"?15:5;return Math.max(p,Math.round(e[2]*fator()/p)*p)}
function rot(e){const v=qtd(e);return e[1]==="rep"?`<b>${v}×</b> ${esc(e[0])}`:`${esc(e[0])} — <b>${v} ${e[1]==="s"?"s":"min"}</b>`}
const pen=()=>Math.max(5,Math.round(40*fator()/5)*5);
function ganhaXp(n){S.xp+=n;let up=0;while(S.xp>=need(S.level)){S.xp-=need(S.level);S.level++;up++}if(up)T("Nível "+S.level+" · Rank "+rank(S.level)+". Seus treinos ficam um pouco mais exigentes.")}
function virada(){const h=ymd();if(S.doneDate!==h){S.done={};S.doneDate=h}if(S.last&&S.streak>0&&dias(S.last,h)>1){S.streak=0;S.pend=true}save()}
function marca(i){if(S.concl===ymd())return;S.done[i]=!S.done[i];save();R()}
function concluir(){const p=planoAtual();if(S.concl===ymd()||!p.ex.every((e,i)=>S.done[i]))return;
 p.ex.forEach(e=>{S.stats[e[3]]+=qtd(e)});S.total++;S.streak++;S.best=Math.max(S.best,S.streak);S.last=S.concl=ymd();S.hist[S.concl]={xp:100};if(S.plan.id!=="reg")S.chars[S.plan.id==="custom"?"c:"+S.plan.nome:S.plan.id]=1;
 const l=S.level;ganhaXp(100);if(S.level===l)T("Missão concluída. +100 XP");save();R()}
function descansar(){const h=ymd();if(S.concl===h||dias(S.rest||"2000-01-01",h)<7)return;S.rest=S.last=h;save();R()}
function penal(f){S.pend=false;if(f){ganhaXp(25);if(!document.getElementById("toast").textContent.startsWith("Nível"))T("Penalidade cumprida. +25 XP")}save();R()}
function escolher(id){S.plan={id};S.done={};save();location.hash="#quest";R()}
const chaveNome=n=>String(n).normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-BR");
function nomeDisponivel(n,atual="") {const k=chaveNome(n),ka=chaveNome(atual);if(!k)return false;if(CH.some(c=>chaveNome(c.nome)===k))return false;if(S.plan&&S.plan.id==="custom"&&chaveNome(S.plan.nome)!==ka&&chaveNome(S.plan.nome)===k)return false;const cadastrados=(S.customNames||[]).concat(Object.keys(S.chars||{}).filter(x=>x.slice(0,2)==="c:").map(x=>x.slice(2)));return !cadastrados.some(x=>chaveNome(x)!==ka&&chaveNome(x)===k)}
function criar(){const n=document.getElementById("cn").value.trim().replace(/\s+/g," ").slice(0,40),a=document.getElementById("ca").value.trim().slice(0,40)||"Anime favorito",f=document.getElementById("cf").value;
 if(!n||!FOCO[f]){T("Digite o nome do personagem.");return}if(!nomeDisponivel(n)){T("Já existe um personagem com esse nome. Escolha outro.");return}S.customNames=S.customNames||[];S.customNames.push(n);S.plan={id:"custom",nome:n,anime:a,foco:f};S.done={};save();location.hash="#quest";R()}
let editandoNome=false;
function editarNome(){editandoNome=true;R()}
function cancelarEditarNome(){editandoNome=false;R()}
function salvarNome(){const e=document.getElementById("ecn"),ant=S.plan.nome,n=e.value.trim().replace(/\s+/g," ").slice(0,40);if(!n){T("Digite um nome.");return}if(!nomeDisponivel(n,ant)){T("Já existe um personagem com esse nome. Escolha outro.");return}
 S.customNames=(S.customNames||[]).filter(x=>chaveNome(x)!==chaveNome(ant));if(!S.customNames.some(x=>chaveNome(x)===chaveNome(n)))S.customNames.push(n);
 const antiga="c:"+ant,nova="c:"+n;if(S.chars&&S.chars[antiga]){S.chars[nova]=1;delete S.chars[antiga]}S.plan.nome=n;editandoNome=false;save();R();T("Nome atualizado.")}
function nome(v){S.nome=v.trim().slice(0,20)||"Caçador";save()}
function inten(x){S.inten=x;save();R()}
function instalar(){if(!inst)return;inst.prompt();inst=null;R()}
function apagar(){if(!conf){conf=true;R();return}try{localStorage.removeItem(KEY)}catch(e){}S=novo();conf=false;virada();location.hash="#quest";R()}

let Q="",F=null;
const mmss=n=>Math.floor(n/60)+":"+String(n%60).padStart(2,"0");
const bgset=t=>{const e=document.getElementById("bg");if(e)e.textContent=t};
function aviso(){if(!S.som)return;try{navigator.vibrate&&navigator.vibrate(180);const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.frequency.value=880;o.connect(a.destination);o.start();o.stop(a.currentTime+.18)}catch(e){}}
const rs=()=>Math.floor(F.v/F.sets)+(F.set<F.v%F.sets?1:0);
function foco(i){if(S.concl===ymd())return;const e=planoAtual().ex[i],v=qtd(e),tm=e[1]!=="rep";
 F={i,e,v,tm,sets:tm?1:v>=60?5:v>=30?4:v>=12?3:2,set:0,fase:"trab",t:tm?(e[1]==="min"?v*60:v):0,run:false};RF()}
function RF(){const o=document.getElementById("ov");if(!F){o.hidden=true;o.innerHTML="";return}
 const d=DICA[F.e[0]]||["Mantenha a postura e respire com calma.","Reduza a amplitude ou o ritmo."];
 let h=`<div class="in"><p class="mono mudo">${esc(F.e[0])}</p>`;
 if(F.fase==="desc")h+=`<h2 class="mono aviso-txt">Descanso</h2><div class="big" id="bg">${F.t}s</div><p class="mudo">Próxima: série ${F.set+1} de ${F.sets}</p><div class="acoes centro"><button class="b" onclick="pular()">Pular descanso</button></div>`;
 else if(F.tm)h+=`<div class="big" id="bg">${mmss(F.t)}</div><div class="acoes centro"><button class="b" onclick="alt()">${F.run?"Pausar":"Iniciar"}</button></div>`;
 else h+=`<p class="mudo">Série ${F.set+1} de ${F.sets}</p><div class="big" id="bg">${rs()}×</div><div class="acoes centro"><button class="b" onclick="serie()">Concluí a série</button></div>`;
 o.innerHTML=h+`<div class="painel dica"><h2 class="mono">Como fazer</h2><p class="peq">${esc(d[0])}</p><p class="mudo menor mt6"><b>Versão mais fácil:</b> ${esc(d[1])}</p></div><div class="acoes centro"><button class="b sec" onclick="fechaF()">Voltar</button></div></div>`;
 o.hidden=false}
function tick(){tickT();if(!F)return;
 if(F.fase==="desc"){F.t--;if(F.t<=0){F.fase="trab";aviso();RF()}else bgset(F.t+"s")}
 else if(F.tm&&F.run){F.t--;if(F.t<=0){F.run=false;aviso();feitoF()}else bgset(mmss(F.t))}}
function serie(){if(F.set+1>=F.sets){feitoF();return}F.set++;F.fase="desc";F.t=45;RF()}
function alt(){F.run=!F.run;RF()}
function pular(){F.fase="trab";RF()}
function fechaF(){F=null;RF()}
function feitoF(){S.done[F.i]=true;save();F=null;RF();R();T("Exercício concluído.")}
function busca(v){Q=v;R();const e=document.getElementById("bq");if(e){e.focus();e.setSelectionRange(v.length,v.length)}}
function som(){S.som=!S.som;save();R()}
function exp(){const t=document.getElementById("bk");t.value=btoa(unescape(encodeURIComponent(JSON.stringify(S))));t.select();T("Código gerado. Copie e guarde em local seguro.")}
function imp(){try{const j=JSON.parse(decodeURIComponent(escape(atob(document.getElementById("bk").value.trim()))));
 if(!j||j.v!==1||["level","xp","streak","best","total"].some(k=>typeof j[k]!=="number"))throw 0;
 S=Object.assign(novo(),j);S.level=Math.max(1,Math.min(99,Math.floor(S.level)));save();virada();T("Progresso restaurado.");R()}catch(e){T("Código inválido. Nada foi alterado.")}}
function calHtml(){let c="";for(let k=27;k>=0;k--){const d=ymd(new Date(Date.now()-k*864e5));c+=`<i class="${S.hist[d]?"on":""}${k===0?" hoje":""}" title="${d}"></i>`}return`<div class="painel"><h2 class="mono">Últimos 28 dias</h2><div class="cal" role="img" aria-label="Dias com missão concluída nos últimos 28 dias">${c}</div></div>`}
function cqHtml(){return`<div class="painel"><h2 class="mono">Conquistas</h2>${CQ.map(q=>{const g=q[2](S);return`<div class="lin"><span class="${g?"ok-txt":"mudo"}">${g?"✓":"○"} <b>${q[0]}</b> — ${q[1]}</span></div>`}).join("")}</div>`}

const difNome=()=>(DIF.find(d=>d[1]===S.inten)||["Personalizada"])[0];
const difBtns=()=>`<div class="acoes">${DIF.map(x=>`<button class="b mini${S.inten===x[1]?"":" sec"}" onclick="inten(${x[1]})">${x[0]}</button>`).join("")}</div>${S.inten>=1.5?'<small class="nota">Extremo é só para quem já treina com regularidade. Se sentir dor, volte para Normal.</small>':""}`;
const regHtml=()=>`<div class="painel"><h2 class="mono">Treino por região do corpo</h2><p class="mudo peq">Foque em uma parte do corpo hoje.</p><div class="acoes">${Object.keys(REG).map(k=>`<button class="b mini${S.plan.id==="reg"&&S.plan.reg===k?"":" sec"}" onclick="regiao('${k}')">${REG[k].nome}</button>`).join("")}</div></div>`;
function regiao(k){if(!REG[k])return;S.plan={id:"reg",reg:k};S.done={};save();location.hash="#quest";R()}
const setT=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};
const TL={tmp:{t:0,run:false},it:{run:false,fase:"trab",r:1,t:0,tr:20,de:10,n:8},cnt:0};
const num=(id,d,mn,mx)=>{const e=document.getElementById(id),v=e?parseInt(e.value,10):NaN;return isNaN(v)?d:Math.max(mn,Math.min(mx,v))};
function tickT(){const a=TL.tmp;if(a.run){a.t--;if(a.t<=0){a.run=false;a.t=0;aviso();setT("tmb","Iniciar")}setT("tmv",mmss(a.t))}
 const b=TL.it;if(b.run){b.t--;if(b.t<=0){if(b.fase==="trab"){if(b.r>=b.n){b.run=false;b.t=0;aviso();setT("itb","Iniciar");setT("itv","0");setT("iti","Concluído!");return}b.fase="desc";b.t=b.de}else{b.fase="trab";b.r++;b.t=b.tr}aviso()}
 setT("itv",String(b.t));setT("iti",(b.fase==="trab"?"TRABALHO":"DESCANSO")+" · rodada "+b.r+"/"+b.n)}}
function tmGo(){const a=TL.tmp;if(!a.run&&a.t<=0){a.t=num("tm",1,0,99)*60+num("ts",0,0,59);if(a.t<=0)return}a.run=!a.run;setT("tmb",a.run?"Pausar":"Iniciar");setT("tmv",mmss(a.t))}
function tmZ(){TL.tmp.run=false;TL.tmp.t=0;setT("tmb","Iniciar");setT("tmv","0:00")}
function itGo(){const b=TL.it;if(!b.run&&b.t<=0){b.tr=num("itr",20,5,300);b.de=num("ide",10,0,300);b.n=num("inn",8,1,30);b.fase="trab";b.r=1;b.t=b.tr}b.run=!b.run;setT("itb",b.run?"Pausar":"Iniciar");setT("itv",String(b.t));setT("iti",(b.fase==="trab"?"TRABALHO":"DESCANSO")+" · rodada "+b.r+"/"+b.n)}
function itZ(){const b=TL.it;b.run=false;b.t=0;setT("itb","Iniciar");setT("itv","0");setT("iti","Pronto para começar")}
function cnt(x){TL.cnt=x?TL.cnt+1:0;setT("cnt2",TL.cnt);if(x&&S.som)try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}}
function vTools(){const a=TL.tmp,b=TL.it;return`<div class="painel"><h2 class="mono">Temporizador</h2><div class="linha"><div class="cresce"><label for="tm">Minutos</label><input id="tm" type="number" min="0" max="99" value="1" inputmode="numeric"></div><div class="cresce"><label for="ts">Segundos</label><input id="ts" type="number" min="0" max="59" value="0" inputmode="numeric"></div></div><div class="big ctr" id="tmv">${mmss(a.t)}</div><div class="acoes"><button class="b" id="tmb" onclick="tmGo()">${a.run?"Pausar":"Iniciar"}</button><button class="b sec" onclick="tmZ()">Zerar</button></div></div>
<div class="painel"><h2 class="mono">Intervalos (Tabata)</h2><div class="linha"><div class="cresce"><label for="itr">Trabalho (s)</label><input id="itr" type="number" value="20" inputmode="numeric"></div><div class="cresce"><label for="ide">Descanso (s)</label><input id="ide" type="number" value="10" inputmode="numeric"></div><div class="cresce"><label for="inn">Rodadas</label><input id="inn" type="number" value="8" inputmode="numeric"></div></div><p class="mudo mono ctr mt8" id="iti">${b.t>0?(b.fase==="trab"?"TRABALHO":"DESCANSO")+" · rodada "+b.r+"/"+b.n:"Pronto para começar"}</p><div class="big ctr" id="itv">${b.t}</div><div class="acoes"><button class="b" id="itb" onclick="itGo()">${b.run?"Pausar":"Iniciar"}</button><button class="b sec" onclick="itZ()">Zerar</button></div></div>
<div class="painel"><h2 class="mono">Contador de repetições</h2><div class="big ctr" id="cnt2">${TL.cnt}</div><div class="acoes"><button class="b cresce grande" onclick="cnt(1)">+1</button><button class="b sec" onclick="cnt(0)">Zerar</button></div></div>`}
function cartao(){const t=document.getElementById("mc");t.value="CL1:"+btoa(unescape(encodeURIComponent(JSON.stringify({n:S.nome,l:S.level,s:S.streak,t:S.total,d:Date.now()}))));t.select();T("Cartão gerado. Copie e envie ao seu amigo.")}
function addAmigo(){try{const c=document.getElementById("ac").value.trim();if(c.slice(0,4)!=="CL1:")throw 0;const j=JSON.parse(decodeURIComponent(escape(atob(c.slice(4)))));
 const L=(x,m)=>typeof x==="number"&&isFinite(x)&&x>=0&&x<=m;
 if(typeof j.n!=="string"||!j.n.trim()||!L(j.l,99)||j.l<1||!L(j.s,9999)||!L(j.t,99999)||!L(j.d,9e12))throw 0;
 const a={n:j.n.trim().slice(0,20),l:Math.floor(j.l),s:Math.floor(j.s),t:Math.floor(j.t),d:j.d},A=S.amigos=S.amigos||[],k=A.findIndex(x=>x.n===a.n);
 if(k>=0)A[k]=a;else{if(A.length>=50){T("Limite de 50 amigos.");return}A.push(a)}save();T("Amigo adicionado.");R()}catch(e){T("Cartão inválido.")}}
function remAmigo(i){if(S.amigos&&S.amigos[i]){S.amigos.splice(i,1);save();R()}}
function vAmigos(){
 const L=[{n:S.nome,l:S.level,s:S.streak,t:S.total,me:1}].concat((S.amigos||[]).map((a,i)=>({n:String(a.n||"?").slice(0,20),l:Number(a.l)||1,s:Number(a.s)||0,t:Number(a.t)||0,d:Number(a.d)||0,i})));
 L.sort((a,b)=>b.l-a.l||b.t-a.t||b.s-a.s);
 return`<div class="painel"><h2 class="mono">Ranking com amigos</h2>${L.map((a,k)=>`<div class="lin${a.me?" eu":""}"><b class="mono pos">${k+1}º</b><span>${esc(a.n)}${a.me?" (você)":""}<br><small class="mudo">Rank ${rank(a.l)} · Nível ${a.l} · Sequência ${a.s} · ${a.t} missões${a.d?" · cartão de "+new Date(a.d).toLocaleDateString("pt-BR"):""}</small></span>${a.me?"":`<button class="b sec mini" onclick="remAmigo(${a.i})" aria-label="Remover ${esc(a.n)}">✕</button>`}</div>`).join("")}</div>
<div class="painel"><h2 class="mono">Seu cartão de caçador</h2><p class="mudo peq">Gere o código e envie por mensagem para um amigo.</p><textarea id="mc" readonly></textarea><div class="acoes"><button class="b" onclick="cartao()">Gerar meu cartão</button></div></div>
<div class="painel"><h2 class="mono">Adicionar amigo</h2><label for="ac">Cole o cartão do seu amigo</label><textarea id="ac"></textarea><div class="acoes"><button class="b" onclick="addAmigo()">Adicionar</button></div><small class="nota">Não é online: o ranking usa os cartões que você colou, do dia em que foram gerados. Peça um cartão novo para atualizar. Quem gera o cartão pode alterar os números, então use com amigos de confiança.</small></div>`}

function vQuest(){
 const p=planoAtual(),h=ymd(),feito=S.concl===h;
 let o=`<div class="painel"><h2 class="mono">[ Sistema ]</h2><p>Caçador <b>${esc(S.nome)}</b>, a Missão Diária chegou.</p><p class="mudo">Treino de <b>${esc(p.nome)}</b> · ${esc(p.anime)} · Nível ${S.level} (Rank ${rank(S.level)}) · Sequência: ${S.streak} · Dificuldade: ${difNome()}</p></div>`;
 if(S.pend)o+=`<div class="painel aviso"><h2 class="mono">Missão de penalidade</h2><p>A sequência foi quebrada. Penalidade leve e opcional: <b>${pen()} burpees</b> (ou ${pen()*2} agachamentos).</p><div class="acoes"><button class="b" onclick="penal(1)">Cumprir (+25 XP)</button><button class="b sec" onclick="penal(0)">Ignorar</button></div></div>`;
 if(S.rest===h)return o+`<div class="painel"><h2 class="mono">Descanso</h2><p>Hoje é dia de descanso. Sequência mantida em <b>${S.streak}</b>.</p></div>`;
 o+=`<div class="painel"><h2 class="mono">Missão diária</h2>`;
 p.ex.forEach((e,i)=>{const on=feito||S.done[i];o+=`<div class="lin${on?" ok":""}"><button class="chk${on?" on":""}" ${feito?"disabled":""} onclick="marca(${i})" aria-label="Marcar ${esc(e[0])}">${on?"✓":""}</button><span>${rot(e)}</span><button class="b sec mini" ${on?"disabled":""} onclick="foco(${i})" aria-label="Iniciar ${esc(e[0])} com cronômetro">▶</button><small class="mudo mono">${e[3]}</small></div>`});
 if(feito)o+=`<p class="mt12"><b>Missão concluída.</b> Volte amanhã para manter a sequência.</p>`;
 else{const ok=p.ex.every((e,i)=>S.done[i]);o+=`<div class="acoes"><button class="b" ${ok?"":"disabled"} onclick="concluir()">Concluir missão (+100 XP)</button>${dias(S.rest||"2000-01-01",h)>=7?'<button class="b sec" onclick="descansar()">Hoje é descanso</button>':""}</div>`}
 return o+`<label class="bloco mt14">Dificuldade do treino</label>${difBtns()}<small class="nota">O app confia na sua palavra: o ganho real só vem de treinar de verdade. Pare se sentir dor e use o descanso quando precisar.</small></div>`}

function vPerso(){
 let o=regHtml()+`<div class="painel"><label for="bq">Buscar personagem ou anime</label><input id="bq" value="${esc(Q)}" oninput="busca(this.value)" placeholder="Ex.: Naruto"></div><div class="grade">`;
 if(S.plan.id==="custom")o+=`<div class="painel ativo"><h2 class="mono">Personagem personalizado</h2>${editandoNome?`<label for="ecn">Editar nome</label><input id="ecn" maxlength="40" value="${esc(S.plan.nome)}"><div class="acoes"><button class="b" onclick="salvarNome()">Salvar nome</button><button class="b sec" onclick="cancelarEditarNome()">Cancelar</button></div>`:`<p>Nome atual: <b>${esc(S.plan.nome)}</b></p><button class="b sec" onclick="editarNome()">Editar nome</button>`}</div>`;
 CH.filter(c=>(c.nome+" "+c.anime).toLowerCase().includes(Q.toLowerCase())).forEach(c=>{const at=S.plan.id===c.id;o+=`<div class="painel${at?" ativo":""}"><h3>${esc(c.nome)}</h3><p class="mudo mono micro">${esc(c.anime)} · <span class="aviso-txt">${est(dif(c))}</span></p><p class="peq mt6">${esc(c.frase)}</p><ul>${c.ex.map(e=>`<li>${rot(e)}</li>`).join("")}</ul><button class="b${at?" sec":""}" ${at?"disabled":""} onclick="escolher('${c.id}')">${at?"Treino ativo":"Treinar como "+esc(c.nome.split(" ")[0])}</button></div>`});
 return o+`</div><div class="painel mt14"><h2 class="mono">Qualquer personagem, de qualquer anime</h2><p class="mudo peq">O app não conhece todos os personagens: você escolhe o nome e o foco do treino, e ele monta a missão.</p><label for="cn">Personagem</label><input id="cn" maxlength="40" placeholder="Ex.: Killua Zoldyck"><label for="ca">Anime</label><input id="ca" maxlength="40" placeholder="Ex.: Hunter x Hunter"><label for="cf">Foco do treino</label><select id="cf">${Object.keys(FOCO).map(k=>`<option value="${k}">${FOCO[k].nome}</option>`).join("")}</select><div class="acoes"><button class="b" onclick="criar()">Criar treino</button></div></div><small class="nota">Projeto de fã, sem vínculo com os criadores das obras. Os treinos são inspirados nos personagens, não oficiais.</small>`}

function vPerfil(){
 const pc=Math.round(100*S.xp/need(S.level)),mx=Math.max(1,...Object.values(S.stats)),NM={FOR:"Força",VIT:"Vitalidade",AGI:"Agilidade",CORE:"Core"};
 let o=`<div class="painel"><h2 class="mono">Status do caçador</h2><div class="status"><div class="rank mono">${rank(S.level)}</div><div class="cresce"><b>Nível ${S.level} · ${TIT[rank(S.level)]}</b><progress class="barra" value="${pc}" max="100" aria-label="XP do nível"></progress><span class="mudo menor">${S.xp} / ${need(S.level)} XP</span></div></div><p class="mudo mt12 peq">Sequência: ${S.streak} · Melhor: ${S.best} · Missões concluídas: ${S.total}</p></div>`;
 o+=calHtml()+cqHtml();o+=`<div class="painel"><h2 class="mono">Atributos (repetições concluídas)</h2>${Object.keys(NM).map(k=>`<div class="stat"><span class="mono">${k}</span><progress class="barra" value="${S.stats[k]}" max="${mx}" aria-label="${NM[k]}"></progress><span class="mudo">${S.stats[k]}</span></div>`).join("")}</div>`;
 o+=`<div class="painel"><h2 class="mono">Ajustes</h2><label for="nm">Seu nome de caçador</label><input id="nm" maxlength="20" value="${esc(S.nome)}" onchange="nome(this.value)"><label>Dificuldade do treino</label>${difBtns()}${inst?'<div class="acoes"><button class="b" onclick="instalar()">Instalar app</button></div>':""}<div class="acoes"><button class="b sec" onclick="som()">Som e vibração: ${S.som?"ligado":"desligado"}</button></div><label for="bk">Backup do progresso</label><textarea id="bk" placeholder="Cole aqui um código de backup para restaurar"></textarea><div class="acoes"><button class="b sec" onclick="exp()">Gerar código</button><button class="b sec" onclick="imp()">Restaurar</button></div><div class="acoes"><button class="b sec" onclick="apagar()">${conf?"Clique de novo para apagar tudo":"Apagar meu progresso"}</button></div><small class="nota">Para instalar: no Android use o menu do Chrome → Instalar app; no iPhone use Safari → Compartilhar → Adicionar à Tela de Início. O progresso fica salvo só neste aparelho. Trocar de aparelho ou limpar os dados do navegador apaga tudo.</small></div>`;
 return o}

function R(){
 let v=(location.hash||"#quest").slice(1);if(!["quest","personagens","amigos","ferramentas","perfil"].includes(v))v="quest";
 if(v!=="perfil")conf=false;if(v!=="personagens")editandoNome=false;
 document.getElementById("app").innerHTML=v==="quest"?vQuest():v==="personagens"?vPerso():v==="amigos"?vAmigos():v==="ferramentas"?vTools():vPerfil();
 document.querySelectorAll("#nav button").forEach(b=>b.getAttribute("data-v")===v?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
}
document.querySelectorAll("#nav button").forEach(b=>b.onclick=()=>{location.hash="#"+b.getAttribute("data-v");R();scrollTo(0,0)});
addEventListener("hashchange",R);
addEventListener("beforeinstallprompt",e=>{e.preventDefault();inst=e;R()});
addEventListener("appinstalled",()=>{inst=null;T("App instalado.");R()});
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
setInterval(tick,1000);virada();R();
