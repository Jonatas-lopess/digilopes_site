import type { APIRoute } from 'astro';
import { gravar, invalidar } from '../../../conteudo/armazenamento';
import { validar } from '../../../conteudo/validacao';

export const prerender = false;

const recusar = (...erros: string[]) => Response.json({ erros }, { status: 400 });

export const PUT: APIRoute = async ({ request, cache }) => {
  if (!request.headers.get('Content-Type')?.startsWith('application/json'))
    return recusar('Envie os dados em JSON.');

  const entrada: unknown = await request.json().catch(() => undefined);
  if (entrada === undefined) return recusar('Os dados enviados não são um JSON válido.');

  const resultado = validar(entrada);
  if ('erros' in resultado) return recusar(...resultado.erros);

  await gravar(resultado.conteudo);

  const aviso = await invalidar(cache).then(
    () => undefined,
    (erro) => {
      console.error('Cache invalidation failed', erro);
      return 'O conteúdo foi salvo, mas o site pode levar até uma hora para mostrar a mudança.';
    },
  );

  return Response.json({ conteudo: resultado.conteudo, aviso });
};
