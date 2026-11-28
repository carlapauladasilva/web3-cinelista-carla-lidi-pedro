'use client';

// Exibido quando algo falha no servidor (ex.: banco fora do ar ou DATABASE_URL errada).
export default function Erro({ reset }) {
  return (
    <div className="vazio">
      <h1>Algo deu errado</h1>
      <p>Não foi possível carregar os dados. Verifique a conexão com o banco.</p>
      <button type="button" className="botao botao-primario" onClick={() => reset()}>
        Tentar novamente
      </button>
    </div>
  );
}
