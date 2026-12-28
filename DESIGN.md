# Estudos Concursos — Design System

Produto educacional sóbrio, sem aparência de template: tinta, superfície e um único destaque azul. Sem gradientes decorativos, glassmorphism, neon, emojis na interface ou títulos exagerados.

## Tipografia
Inter ou IBM Plex Sans. Título principal 24–28px, seção 18–20px, subtítulo 16px, texto 14–16px, auxiliar 12–13px. Pesos 400, 500 e 600.

## Paleta
Claro: fundo #F6F7F9, superfície/sidebar #FFFFFF, bordas #E2E6EA, texto #17202A, secundário #596675, destaque #2563EB.
Escuro: fundo #101214, sidebar #14171A, superfície #191D21, elevada #20252A, bordas #2B3137, texto #F1F3F5, secundário #A2ABB5, destaque #3B82F6, sucesso #22C55E, atenção #F59E0B, erro #EF4444.
Tema claro, escuro ou automático conforme o sistema, salvo no aparelho.

## Componentes
Raio 6–8px, botões 36–44px, ícones de linha 16–20px, espaçamento em múltiplos de 4px, sombras discretas, transições de 150–200ms, estados hover/focus/disabled visíveis e foco de teclado evidente. Respeitar prefers-reduced-motion.

## Estrutura
Sidebar de 232px recolhível para 64px com grupos Estudos, Acompanhamento e Sistema, perfil na parte inferior e contador de pedidos pendentes em Administração. Cabeçalho de 60px com página atual, busca global, sincronização, tema e menu do usuário. Visão geral funcional: continuar estudando, resumo, plano de hoje, meus concursos e revisões pendentes, sempre com dados reais. Lição com leitura de até 780px, fonte ajustável, modo foco e áudio organizado. Mobile com navegação inferior e áreas seguras. PWA instalável.

## Lição (dez/2026)
- Blocos com função própria: linguagem simples (azul claro), contraexemplo e pegadinha (âmbar claro), macete (verde claro), checagem rápida (borda tracejada, resposta escondida), exemplo (passos numerados e resposta em faixa).
- Correção em lista, uma linha por alternativa, com a certa destacada.
- Cartão-resposta: elemento de identidade do site. Uma linha por questão, bolhas de A a E (ou C/E), verde para acerto, vermelho para erro e contorno verde no gabarito. Cada linha leva à questão. Na lateral em telas largas; recolhível acima dos exercícios no celular.
- Tabela no celular: cada célula recebe `data-rotulo` com o nome da coluna.
