# Edu Vicente Hair Studio

Site institucional premium desenvolvido em Next.js, pronto para GitHub e Vercel.

## Rodar localmente

Requisitos: Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Publicar pelo GitHub na Vercel

1. Crie um repositório vazio no GitHub.
2. Envie todo o conteúdo desta pasta para o repositório.
3. Na Vercel, clique em **Add New → Project**.
4. Importe o repositório do GitHub.
5. A Vercel reconhecerá automaticamente o framework **Next.js**.
6. Mantenha as configurações padrão e clique em **Deploy**.

Não é necessário configurar variáveis de ambiente.

## Conteúdo principal

- `app/page.tsx`: conteúdo e estrutura da página.
- `app/globals.css`: identidade visual, responsividade e animações.
- `public/images`: fotos usadas no site.
- `public/og.png`: capa de compartilhamento para WhatsApp e redes sociais.

## Atualizações rápidas

- Instagram e botões de agendamento: altere a constante `instagram` no início de `app/page.tsx`.
- Textos e serviços: altere os blocos em `app/page.tsx`.
- Cores: altere as variáveis no início de `app/globals.css`.
