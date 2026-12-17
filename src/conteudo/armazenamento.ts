import type { APIContext } from 'astro';
import { env } from 'cloudflare:workers';
import { padrao, type Conteudo } from './modelo';
import { validar } from './validacao';

const chave = 'content.json';
const tags = ['content'];

export const ler = async (): Promise<Conteudo> => {
  const objeto = await env.CONTENT.get(chave);
  if (!objeto) return padrao;

  const resultado = validar(await objeto.json().catch(() => null));
  if ('conteudo' in resultado) return resultado.conteudo;

  console.error(`${chave} is invalid, serving defaults`, resultado.erros);
  return padrao;
};

/** Reads the content for a public page and makes its response cacheable until the next save. */
export const lerParaPagina = (cache: APIContext['cache']) => {
  cache.set({ maxAge: 3600, swr: 86400, tags });
  return ler();
};

export const gravar = (conteudo: Conteudo) =>
  env.CONTENT.put(chave, JSON.stringify(conteudo), {
    httpMetadata: { contentType: 'application/json' },
  });

export const invalidar = (cache: APIContext['cache']) => cache.invalidate({ tags });
