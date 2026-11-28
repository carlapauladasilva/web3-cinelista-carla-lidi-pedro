# 🎬 CineLista

Mini catálogo de filmes e séries feito com **Next.js (App Router)** e **NeonDB (PostgreSQL)**.
Projeto da prova prática de **Web III** — FAETERJ Barra Mansa · Prof. Vinicius Almeida.

## 👥 Integrantes

| Nome | Matrícula | GitHub |
| --- | --- | --- |
| Carla Paula da Silva | _preencher_ | [@carlapauladasilva](https://github.com/carlapauladasilva) |
| _Nome do(a) colega_ | _preencher_ | _@usuario_ |

## 📌 Descrição

O usuário pode:

- **Listar** todos os títulos na página inicial (cards), do mais recente para o mais antigo;
- **Cadastrar** um título com nome, tipo (filme ou série), gênero, ano e nota de 0 a 10;
- **Editar** e **excluir** títulos (a exclusão pede confirmação);
- **Marcar/desmarcar** um título como assistido;
- **Filtrar** a lista por tipo: todos, filmes ou séries (`/?tipo=filme`, `/?tipo=serie`).

Toda a validação é feita **no servidor** (nas Server Actions): nome obrigatório, tipo válido,
gênero da lista, ano entre 1888 e o ano atual + 5, nota entre 0 e 10. Os erros aparecem
embaixo de cada campo e os valores digitados são mantidos.

## 🛠️ Tecnologias

- [Next.js](https://nextjs.org) 15 com App Router, em **JavaScript puro** (sem TypeScript)
- React 19 (`useActionState` e `useFormStatus` para os formulários)
- **CSS puro** em `app/globals.css` (mobile-first, sem Tailwind, Bootstrap ou libs de componentes)
- [NeonDB](https://neon.tech) (PostgreSQL serverless) com o driver `@neondatabase/serverless`
- **SQL escrito à mão**, sem ORM, com parâmetros (protege contra SQL injection)
- Git e GitHub

## 🗂️ Estrutura

```
cinelista/
├─ app/
│  ├─ layout.js                 # layout com topo e rodapé
│  ├─ page.js                   # lista + filtro (Server Component)
│  ├─ actions.js                # Server Actions: criar, editar, excluir, assistido
│  ├─ globals.css               # CSS puro
│  ├─ error.js / not-found.js   # telas de erro e 404
│  ├─ components/
│  │  ├─ CardTitulo.js          # card com botões (formulários + Server Actions)
│  │  ├─ FormTitulo.js          # formulário reutilizado em novo/editar
│  │  ├─ BotaoEnviar.js         # botão com estado "Salvando..."
│  │  └─ BotaoExcluir.js        # botão com confirmação
│  └─ titulos/
│     ├─ novo/page.js           # /titulos/novo
│     └─ [id]/editar/page.js    # /titulos/[id]/editar (rota dinâmica)
├─ lib/
│  ├─ db.js                     # conexão com o Neon
│  └─ constantes.js             # tipos, gêneros e limites de ano
├─ db/schema.sql                # script de criação da tabela
├─ .env.example                 # modelo das variáveis de ambiente
└─ README.md
```

## ▶️ Como rodar localmente

**Pré-requisitos:** Node.js 18.18 ou superior e uma conta gratuita no [Neon](https://neon.tech).

1. Clone o repositório e entre na pasta:

   ```bash
   git clone https://github.com/carlapauladasilva/web3-cinelista-nome1-nome2.git
   cd web3-cinelista-nome1-nome2
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente (veja a seção abaixo):

   ```bash
   cp .env.example .env.local
   ```

   Abra o `.env.local` e cole a connection string do Neon em `DATABASE_URL`.

4. Crie a tabela no banco (veja a seção abaixo).

5. Rode o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

6. Acesse [http://localhost:3000](http://localhost:3000).

Para gerar a versão de produção: `npm run build` e depois `npm start`.

## 🗄️ Como criar a tabela

1. Entre no painel do Neon e abra seu projeto.
2. Vá em **SQL Editor**.
3. Copie todo o conteúdo de [`db/schema.sql`](db/schema.sql), cole no editor e clique em **Run**.
4. (Opcional) O arquivo tem alguns `INSERT` comentados com dados de exemplo; descomente-os para popular a tabela.

A tabela criada:

| Coluna | Tipo | Regra |
| --- | --- | --- |
| `id` | `SERIAL` | chave primária |
| `nome` | `VARCHAR(150)` | obrigatório |
| `tipo` | `VARCHAR(10)` | `'filme'` ou `'serie'` |
| `genero` | `VARCHAR(60)` | obrigatório |
| `ano` | `INTEGER` | obrigatório |
| `nota` | `NUMERIC(3,1)` | entre 0 e 10 |
| `assistido` | `BOOLEAN` | padrão `FALSE` |
| `criado_em` | `TIMESTAMP` | padrão `NOW()` |

## 🔐 Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `DATABASE_URL` | Connection string do banco no Neon (painel do projeto → **Connect**). Ex.: `postgresql://usuario:senha@ep-xxxx.sa-east-1.aws.neon.tech/neondb?sslmode=require` |

- O arquivo `.env.local` **não é versionado** (está no `.gitignore`).
- O `.env.example` fica no repositório com o valor em branco, só como modelo.
- Se a connection string vazar, gere uma nova senha no painel do Neon.

## 🚀 Deploy

Link do deploy: _(preencher se publicar na Vercel)_

Para publicar na Vercel: importe o repositório em [vercel.com/new](https://vercel.com/new),
adicione a variável `DATABASE_URL` em **Settings → Environment Variables** e clique em **Deploy**.

## 🧠 Como funciona (resumo técnico)

- **Leitura:** `app/page.js` e `app/titulos/[id]/editar/page.js` são **Server Components** `async`
  que consultam o banco direto com `sql\`SELECT ...\``. Nada do banco vai para o navegador.
- **Escrita:** todas as alterações passam por **Server Actions** em `app/actions.js`
  (`'use server'`). Depois de gravar, `revalidatePath('/')` atualiza a lista e, no cadastro/edição,
  `redirect('/')` volta para a página inicial.
- **Validação:** `validarTitulo()` roda no servidor e devolve `{ erros, valores }`. O formulário usa
  `useActionState` para exibir as mensagens sem perder o que foi digitado.
- **Rota dinâmica:** em `/titulos/[id]/editar` o `id` vem de `params`; se não existir, a página
  chama `notFound()`. O id é passado à action com `atualizarTitulo.bind(null, id)`.
- **Filtro:** feito com o parâmetro de URL `?tipo=`, lido via `searchParams` e aplicado no `WHERE`.
