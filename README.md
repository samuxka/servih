# Landing page Servih

Aplicação React e Vite. Os produtos e as configurações do site são carregados pela API do projeto `servih-sistema`.

## Desenvolvimento

```bash
npm ci
VITE_API_URL=http://localhost:3333/api npm run dev
```

Sem `VITE_API_URL`, a aplicação usa a API hospedada da Servih. Para compilar, execute `npm run build`.

## Conteúdo

No painel administrativo, a seção **Site** permite editar slides, textos institucionais, indicadores e perguntas frequentes. Em **Produtos**, é possível cadastrar várias fotos e marcar **Ocultar preço no site**.

A API precisa estar atualizada junto com o painel e a landing. As rotas públicas são `/api/products/public` e `/api/site/public`. As configurações são salvas no MongoDB pelo Prisma.
