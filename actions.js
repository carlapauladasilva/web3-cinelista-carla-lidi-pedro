'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { GENEROS, TIPOS, ANO_MINIMO, anoMaximo } from '@/lib/constantes';

/**
 * Lê e valida os campos do formulário no servidor.
 * Retorna { dados, erros, valores }:
 *  - dados: valores já convertidos, prontos para o banco
 *  - erros: objeto { campo: mensagem } (vazio se tudo OK)
 *  - valores: o que o usuário digitou, para reexibir no formulário
 */
function validarTitulo(formData) {
  const valores = {
    nome: String(formData.get('nome') ?? '').trim(),
    tipo: String(formData.get('tipo') ?? ''),
    genero: String(formData.get('genero') ?? ''),
    ano: String(formData.get('ano') ?? '').trim(),
    nota: String(formData.get('nota') ?? '').trim(),
  };

  const erros = {};

  if (!valores.nome) {
    erros.nome = 'O nome é obrigatório.';
  } else if (valores.nome.length > 150) {
    erros.nome = 'O nome pode ter no máximo 150 caracteres.';
  }

  if (!TIPOS.some((t) => t.valor === valores.tipo)) {
    erros.tipo = 'Escolha se é filme ou série.';
  }

  if (!GENEROS.includes(valores.genero)) {
    erros.genero = 'Escolha um gênero da lista.';
  }

  const ano = Number(valores.ano);
  const max = anoMaximo();
  if (!valores.ano || !Number.isInteger(ano) || ano < ANO_MINIMO || ano > max) {
    erros.ano = `Informe um ano válido entre ${ANO_MINIMO} e ${max}.`;
  }

  // aceita "8,5" ou "8.5"
  const nota = Number(valores.nota.replace(',', '.'));
  if (!valores.nota || Number.isNaN(nota) || nota < 0 || nota > 10) {
    erros.nota = 'A nota deve ser um número entre 0 e 10.';
  }

  return {
    erros,
    valores,
    dados: {
      nome: valores.nome,
      tipo: valores.tipo,
      genero: valores.genero,
      ano,
      nota: Math.round(nota * 10) / 10, // NUMERIC(3,1): uma casa decimal
    },
  };
}

function idValido(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Cria um título. Usada com useActionState no formulário. */
export async function criarTitulo(estadoAnterior, formData) {
  const { dados, erros, valores } = validarTitulo(formData);

  if (Object.keys(erros).length > 0) {
    return { erros, valores };
  }

  try {
    await sql`
      INSERT INTO titulos (nome, tipo, genero, ano, nota)
      VALUES (${dados.nome}, ${dados.tipo}, ${dados.genero}, ${dados.ano}, ${dados.nota})
    `;
  } catch (erro) {
    console.error('Erro ao criar título:', erro);
    return { erros: { geral: 'Não foi possível salvar. Tente novamente.' }, valores };
  }

  // redirect lança uma exceção interna do Next, por isso fica fora do try/catch
  revalidatePath('/');
  redirect('/');
}

/** Atualiza um título. O id chega via .bind() no formulário de edição. */
export async function atualizarTitulo(id, estadoAnterior, formData) {
  const tituloId = idValido(id);
  const { dados, erros, valores } = validarTitulo(formData);

  if (!tituloId) {
    return { erros: { geral: 'Título inválido.' }, valores };
  }
  if (Object.keys(erros).length > 0) {
    return { erros, valores };
  }

  try {
    const resultado = await sql`
      UPDATE titulos
         SET nome = ${dados.nome},
             tipo = ${dados.tipo},
             genero = ${dados.genero},
             ano = ${dados.ano},
             nota = ${dados.nota}
       WHERE id = ${tituloId}
      RETURNING id
    `;
    if (resultado.length === 0) {
      return { erros: { geral: 'Este título não existe mais.' }, valores };
    }
  } catch (erro) {
    console.error('Erro ao atualizar título:', erro);
    return { erros: { geral: 'Não foi possível salvar. Tente novamente.' }, valores };
  }

  revalidatePath('/');
  redirect('/');
}

/** Exclui um título. Recebe o id por um <input type="hidden">. */
export async function excluirTitulo(formData) {
  const id = idValido(formData.get('id'));
  if (!id) return;

  await sql`DELETE FROM titulos WHERE id = ${id}`;
  revalidatePath('/');
}

/** Marca/desmarca como assistido invertendo o valor atual no próprio SQL. */
export async function alternarAssistido(formData) {
  const id = idValido(formData.get('id'));
  if (!id) return;

  await sql`UPDATE titulos SET assistido = NOT assistido WHERE id = ${id}`;
  revalidatePath('/');
}
