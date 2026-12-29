# Estudos Concursos

Plataforma gratuita de estudos para concursos públicos brasileiros, feita para quem estuda com pouco tempo, pouco dinheiro e, muitas vezes, dificuldade em alguma matéria — sem precisar pagar cursinho para começar.

**Site no ar:** https://thigasrp.github.io/estudos-concursos/

## Qual é o intuito

Este projeto nasceu de uma necessidade real: um concurseiro de Ribeirão Preto/SP, inscrito em vários concursos ao mesmo tempo, precisava de um lugar único para estudar com material didático de verdade, exercícios corrigidos, simulados que mostrassem onde ele estava errando e um tutor para tirar dúvida na hora — tudo de graça, no celular e no computador, com o progresso salvo na conta.

A ideia não é substituir o edital nem prometer aprovação. É dar estrutura de estudo de qualidade para quem não pode pagar por isso:

- lições explicadas passo a passo, como um professor paciente explicaria;
- exercícios no estilo das bancas, com correção e explicação de cada alternativa;
- diagnóstico honesto dos pontos fracos, com um caminho de reforço;
- acessibilidade de verdade: leitura em voz alta, uso no celular, instalação como aplicativo e funcionamento offline das lições já acessadas.

O material é de treino, gerado e revisado com ajuda de IA a partir dos editais e de provas anteriores. **Sempre confira o edital oficial da banca** para datas, conteúdo programático, regras e gabaritos.

## Concursos e trilhas atuais

O site organiza o estudo por **concurso** e, dentro de cada concurso, por **cargo**. Ao abrir um concurso, a pessoa escolhe o cargo que vai prestar (ou uma visão geral com as matérias comuns) e a escolha fica salva na conta.

Editais com trilha hoje:

| Concurso | Banca | Trilhas |
|---|---|---|
| CETESB | FCC | 13 cargos |
| SERTPREV (Instituto Municipal de Previdência de Sertãozinho/SP) | Avança SP | 2 cargos |
| Coren-SP | Quadrix | 9 cargos |
| Câmara Municipal de Sertãozinho/SP | Vunesp | 5 cargos |
| Receita Federal (Analista-Tributário e Auditor-Fiscal) | FGV | 2 cargos |

São **31 trilhas selecionáveis, 107 lições e 1005 exercícios**, cobrindo Português, Matemática/Raciocínio Lógico, Informática e Conhecimentos Específicos de cada cargo. As trilhas dos cargos principais são completas; as dos demais cargos são introdutórias nos conhecimentos específicos e vão sendo aprofundadas com o tempo.

Novos concursos entram sob demanda, pelo sistema de pedidos explicado abaixo — qualidade antes de quantidade.

## O que o site faz

### Estudo
- **Lições nível professor**: explicação didática, exemplos resolvidos comentados, macetes de banca, pegadinhas clássicas e resumo ao final.
- **Exercícios corrigidos na hora**, com explicação de por que cada alternativa está certa ou errada.
- **Reforço de Matemática do zero**: trilha própria para quem tem dificuldade, cobrindo leitura do enunciado (reconhecer que tipo de conta é), frações, porcentagem, regra de três, Bhaskara, conversão de unidades, área (m²) e volume (m³).
- **Plano de estudos** até as provas, organizado por semanas.

### Simulados e diagnóstico
- Simulados cronometrados no estilo da banca do concurso escolhido.
- **Diagnóstico por matéria e tema** ao final: mostra onde a pessoa está forte, onde está fraca e em que ordem estudar, com links diretos para as lições de cada tema fraco.
- Painel de desempenho com histórico salvo na conta.

### Tutor de IA
- Painel **"Perguntar ao tutor"** dentro de cada lição: a dúvida vai junto com o trecho da lição, e o tutor explica passo a passo, dá exemplo novo, cria exercícios de treino e monta mini-simulado dos temas fracos.
- **Tutor de reforço pelo perfil**: a partir do desempenho nos exercícios e simulados, monta plano de 7 dias, mini-aulas e exercícios novos focados nos pontos fracos do aluno.
- O tutor funciona para qualquer pessoa logada, sem precisar de chave própria (ver "Como o tutor funciona" abaixo). Quem preferir pode usar a própria chave gratuita do OpenRouter, guardada só no próprio aparelho.
- Todo material do tutor é marcado como treino gerado por IA. Confira sempre a lição e a fonte oficial.

