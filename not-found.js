import Link from 'next/link';

export default function NaoEncontrado() {
  return (
    <div className="vazio">
      <h1>Página não encontrada</h1>
      <p>O título que você procura não existe ou foi excluído.</p>
      <Link href="/" className="botao botao-primario">
        Voltar ao catálogo
      </Link>
    </div>
  );
}
