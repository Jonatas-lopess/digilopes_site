import { defineMiddleware } from 'astro:middleware';
import { caminhoProtegido, temAcesso } from './admin/acesso';

const semCache = (resposta: Response) => {
  const copia = new Response(resposta.body, resposta);
  copia.headers.set('Cache-Control', 'no-store');
  copia.headers.set('Cloudflare-CDN-Cache-Control', 'no-store');
  return copia;
};

const recusar = (mensagem: string) => semCache(new Response(mensagem, { status: 403 }));

export const onRequest = defineMiddleware(async ({ request, url, routePattern, isPrerendered }, next) => {
  if (isPrerendered) return next();

  const protegido = [new URL(request.url).pathname, url.pathname, routePattern].some(caminhoProtegido);
  if (!protegido) return next();

  if (!import.meta.env.DEV && !(await temAcesso(request))) return recusar('Acesso negado.');

  const leitura = request.method === 'GET' || request.method === 'HEAD';
  if (!leitura && request.headers.get('Origin') !== url.origin) return recusar('Origem não permitida.');

  return semCache(await next());
});
