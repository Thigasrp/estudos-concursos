# Rodada semanal
Guia para a tarefa agendada que atualiza o site. O resultado vai para o branch `rotina-semanal`. A `main` só recebe a mudança depois do "pode publicar" do Thiago.

## O que fazer
1. Ver as datas das provas em `CONCURSOS` (no `index.html`). Priorizar as mais próximas e ignorar as que já passaram.
2. Ver em `RAIOX` o que cada banca cobra. Escolher assuntos com muita incidência e poucas questões no nível 3.
3. Escrever 20 questões inéditas, no estilo da banca. Prova anterior serve para aprender o assunto e a pegadinha; nunca copiar enunciado.
4. Procurar prova ou edital novo das bancas FCC, Avança SP, Quadrix, Vunesp e FGV. Se houver, atualizar `RAIOX` com a fonte.
5. Conferir retificações dos cinco editais e mudanças nas leis citadas em `fontes`. Corrigir a lição e a questão afetadas, dizendo qual artigo mudou.
6. Informática e IA: conferir uma novidade por semana na documentação oficial (Microsoft, Governo Digital, CERT.br).

## Regras das questões
- Usar `node ferramentas/adiciona-questoes.js arquivo.json`.
- Cinco alternativas, ou Certo/Errado para a Quadrix. `banca` começa com "Estilo".
- Explicação no formato `A) ... B) Certa: ...`, uma para cada letra, sem citar outra alternativa pela letra (o site embaralha).
- A certa não pode ser sempre a mais longa. Refazer toda conta. Conferir todo artigo de lei no texto oficial.
- Não inventar lei, prazo, banca nem ano. Sem certeza, não entra.
- Texto simples e curto, em português do Brasil. Sem HTML dentro das strings.

## Não mexer
Ids, ordem das alternativas e gabaritos antigos; `auditoria.js`; login, Firebase, chaves, ranking e tutor. Se achar erro em questão antiga, relatar e propor a correção.

## Antes de entregar
- `node auditoria.js fase4` precisa dizer APROVADO.
- Abrir as lições mudadas em 360 px e 1280 px, claro e escuro, sem erro no console nem rolagem lateral.
- Subir o número em `CACHE` no `sw.js`; atualizar totais em `README.md` e `CONTEUDOS.md`, e registrar em `CHANGELOG.md`.
