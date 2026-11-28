import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'CineLista',
  description: 'Mini catálogo de filmes e séries',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="topo">
          <div className="container topo-conteudo">
            <Link href="/" className="logo">
              🎬 Cine<span>Lista</span>
            </Link>
            <Link href="/titulos/novo" className="botao botao-primario">
              + Novo título
            </Link>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="rodape">
          <div className="container">FAETERJ Barra Mansa · Web III</div>
        </footer>
      </body>
    </html>
  );
}
