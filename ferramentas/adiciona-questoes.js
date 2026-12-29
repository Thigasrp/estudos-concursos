// Uso: node ferramentas/adiciona-questoes.js arquivo.json
// arquivo.json = [{ licao, nivel(1-3), enunciado, alternativas[], correta(0..), explicacao, banca, texto? }]
// Acrescenta questões no fim de cada lição, com id "<licao>-nX". Nunca altera as que já existem.
const fs = require("fs"), vm = require("vm");
let h = fs.readFileSync("index.html", "utf8");
const lista = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const js = o => JSON.stringify(o, null, 2).replace(/^(\s*)"(\w+)":/gm, "$1$2:").replace(/"@@TODOS@@"/g, "...TODOS");
function achar(id) {
  let i = h.indexOf(`  {\n    id: "${id}",`), f, mk = false;
  if (i >= 0) { const a = h.indexOf("\n  },\n", i), b = h.indexOf("\n  }\n", i); f = (a < 0 || (b >= 0 && b < a) ? b : a) + 4; }
  else {
    let k = h.indexOf(`mk({\n  id: "${id}",`); if (k < 0) k = h.indexOf(`mk({\n  id:"${id}",`);
    if (k < 0) throw new Error("Lição não encontrada: " + id);
    i = k + 3; f = h.indexOf("\n}),", i) + 2; mk = true;
  }
  return { i, f, mk, l: vm.runInNewContext("(" + h.slice(i, f) + ")", { TODOS: ["@@TODOS@@"] }) };
}
const criadas = [];
for (const { licao, ...q } of lista) {
  const n = q.alternativas.length, letras = "ABCDE".slice(0, n);
  if (![1, 2, 3].includes(q.nivel) || !(q.correta >= 0 && q.correta < n) || !q.banca) throw new Error("Campo inválido: " + q.enunciado);
  if (n === 5) {
    for (const x of letras) if (!q.explicacao.includes(x + ") ")) throw new Error("Falta explicar " + x + ": " + q.enunciado);
    if (!q.explicacao.includes(letras[q.correta] + ") Certa:")) throw new Error("Explicação não bate com o gabarito: " + q.enunciado);
  } else if (n !== 2) throw new Error("Use 5 alternativas, ou Certo/Errado: " + q.enunciado);
  if (new Set(q.alternativas).size !== n) throw new Error("Alternativa repetida: " + q.enunciado);
  const a = achar(licao); let j = 1;
  while (h.includes(`"${licao}-n${j}"`)) j++;
  a.l.questoes.push({ id: `${licao}-n${j}`, ...q }); criadas.push(`${licao}-n${j}`);
  h = h.slice(0, a.i) + (a.mk ? js(a.l) : "  " + js(a.l).replace(/\n/g, "\n  ")) + h.slice(a.f);
}
fs.writeFileSync("index.html", h);
console.log(criadas.length + " questões criadas: " + criadas.join(", "));
