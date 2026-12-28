# Revisão ortográfica — Tarefa A (lista antes de alterar)

Branch conferida antes do trabalho: `melhoria-licoes` (sem troca de branch, nada para `main`, sem publicação, sem Fase 4).
Fonte normativa: `acordo_ortografico.pdf`, só páginas 15 a 32 do arquivo (Bases I a XXI do Acordo de 1990).
Grafia brasileira aplicada (ex.: tônico/tônica, fato, setor). O PDF não foi usado como fonte para concordância, regência ou pontuação.

## Método e escopo varrido

- Conteúdo textual do `index.html` entre `MATERIAS`/`CONCURSOS` e `TRILHAS` (linhas 1097–9697 na versão revisada):
  lições, questões, alternativas, explicações, `PROFESSOR_EXTRA`, `DESAFIO`, textos densos e textos visíveis adjacentes do mesmo bloco (plano/rotina/trilhas).
- Busca sistemática por padrões do acordo antigo: trema (ü); ditongos abertos éi/éu/ói acentuados; hiato com ôo/êe;
  acento diferencial (pára, péla/pélo, pêlo, pólo, fôrma, pêra, côr, dêmos); grafias idéia/assembléia/vôo/heroi e afins;
  consoantes mudas e grafias portuguesas europeias (facto, acção, óptimo, adopção, baptismo, Egipto, exacto, objecto, projecto, acto, carácter, húmido, tónico etc.);
  hífen em prefixos/compostos (inventário completo das formas hifenizadas do conteúdo) e prefixos separados indevidamente.
- Extração do vocabulário das strings de conteúdo (9.530 formas distintas) e leitura forma a forma, mais colisões
  acentuado × sem acento, terminações que normalmente exigem acento (-ável/-ível, -ência/-ância, -ário/-ório, -ico/-ica,
  -ção/-são sem til, oxítonas em -em/-ens, proparoxítonas por terminação), lista de erros comuns, ç antes de e/i,
  palavra duplicada e espaço/pontuação. Trechos das lições de Português e dos desafios lidos em contexto para separar
  erro proposital/exemplo/alternativa errada de erro real.
- Não foram tocados: ids, código, SQL, siglas, nomes próprios, termos em inglês, login/Firebase/ranking/tutor/Worker/chaves/visual e `auditoria.js`.
  Nenhuma ordem/quantidade de alternativas nem índice de correta foi alterado (a única correção não é em questão).

## Correções confirmadas (alterar só o que está aqui)

| Id | Trecho atual | Correção proposta | Base/fonte |
|---|---|---|---|
| `s13m3` (item do `PLANO`, linha 8325) | "Relêr resumos finais das lições da prova escolhida" | "Reler resumos finais das lições da prova escolhida" | Base VIII: oxítona terminada em -r não recebe acento (acentuam-se oxítonas em -a/-e/-o, -em/-ens e ditongos abertos -éi/-éu/-ói). O acento circunflexo de "relê" é da forma conjugada (Base VIII, 2, a), não do infinitivo "reler". |

Observação de escopo: `s13m3` é texto visível do plano de estudos, não lição/questão/explicação. Foi incluído por ser
conteúdo textual do `index.html` varrido e erro confirmado; é uma palavra só e facilmente reversível se o escopo for
entendido de forma estrita. Nas lições/questões/explicações propriamente ditas, nenhuma correção ortográfica real foi
confirmada: os padrões do acordo antigo encontrados são todos propositais (seção abaixo) e as grafias novas já estão aplicadas.

Nenhuma correção em alternativa de questão, portanto nenhum efeito em tamanho de alternativa nem em gabarito mais longo.

## Itens da Tarefa B encontrados — anotados, NÃO alterados aqui

- "despersonalização" — questão de burnout em `cet2-psicologia` (linha 8841, explicação da alternativa B). Item da Tarefa B, não alterado aqui.
- `pt-ortografia-acentuacao-desafio2` — questão do "pôde/pode" em `DESAFIO["pt-ortografia-acentuacao"]` (linha 9554). Item da Tarefa B, não alterado aqui.
- Seção 1, "fa-CIL-men-te" — `pt-ortografia-acentuacao`, seção "1. Primeiro ache a sílaba forte (tônica)" (linha 1360). Item da Tarefa B, não alterado aqui.
- `pt-ort-q4` — alternativas "cafe / facil / lampada / heroi / pais (nação)" (linhas 1444–1455). Item da Tarefa B, não alterado aqui.
- "filtro de mangas" — `cet2-ambiental-engenharia` (linhas 8881, 8892 e 8896). Item da Tarefa B, não alterado aqui.

A lição `pt-ortografia-acentuacao` não foi completada (Tarefa C); fora os itens B acima, nenhum erro ortográfico real foi confirmado nela.

## Ocorrências examinadas e mantidas por serem propositais (resumo)

