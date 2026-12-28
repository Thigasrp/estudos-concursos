// Uso: node auditoria.js base    -> rodar UMA vez, antes de qualquer mudança
//      node auditoria.js fase1   -> ou fase2, fase3, fase4 (cada fase inclui as anteriores)
const fs = require("fs"), vm = require("vm");
const modo = process.argv[2] || "fase1", BASE = "auditoria-base.json";
const fase = Number((modo.match(/^fase([1-4])$/) || [])[1] || 0);
if (modo !== "base" && !fase) { console.error("Modo inválido: use base, fase1, fase2, fase3 ou fase4."); process.exit(2); }
const LICOES_MODELO = ["pt-crase"];
const LICOES_FASE4 = ["pt-interpretacao", "pt-concordancia", "pt-regencia-colocacao", "pt-pontuacao",
  "mat-razao-regra3", "mat-porcentagem-juros", "mat-logica", "info-excel"];
const erros = [], html = fs.readFileSync("index.html", "utf8");
const exige = (ok, msg) => { if (!ok) erros.push(msg); };

// 1. Sintaxe de todos os scripts embutidos
[...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
  if (/type="(application\/|module)/.test(m[1])) return;
  try { new vm.Script(m[2]); } catch (e) { exige(false, "Sintaxe no script " + (i + 1) + ": " + e.message); }
  exige(!/\(\?<[=!]/.test(m[2]), "Regex lookbehind no script " + (i + 1) + " (quebra Safari antigo)");
});

// 2. Carrega as lições como o site carrega (já com as alternativas embaralhadas)
const ini = html.indexOf("const MATERIAS = {"), fim = html.indexOf("</script>", ini);
const ctx = vm.createContext({ console });
vm.runInContext("var progress={completed:{}};" + html.slice(ini, fim) + ";globalThis.__s=JSON.stringify({L:LICOES,T:TRILHAS,P:PLANO});", ctx);
const { L, T, P } = JSON.parse(ctx.__s);
const Q = L.flatMap(l => l.questoes.map(q => ({ ...q, licao: l.id })));
const multi = Q.filter(q => q.alternativas.length >= 4);

if (modo === "base") {
  if (fs.existsSync(BASE)) { console.error(BASE + " já existe. Não regrave."); process.exit(2); }
  const base = { licoes: L.map(l => l.id), questoes: {}, alvos: {} };
  Q.forEach(q => { base.questoes[q.id] = { correta: q.correta, n: q.alternativas.length, alternativas: q.alternativas }; });
  multi.forEach(q => { base.alvos[q.id] = q.correta; });
  fs.writeFileSync(BASE, JSON.stringify(base));
  fs.writeFileSync("alvos-legado.txt", "const ALVOS_LEGADO = " + JSON.stringify(base.alvos) + ";\n");
  console.log("Base gravada:", L.length, "lições,", Q.length, "questões,", multi.length, "de múltipla escolha.");
  process.exit(erros.length ? 1 : 0);
}

// 3. Nada antigo sumiu nem mudou de posição
const base = JSON.parse(fs.readFileSync(BASE, "utf8"));
const idsL = L.map(l => l.id), idsQ = Q.map(q => q.id), porId = Object.fromEntries(Q.map(q => [q.id, q]));
exige(new Set(idsL).size === idsL.length, "Há id de lição repetido");
exige(new Set(idsQ).size === idsQ.length, "Há id de questão repetido");
base.licoes.forEach(id => exige(idsL.includes(id), "Lição sumiu: " + id));
Object.entries(base.questoes).forEach(([id, b]) => {
  const q = porId[id];
  if (!q) return exige(false, "Questão sumiu: " + id);
  exige(q.alternativas.length === b.n, id + ": mudou o número de alternativas");
  exige(q.correta === b.correta, id + ": o gabarito mudou de letra");
  b.alternativas.forEach((a, i) => { const j = q.alternativas.indexOf(a); exige(j < 0 || j === i, id + ": alternativa mudou de posição"); });
});
T.forEach(t => t.licoes.forEach(id => exige(idsL.includes(id), "Trilha " + t.id + " aponta para lição inexistente: " + id)));
P.forEach(s => (s.metas || []).forEach(m => m.licaoId && exige(idsL.includes(m.licaoId), "Plano aponta para lição inexistente: " + m.licaoId)));
Q.forEach(q => {
  exige(Number.isInteger(q.correta) && q.correta >= 0 && q.correta < q.alternativas.length, q.id + ": índice do gabarito inválido");
  exige(new Set(q.alternativas).size === q.alternativas.length, q.id + ": alternativas repetidas");
});
L.forEach(l => l.secoes.forEach(s => s.paragrafos.forEach(p => exige(typeof p === "string", l.id + ": parágrafo não é texto em '" + s.titulo + "'"))));

// 4. Explicações: um comentário por alternativa, sem agrupar letras
multi.forEach(q => {
  const partes = q.explicacao.split(/(?=(?:^| )[A-E]\) )/).map(x => x.trim()).filter(Boolean);
  const ok = partes.length === q.alternativas.length && partes.every((p, i) => p.startsWith("ABCDE"[i] + ") "));
  exige(ok, q.id + ": explicação sem um comentário para cada letra");
  exige(!/\b[A-E]\/[A-E]\b/.test(q.explicacao), q.id + ": explicação agrupa letras (A/B)");
});

