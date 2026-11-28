import Link from 'next/link';
import { sql } from '@/lib/db';
import CardTitulo from './components/CardTitulo';

// Sempre buscar dados atualizados do banco (sem cache estático).
export const dynamic = 'force-dynamic';

const FILTROS = [
  { valor: 'todos', rotulo: 'Todos' },
  { valor: 'filme', rotulo: 'Filmes' },
  { valor: 'serie', rotulo: 'Séries' },
];

// Server Component: lê os dados direto do banco, no servidor.
export default async function PaginaInicial({ searchParams }) {
  const params = await searchParams;
  const tipo = ['filme', 'serie'].includes(params?.tipo) ? params.tipo : 'todos';

  const titulos =
    tipo === 'todos'
      ? await sql`SELECT * FROM titulos ORDER BY criado_em DESC`
      : await sql`SELECT * FROM titulos WHERE tipo = ${tipo} ORDER BY criado_em DESC`;

  const assistidos = titulos.filter((t) => t.assistido).length;

  return (
    <>
      <section className="cabecalho-lista">
        <div>
          <h1>Meu catálogo</h1>
          <p className="subtitulo">
            {titulos.length} {titulos.length === 1 ? 'título' : 'títulos'} · {assistidos}{' '}
            {assistidos === 1 ? 'assistido' : 'assistidos'}
          </p>
        </div>

        <nav className="filtros" aria-label="Filtrar por tipo">
          {FILTROS.map((f) => (
            <Link
              key={f.valor}
              href={f.valor === 'todos' ? '/' : `/?tipo=${f.valor}`}
              className={`filtro ${tipo === f.valor ? 'ativo' : ''}`}
              aria-current={tipo === f.valor ? 'page' : undefined}
            >
              {f.rotulo}
            </Link>
          ))}
        </nav>
      </section>

      {titulos.length === 0 ? (
        <div className="vazio">
          <p>
            {tipo === 'todos'
              ? 'Nenhum título cadastrado ainda.'
              : `Nenhum${tipo === 'serie' ? 'a série' : ' filme'} cadastrad${tipo === 'serie' ? 'a' : 'o'}.`}
          </p>
          <Link href="/titulos/novo" className="botao botao-primario">
            Cadastrar o primeiro
          </Link>
        </div>
      ) : (
        <section className="grade">
          {titulos.map((titulo) => (
            <CardTitulo key={titulo.id} titulo={titulo} />
          ))}
        </section>
      )}
    </>
  );
}
