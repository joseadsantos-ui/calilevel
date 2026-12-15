// CALILEVEL — dados do aplicativo (sem lógica). Carregado antes de app.js.
// Exercício: [nome, unidade ("rep", "s" ou "min"), quantidade no rank máximo, atributo (FOR, VIT, AGI ou CORE)]
// Os treinos são INSPIRADOS nos personagens e não são oficiais.

// Treinos por personagem
const CH=[
 {id:"jinwoo",nome:"Sung Jin-Woo",anime:"Solo Leveling",frase:"A Missão Diária: sem atalhos. (A mesma base do famoso treino do Saitama.)",ex:[["Flexões","rep",100,"FOR"],["Abdominais","rep",100,"CORE"],["Agachamentos","rep",100,"VIT"],["Corrida leve","min",60,"VIT"]]},
 {id:"rocklee",nome:"Rock Lee",anime:"Naruto",frase:"Quem não tem talento compensa com esforço.",ex:[["Agachamentos com salto","rep",80,"AGI"],["Flexões","rep",80,"FOR"],["Abdominais","rep",80,"CORE"],["Prancha","s",180,"CORE"]]},
 {id:"goku",nome:"Goku",anime:"Dragon Ball",frase:"Treino pesado e constante para passar do próprio limite.",ex:[["Flexões","rep",120,"FOR"],["Agachamentos","rep",120,"VIT"],["Burpees","rep",60,"AGI"],["Prancha","s",240,"CORE"]]},
 {id:"baki",nome:"Baki Hanma",anime:"Baki",frase:"Força e controle do corpo inteiro.",ex:[["Flexões diamante","rep",60,"FOR"],["Abdominal bicicleta","rep",100,"CORE"],["Afundos","rep",80,"VIT"],["Hollow body","s",120,"CORE"]]},
 {id:"deku",nome:"Izuku Midoriya",anime:"My Hero Academia",frase:"Constância todos os dias até o corpo responder.",ex:[["Agachamentos","rep",100,"VIT"],["Abdominais","rep",100,"CORE"],["Flexões","rep",80,"FOR"],["Prancha","s",180,"CORE"]]},
 {id:"levi",nome:"Levi Ackerman",anime:"Attack on Titan",frase:"Agilidade e precisão em cada movimento.",ex:[["Afundos","rep",100,"VIT"],["Burpees","rep",50,"AGI"],["Mountain climbers","rep",150,"AGI"],["Prancha lateral","s",120,"CORE"]]},
 {id:"tanjiro",nome:"Tanjiro Kamado",anime:"Demon Slayer",frase:"Resistência e respiração controlada.",ex:[["Agachamentos","rep",150,"VIT"],["Flexões","rep",80,"FOR"],["Prancha","s",300,"CORE"],["Respiração controlada","min",10,"CORE"]]},
 {id:"guy",nome:"Might Guy",anime:"Naruto",frase:"A juventude se treina com disciplina e energia.",ex:[["Flexões","rep",150,"FOR"],["Agachamentos","rep",150,"VIT"],["Abdominais","rep",150,"CORE"],["Burpees","rep",50,"AGI"]]},
 {id:"killua",nome:"Killua Zoldyck",anime:"Hunter x Hunter",frase:"Velocidade e reflexo acima de tudo.",ex:[["Burpees","rep",60,"AGI"],["Mountain climbers","rep",150,"AGI"],["Afundos","rep",100,"VIT"],["Agachamentos com salto","rep",80,"AGI"]]},
 {id:"zoro",nome:"Roronoa Zoro",anime:"One Piece",frase:"Treino pesado, silêncio e foco.",ex:[["Flexões","rep",120,"FOR"],["Abdominais","rep",150,"CORE"],["Agachamentos","rep",150,"VIT"],["Prancha","s",240,"CORE"]]},
 {id:"luffy",nome:"Monkey D. Luffy",anime:"One Piece",frase:"Energia para treinar e se divertir.",ex:[["Burpees","rep",60,"AGI"],["Flexões","rep",100,"FOR"],["Polichinelos","rep",150,"AGI"],["Agachamentos","rep",120,"VIT"]]},
 {id:"naruto",nome:"Naruto Uzumaki",anime:"Naruto",frase:"Nunca desista, nem no último treino.",ex:[["Agachamentos com salto","rep",100,"AGI"],["Flexões","rep",100,"FOR"],["Mountain climbers","rep",150,"AGI"],["Abdominais","rep",100,"CORE"]]},
 {id:"ichigo",nome:"Ichigo Kurosaki",anime:"Bleach",frase:"Força que nasce de proteger quem importa.",ex:[["Flexões","rep",100,"FOR"],["Afundos","rep",100,"VIT"],["Elevação de pernas","rep",80,"CORE"],["Prancha","s",200,"CORE"]]},
 {id:"yuji",nome:"Yuji Itadori",anime:"Jujutsu Kaisen",frase:"Corpo de atleta, sem atalhos.",ex:[["Flexões","rep",120,"FOR"],["Agachamentos","rep",120,"VIT"],["Abdominais","rep",120,"CORE"],["Corrida leve","min",45,"VIT"]]},
 {id:"asta",nome:"Asta",anime:"Black Clover",frase:"Sem magia: só esforço.",ex:[["Flexões","rep",150,"FOR"],["Agachamentos","rep",150,"VIT"],["Abdominais","rep",150,"CORE"],["Prancha","s",300,"CORE"]]},
 {id:"vegeta",nome:"Vegeta",anime:"Dragon Ball",frase:"Orgulho e superação, um treino por vez.",ex:[["Flexões","rep",150,"FOR"],["Agachamentos com salto","rep",100,"AGI"],["Elevação de pernas","rep",100,"CORE"],["Prancha","s",300,"CORE"]]}
];