// 5. Gabarito denunciado pelo tamanho
const maisLonga = q => { const t = q.alternativas.map(a => a.length), m = Math.max(...t); return t[q.correta] === m && t.filter(x => x === m).length === 1; };
const longas = multi.filter(maisLonga).length;
if (fase >= 2) {
  exige(longas / multi.length <= 0.30, "Correta é a mais longa em " + longas + "/" + multi.length + " (máximo 30%)");
  L.forEach(l => { const m = l.questoes.filter(q => q.alternativas.length >= 4), n = m.filter(maisLonga).length;
    if (m.length) exige(n / m.length <= 0.5, l.id + ": correta é a mais longa em " + n + "/" + m.length); });
  // 6. Parágrafo idêntico em mais de uma lição
  const vistos = {};
  L.forEach(l => l.secoes.forEach(s => s.paragrafos.forEach(p => (vistos[p] = vistos[p] || new Set()).add(l.id))));
  Object.entries(vistos).filter(([, s]) => s.size > 1).forEach(([p, s]) => exige(false, "Parágrafo repetido em " + s.size + " lições: " + String(p).slice(0, 70)));
}

// 7. Lições aprofundadas
const alvo = fase >= 4 ? LICOES_MODELO.concat(LICOES_FASE4) : fase >= 3 ? LICOES_MODELO : [];
alvo.forEach(id => {
  const l = L.find(x => x.id === id); if (!l) return;
  const ex = l.exemplos || [], conc = l.secoes.filter(s => s.tipo === "conceito");
  exige(ex.length >= 3, id + ": tem " + ex.length + " exemplos (mínimo 3)");
  exige(l.questoes.length >= 12, id + ": tem " + l.questoes.length + " questões (mínimo 12)");
  exige(conc.length >= 3, id + ": tem " + conc.length + " seções tipo 'conceito' (mínimo 3)");
  conc.forEach(s => ["simples", "contraexemplo", "checagem"].forEach(c => exige(s[c], id + " / " + s.titulo + ": falta " + c)));
  exige((l.fontes || []).length >= 1 && l.fontes.every(f => /^https:\/\//.test(f.url) && f.conferidoEm), id + ": fontes sem link https ou sem data de conferência");
  l.questoes.filter(q => !base.questoes[q.id]).forEach(q => exige([1, 2, 3].includes(q.nivel), q.id + ": falta nivel 1, 2 ou 3"));
});

console.log(L.length + " lições, " + Q.length + " questões, correta mais longa em " + longas + "/" + multi.length + " (" + Math.round(100 * longas / multi.length) + "%)");
console.log(erros.length ? "REPROVADO: " + erros.length + " problema(s)\n- " + erros.join("\n- ") : "APROVADO na " + modo);
process.exit(erros.length ? 1 : 0);