- `pt-ortografia-acentuacao`, seção 2 (linha 1371): "idéia" citada como grafia antiga errada hoje; ditongos éi/éu/ói e exemplos herói/céu/dói corretos.
- `pt-ortografia-acentuacao`, exemplo resolvido (linhas 1384–1388): idéia, saude, heroi, facil como alternativas erradas comentadas.
- `pt-ortografia-acentuacao`, pegadinha (linha 1393): idéia, vôo, assembléia citados como grafia antiga; ideia/voo/assembleia/leem/veem como formas atuais.
- `pt-ort-q1` (linhas 1403–1412): idéia, heroi, saude, vôo nas alternativas erradas; explicação cita as formas corretas.
- `pt-ort-q3` (linhas 1431–1440): mal/mau e há/a errados nas alternativas erradas, comentados na explicação.
- `PROFESSOR_EXTRA["pt-ortografia-acentuacao"]` (linha 9507): idéia, vôo citados como grafia antiga.
- `pt-ortografia-acentuacao-desafio1` (linha 9553): excessão, previlégio, beneficiente nas alternativas erradas e citadas na explicação; correta com exceção/privilégio/beneficente.
- Frases erradas de outras lições/desafios de Português, sempre como contraexemplo, alternativa errada ou erro comentado:
  crase ("à partir de", "à pé", "chegamos à uma conclusão", "de segunda à sexta" — linhas 1489, 9508, 9556), porquês,
  "entre eu e você", "para mim fazer", "se eu ver", "quando ele pôr", "fazem dois anos", "não disseram-me",
  "preferir X do que Y", "se eu fazer" e afins nas lições de crase/classes/verbos/concordância/regência e nos respectivos desafios.

## Ocorrências examinadas e mantidas por estarem corretas (resumo)

- Sem trema, conforme Base XIV: linguiça, sequência(s), frequência, tranquila, consequência(s).
- Ditongo aberto em paroxítona sem acento, Base IX, 3: ideia(s), assembleia, europeia, jiboia, troia, prosopopeia;
  com acento em oxítona, Base VIII, 1, d: herói, céu, papéis, painéis, aluguéis, réu, constrói, destrói, corrói.
- Hiato/vogal dobrada sem acento, Base IX, 7–8: voo, leem, veem; hiato com i/u acentuado, Base X, 1: saúde, país, baú, egoísta, saída, ruína;
  após ditongo sem acento, Base X, 4: feiura, bocaiuva.
- Acento diferencial abolido, Base IX, 9: polo, forma (sem fôrma; a forma com circunflexo é só facultativa, Base IX, 6, b, e não aparece);
  mantidos os diferenciais obrigatórios, Base IX, 5, c e 6, a: têm, vêm, pôde (e pôr, Base VIII, 3).
- Consoantes pronunciadas mantidas, Base IV, 1, a: recepção, concepção, aritmética, apto, pacto;
  grafia brasileira sem consoante muda: fato(s), setor(es), exato, objeto(s), projeto(s), ato(s), ação/ações, ótimo/ótima, tônico/tônica, caráter, anistia.
- Hífen: sem hífen por aglutinação, Base XVI, 2: infraestrutura, microempresa(s), microrganismos, contraexemplo, cooperar/cooperação, coordenar;
  com hífen mantido: pré-constituída, pré-preenchida, pré-qualificação, pós-EC, pós-reforma, Pró-Gestão (Base XVI, 1, f),
  vice-presidente (Base XVI, 1, e), bem-estar, bem-intencionado, bem-sucedida (Base XV, 4), meia-noite, guarda-chuva,
  matéria-prima, placa-mãe, salário-maternidade, auxílio-alimentação/doença, vale-alimentação/refeição e compostos por justaposição (Base XV, 1).
  Não há anti-/micro-/infra-/auto-/semi-/contra- hifenizados indevidamente no conteúdo (micro-ondas, citado como padrão de busca, nem aparece;
  se aparecesse, a Base XVI, 1, b mantém o hífen: micro-onda).
- Homógrafas examinadas em contexto e corretas: secretaria (órgão) × secretária (pessoa); referencia, continua, pratica, publica,
  copia, denuncia, divida, critica, evidencia, gerencia, valida, contraria como formas verbais; pais (parents, lição de inglês);
  marco (Marco Legal); "so" de SO2, "cha" de CHA e "ca" de CA-50/CA-60 (siglas/símbolos); arrecadacao só em SQL, ids sem acento só em ids/chaves/URLs.

## Não consegui confirmar (não alterado)

A busca web pelo VOLP da ABL não retornou verbete direto consultável para as palavras abaixo; sem confirmação por Base/VOLP, nada foi alterado nelas:

- "malformada" — `cet2-ti-sistemas`, questão do código HTTP 403 (linha 8952, alternativa e explicação). Termo técnico usual
  ("requisição malformada"); não confirmado no VOLP nesta busca, mantido.
- "recenticidade" — `cet2-psicologia`, seção 2 (linha 8826, "erro de halo, leniência e recenticidade"). Termo usado em
  avaliação de desempenho; não confirmado no VOLP nesta busca, mantido.
- "chaveia" — `cet2-eletronica`, seção 2 e fechamento (linhas 8657 e 8668, "transistor amplifica e chaveia"). Termo técnico
  de eletrônica; não confirmado no VOLP nesta busca, mantido.
- "fiscalizatório" (linhas 9162 e 9178) e "autoexecutoriedade" (7 ocorrências) — termos jurídicos usuais no material;
  não confirmados no VOLP nesta busca, mantidos.
- "sub-rede/sub-redes" — `cet2-ti-redes` (linhas 8904–8923). A Base XVI não lista expressamente sub- + r; hífen mantido como está.
- Compostos ocasionais como "funcionário-dias", "frase-senha", "lição-mapa", "questão-assinatura" — mantidos pela
  Base XV, 1 e 7 (justaposição/encadeamento), sem confirmação palavra a palavra no VOLP.
