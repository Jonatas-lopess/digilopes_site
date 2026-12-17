import { env } from 'cloudflare:workers';
import { createRemoteJWKSet, jwtVerify } from 'jose';

const decodificar = (caminho: string): string => {
  try {
    const decodificado = decodeURIComponent(caminho);
    return decodificado === caminho ? caminho : decodificar(decodificado);
  } catch {
    return caminho;
  }
};

/** True for `/admin*` and `/api/admin*`, however the path is cased, encoded or slashed. */
export const caminhoProtegido = (caminho: string) =>
  /^\/(api\/)?admin/.test(
    decodificar(caminho)
      .replaceAll('\\', '/')
      .replace(/\/{2,}/g, '/')
      .toLowerCase(),
  );

/** Verifies the token Cloudflare Access attaches to every request it lets through. Fails closed. */
export const temAcesso = async (request: Request) => {
  // Secrets set on the Worker, so they are not part of the generated `Env`.
  const { ACCESS_TEAM_DOMAIN: dominio, ACCESS_AUD: audience } = env as {
    ACCESS_TEAM_DOMAIN?: string;
    ACCESS_AUD?: string;
  };
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!dominio || !audience || !token) return false;

  try {
    const issuer = `https://${dominio}`;
    const chaves = createRemoteJWKSet(new URL(`${issuer}/cdn-cgi/access/certs`));
    await jwtVerify(token, chaves, {
      issuer,
      audience,
      algorithms: ['RS256'],
      requiredClaims: ['exp'],
    });
    return true;
  } catch {
    return false;
  }
};