// Treinos do criador de personagem (por foco)
const FOCO={
 forca:{nome:"Força",ex:[["Flexões","rep",100,"FOR"],["Flexões diamante","rep",50,"FOR"],["Prancha","s",180,"CORE"]]},
 resistencia:{nome:"Resistência",ex:[["Agachamentos","rep",150,"VIT"],["Polichinelos","rep",150,"AGI"],["Corrida leve","min",45,"VIT"]]},
 agilidade:{nome:"Agilidade",ex:[["Burpees","rep",60,"AGI"],["Mountain climbers","rep",150,"AGI"],["Afundos","rep",80,"VIT"]]},
 core:{nome:"Core",ex:[["Abdominais","rep",120,"CORE"],["Elevação de pernas","rep",80,"CORE"],["Prancha","s",240,"CORE"]]}
};

// Treinos por região do corpo
const REG={
 peito:{nome:"Peito e tríceps",ex:[["Flexões","rep",100,"FOR"],["Flexão inclinada","rep",60,"FOR"],["Flexões diamante","rep",50,"FOR"],["Mergulho no banco","rep",60,"FOR"]]},
 costas:{nome:"Costas e ombros",ex:[["Superman","rep",80,"CORE"],["Bird dog","rep",60,"CORE"],["Flexão pike","rep",40,"FOR"],["Anjos na parede","rep",60,"CORE"]]},
 pernas:{nome:"Pernas e glúteos",ex:[["Agachamentos","rep",150,"VIT"],["Afundos","rep",100,"VIT"],["Ponte de glúteos","rep",100,"VIT"],["Elevação de panturrilha","rep",150,"VIT"]]},
 core:{nome:"Abdômen e core",ex:[["Abdominais","rep",120,"CORE"],["Elevação de pernas","rep",80,"CORE"],["Abdominal bicicleta","rep",100,"CORE"],["Prancha","s",240,"CORE"]]},
 bracos:{nome:"Braços e ombros",ex:[["Flexões diamante","rep",50,"FOR"],["Mergulho no banco","rep",60,"FOR"],["Flexão pike","rep",40,"FOR"],["Toque no ombro","rep",80,"CORE"]]},
 corpo:{nome:"Corpo inteiro",ex:[["Burpees","rep",50,"AGI"],["Flexões","rep",80,"FOR"],["Agachamentos","rep",100,"VIT"],["Prancha","s",180,"CORE"]]}
};

// Níveis de dificuldade: [nome, multiplicador da carga]
const DIF=[["Iniciante",.6],["Normal",1],["Difícil",1.25],["Extremo",1.5]];

// Ranks: [nível mínimo, letra] e títulos
const RANKS=[[1,"E"],[5,"D"],[10,"C"],[20,"B"],[35,"A"],[50,"S"]];
const TIT={E:"Despertado",D:"Caçador",C:"Veterano",B:"Elite",A:"Mestre",S:"Monarca"};

