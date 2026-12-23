# Arquitetura
Site estático no GitHub Pages (index.html), Firebase Auth + Firestore para conta e progresso por usuário, Cloudflare Worker como proxy do tutor (chave fora do código), PWA com service worker network-first e aviso de nova versão. Sem backend próprio e sem custo. Progresso é um documento por usuário; campos novos entram com valor padrão e não apagam registros antigos.
