// Gera uma versão de ARQUIVO ÚNICO do CALILEVEL (CSS e JS embutidos no HTML).
// Uso: node tools/gerar-unico.js [caminho-de-saída]   (padrão: dist/calilevel-unico.html)
// Serve como plano B de publicação: basta enviar esse arquivo, renomeado para index.html.
// Limite: sem manifesto, ícones e cache, então não instala como app e não abre sem internet.
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
const ler = p => fs.readFileSync(path.join(raiz, p), "utf8");
const saida = process.argv[2] || path.join(raiz, "dist", "calilevel-unico.html");
const trocas = [
  ['<link rel="stylesheet" href="css/estilo.css">', () => "<style>\n" + ler("css/estilo.css") + "</style>"],
  ['<script src="js/dados.js"></script>', () => "<script>\n" + ler("js/dados.js") + "</script>"],
  ['<script src="js/app.js"></script>', () => "<script>\n" + ler("js/app.js") + "</script>"],
];
let html = ler("index.html");
for (const [de, para] of trocas) {
  if (!html.includes(de)) throw new Error("Trecho não encontrado no index.html: " + de);
  html = html.replace(de, para);
}
html = html.replace(/<link rel="(?:manifest|apple-touch-icon|icon)"[^>]*>\n?/g, "");
fs.mkdirSync(path.dirname(saida), { recursive: true });
fs.writeFileSync(saida, html);
console.log("Gerado:", saida, "(" + Math.round(html.length / 1024) + " KB)");