// Como fazer cada exercício: [instrução, versão mais fácil]
const DICA={
"Flexões":["Mãos na largura dos ombros, corpo em linha reta, desça até o peito quase tocar o chão.","Apoie os joelhos no chão ou use uma parede/bancada."],
"Flexões diamante":["Mãos juntas sob o peito formando um losango, cotovelos perto do corpo.","Faça a flexão comum ou com joelhos apoiados."],
"Abdominais":["Joelhos dobrados, suba o tronco sem puxar o pescoço com as mãos.","Cruze os braços no peito e reduza a amplitude."],
"Abdominal bicicleta":["Alterne cotovelo e joelho opostos, com controle e sem pressa.","Faça mais devagar ou com menos amplitude."],
"Agachamentos":["Pés na largura dos ombros, quadril para trás, joelhos na direção dos pés.","Agache até onde der, com apoio em uma cadeira atrás."],
"Agachamentos com salto":["Agache e salte com força, aterrissando suave com os joelhos flexionados.","Faça o agachamento sem salto, ou apenas na ponta dos pés."],
"Afundos":["Passo à frente, joelho de trás desce quase até o chão, tronco ereto.","Reduza a descida ou segure em um apoio."],
"Burpees":["Agache, jogue os pés para trás, flexão, volte e salte.","Sem a flexão e sem o salto, em ritmo lento."],
"Mountain climbers":["Posição de flexão, traga os joelhos ao peito alternadamente.","Apoie as mãos em um banco e vá devagar."],
"Polichinelos":["Salte abrindo pernas e braços ao mesmo tempo, respirando de forma constante.","Faça sem salto, alternando um lado de cada vez."],
"Elevação de pernas":["Deitado, lombar no chão, suba as pernas até 90° e desça com controle.","Dobre os joelhos."],
"Prancha":["Antebraços no chão, corpo em linha reta, abdômen e glúteos contraídos.","Apoie os joelhos e faça blocos curtos."],
"Prancha lateral":["Apoie um antebraço, quadril alto e alinhado, troque de lado na metade.","Apoie o joelho de baixo."],
"Hollow body":["Deitado, lombar colada no chão, braços e pernas estendidos e elevados.","Dobre os joelhos e mantenha os braços ao lado do corpo."],
"Corrida leve":["Ritmo em que você consegue conversar, com hidratação.","Alterne caminhada e corrida."],
"Respiração controlada":["Inspire pelo nariz por 4 s e solte devagar pela boca por 6 s.","Reduza o tempo e respire do seu jeito."],
"Flexão inclinada":["Mãos em uma superfície firme (banco, mesa), corpo em linha reta, peito vai até a superfície.","Use uma superfície mais alta, como a parede."],
"Mergulho no banco":["Mãos em um banco firme atrás de você, desça dobrando os cotovelos até cerca de 90°.","Dobre os joelhos e reduza a descida."],
"Superman":["Deitado de bruços, eleve braços e pernas juntos olhando para o chão e segure 1 s.","Eleve só os braços ou só as pernas."],
"Bird dog":["De quatro, estenda braço e perna opostos mantendo o tronco parado.","Estenda só a perna, sem tirar a mão do chão."],
"Flexão pike":["Quadril alto em V invertido, desça a cabeça entre as mãos e empurre.","Mãos em superfície elevada ou menos amplitude."],
"Anjos na parede":["Costas e braços colados na parede, deslize os braços para cima e para baixo.","Afaste um pouco as costas e faça menos amplitude."],
"Ponte de glúteos":["Deitado, pés no chão, suba o quadril contraindo os glúteos sem arquear a lombar.","Suba menos e segure 1 s no topo."],
"Elevação de panturrilha":["Em pé, suba na ponta dos pés devagar e desça com controle.","Apoie as mãos na parede e reduza as repetições."],
"Toque no ombro":["Na prancha alta, toque o ombro oposto alternando, sem girar o quadril.","Afaste mais os pés ou apoie os joelhos."]};

// Conquistas: [nome, descrição, condição]
const CQ=[["Despertar","Conclua a primeira missão",s=>s.total>=1],["Constância","Sequência de 3 dias",s=>s.best>=3],["Semana de ferro","Sequência de 7 dias",s=>s.best>=7],["Rank D","Chegue ao nível 5",s=>s.level>=5],["Rank C","Chegue ao nível 10",s=>s.level>=10],["Mil repetições","Some 1000 repetições",s=>Object.values(s.stats).reduce((a,b)=>a+b,0)>=1000],["Multiverso","Treine com 3 personagens diferentes",s=>Object.keys(s.chars||{}).length>=3],["Disciplina","Conclua 30 missões",s=>s.total>=30]];