### Conta e progresso
- Cadastro com nome, e-mail e senha, com recuperação de senha por e-mail.
- Progresso, cargo escolhido, desempenho, preferências de voz e material do tutor **salvos na nuvem** e sincronizados em qualquer aparelho: começou no celular, continua no computador.

### Pedir um concurso novo
- Aba **"Pedir"**: qualquer pessoa logada pode solicitar a trilha de um concurso novo — cargo específico, visão geral ou todas as vagas do edital — informando órgão, banca e observações.
- Aba **"Admin"**, visível apenas para a conta administradora: lista todos os pedidos e permite mudar o status de cada um (novo, em análise, aprovado, adicionado, recusado).
- Pedido não é promessa de prazo: cada trilha nova é montada a partir do edital vigente e de provas anteriores, com verificação antes de publicar.

### Leitura em voz alta
- Botão **"Ouvir a lição"** com player compacto em barrinha fixa: play, pause, voltar/avançar trecho e velocidade, sem ocupar a tela.
- O site escolhe automaticamente a **voz mais natural em português** disponível no aparelho (por exemplo, Francisca/Antonio Natural no Microsoft Edge, Google português do Brasil no Chrome/Android, Luciana aprimorada no iPhone).
- Botão **"Voz"** para ver todas as vozes em português do aparelho, testar cada uma e ajustar velocidade e tom. A escolha fica salva na conta.
- Se a voz natural (que no Edge é online) ficar muda — por exemplo, em rede de empresa que bloqueia o serviço — o site troca sozinho para uma voz instalada no aparelho e avisa na tela.

### Aplicativo instalável (PWA)
- Botão **"Instalar app"** para instalar no Android, iPhone, iPad e computador, com ícone próprio na tela inicial.
- Depois do primeiro acesso, as lições ficam disponíveis **offline**. Login, sincronização e tutor precisam de internet.
- Layout pensado primeiro para o celular, com páginas separadas; no computador, menu lateral recolhível/expansível.

## Como usar

1. Abra https://thigasrp.github.io/estudos-concursos/
2. Crie sua conta com nome, e-mail e uma senha própria para este site.
3. Escolha o concurso e o cargo que você vai prestar.
4. Estude pelas lições, faça os exercícios e ouça a lição se preferir estudar sem ler a tela.
5. Faça simulados para descobrir seus pontos fracos e siga a ordem de estudo do diagnóstico.
6. Travou em alguma parte? Pergunte ao tutor dentro da própria lição.
7. Seu concurso não está aqui? Peça na aba "Pedir".

## Como funciona por dentro

O site é **estático e gratuito de hospedar**: um único `index.html` publicado no GitHub Pages, sem servidor próprio e sem custo mensal. Os serviços externos usados são todos em planos gratuitos:

| Peça | Serviço | Para quê |
|---|---|---|
| Site | GitHub Pages | Hospedar a página pública |
| Conta e progresso | Firebase Authentication + Firestore (plano Spark, gratuito) | Login por e-mail/senha e dados de cada aluno |
| Tutor de IA | Cloudflare Workers (plano gratuito) + OpenRouter (modelos gratuitos) | Responder dúvidas sem expor chave no código |
| Voz | Voz do próprio aparelho (Web Speech API) | Ler as lições sem custo |

### Arquivos deste repositório

- `index.html` — o site inteiro (páginas, lições, exercícios, simulados, tutor, voz).
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — instalação como aplicativo (PWA) e cache offline das lições.
- `cloudflare-worker-tutor.js` — código do servidorzinho do tutor publicado no Cloudflare (referência; a chave não fica neste arquivo).
- `README.md` — este documento.

### Conta, dados e privacidade

- A senha é guardada pelo Google (Firebase Authentication), criptografada do lado deles. O site nunca vê nem armazena a senha.
- No Firestore, as regras garantem que **cada pessoa só lê e escreve os próprios dados** (`users/{uid}`). Um aluno não vê o progresso nem o e-mail de outro.
- Os pedidos de trilha (`studyRequests`) só podem ser criados pela própria pessoa logada e só podem ser lidos/alterados pela conta administradora.
- Para o tutor, vão apenas a pergunta e o trecho da lição. Senha e e-mail não são enviados.
- Use uma senha que você não usa em outros sites, principalmente diferente da senha do seu e-mail.

