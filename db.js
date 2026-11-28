import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error(
    'DATABASE_URL não definida. Crie o arquivo .env.local a partir do .env.example.'
  );
}

// Cliente SQL via HTTP. Usado só no servidor (Server Components e Server Actions).
// Os valores interpolados no template são enviados como parâmetros ($1, $2...),
// o que evita SQL injection.
export const sql = neon(process.env.DATABASE_URL);
