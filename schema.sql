-- CineLista · esquema do banco (NeonDB / PostgreSQL)
-- Execute este script no SQL Editor do Neon.

CREATE TABLE IF NOT EXISTS titulos (
  id         SERIAL PRIMARY KEY,
  nome       VARCHAR(150) NOT NULL,
  tipo       VARCHAR(10)  NOT NULL CHECK (tipo IN ('filme', 'serie')),
  genero     VARCHAR(60)  NOT NULL,
  ano        INTEGER      NOT NULL,
  nota       NUMERIC(3,1) CHECK (nota BETWEEN 0 AND 10),
  assistido  BOOLEAN      NOT NULL DEFAULT FALSE,
  criado_em  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- Dados de exemplo (opcional): descomente para popular a tabela.
-- INSERT INTO titulos (nome, tipo, genero, ano, nota, assistido) VALUES
--   ('Cidade de Deus', 'filme', 'Drama', 2002, 9.5, TRUE),
--   ('Dark', 'serie', 'Ficção científica', 2017, 9.0, FALSE),
--   ('O Auto da Compadecida', 'filme', 'Comédia', 2000, 9.2, TRUE),
--   ('Breaking Bad', 'serie', 'Drama', 2008, 9.8, FALSE);
