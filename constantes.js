// Valores compartilhados entre o formulário (cliente) e a validação (servidor).

export const TIPOS = [
  { valor: 'filme', rotulo: 'Filme' },
  { valor: 'serie', rotulo: 'Série' },
];

export const GENEROS = [
  'Ação',
  'Animação',
  'Aventura',
  'Comédia',
  'Documentário',
  'Drama',
  'Fantasia',
  'Ficção científica',
  'Romance',
  'Suspense',
  'Terror',
  'Outro',
];

// 1888 = ano do filme mais antigo preservado (Roundhay Garden Scene).
export const ANO_MINIMO = 1888;
export const anoMaximo = () => new Date().getFullYear() + 5;