### Como o tutor funciona

A chave do OpenRouter **não fica no código público**. Ela fica guardada como segredo no Cloudflare, e o site conversa com um pequeno Worker (`estudos-concursos-tutor`) que:

- só aceita pedidos vindos do endereço oficial do site;
- só usa **modelos gratuitos** do OpenRouter, tentando o próximo da lista se um estiver ocupado;
- limita o tamanho da pergunta e da resposta;
- instrui o modelo a explicar como professor brasileiro de concursos e a avisar que o material é de treino gerado por IA.

Como os modelos são gratuitos, a resposta pode levar de alguns segundos a cerca de dois minutos em horário movimentado. Redes de empresa podem bloquear o endereço do Worker; nesse caso o tutor funciona pelo celular ou em casa, e o restante do site funciona normalmente.

## Como manter e atualizar

- **Nova versão do site**: editar o `index.html`, subir a versão do cache em `sw.js` (para o celular baixar a versão nova) e publicar neste repositório. O GitHub Pages atualiza o mesmo endereço.
- **Nova trilha de concurso**: montar a partir do edital oficial vigente e de provas anteriores da banca, adicionar as lições/exercícios ao `index.html` e marcar o pedido como "adicionado" no Admin.
- **Modelos do tutor**: modelos gratuitos do OpenRouter entram e saem do catálogo com frequência. Se o tutor parar de responder, conferir a lista atual de modelos `:free` e atualizar `FREE_MODELS` no Worker (e neste repositório, no `cloudflare-worker-tutor.js`).
- **Chave do tutor**: fica como segredo `OPENROUTER_API_KEY` nas configurações do Worker no Cloudflare. Nunca colar a chave no código, em commit ou em conversa.

## Limitações honestas

- O material é de treino, gerado e revisado com ajuda de IA: pode conter erros. O edital oficial e as fontes oficiais são a referência final.
- Trilhas de cargos secundários são introdutórias nos conhecimentos específicos.
- O tutor depende de modelos gratuitos: pode demorar, estar ocupado ou ser bloqueado por rede de empresa.
- A qualidade da voz depende das vozes instaladas no aparelho de cada pessoa.
- Não há garantia de aprovação, de prazo para novas trilhas nem de disponibilidade contínua dos serviços gratuitos usados.

## Quer participar e ajudar?

Toda ajuda é bem-vinda: revisar conteúdo, apontar erro em lição ou exercício, sugerir concurso novo, melhorar o código ou testar o site em aparelhos diferentes. Os canais são estes:

- **Pedir um concurso ou trilha nova**: pela aba **"Pedir"** dentro do próprio site, com sua conta logada. É o canal principal para pedidos de conteúdo, e cada pedido pode ser acompanhado pelo status.
- **Apontar erro, sugerir melhoria ou oferecer ajuda**: abra uma **Issue** neste repositório, em https://github.com/Thigasrp/estudos-concursos/issues — descreva o que você encontrou ou o que quer fazer, e, se for erro de conteúdo, diga o concurso, o cargo, a lição ou a questão. Se tiver a fonte oficial (edital, gabarito, lei), cole o link: isso acelera muito a correção.
- **Contribuir com código ou conteúdo**: faça um fork do repositório, monte sua alteração e abra um **Pull Request** explicando o que mudou e por quê. Alterações de conteúdo devem seguir o edital vigente e citar a fonte.
- **Testar e dar retorno**: use o site no seu celular e computador e conte na Issue o que travou, o que ficou confuso e o que funcionou bem. Print da tela ajuda demais.

Não envie senha, chave de API nem dados pessoais por Issue ou Pull Request: esses canais são públicos. Dúvida sobre sua conta ou seus dados também vai pela Issue, sem expor informações sensíveis, e o administrador responde por lá.

## Licença e uso

Projeto pessoal, público para estudo. Se você encontrou este repositório e quer estudar, o caminho é o site: https://thigasrp.github.io/estudos-concursos/ — crie sua conta, escolha seu concurso e bons estudos.
