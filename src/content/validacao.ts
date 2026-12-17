import { icones, type Conteudo, type Servico } from './modelo';

type Resultado = { conteudo: Conteudo } | { erros: string[] };

const objeto = (valor: unknown): Record<string, unknown> =>
  typeof valor === 'object' && valor !== null && !Array.isArray(valor)
    ? (valor as Record<string, unknown>)
    : {};

const slugValido = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const slugificar = (nome: string) =>
  nome
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'servico';

const slugLivre = (base: string, usados: string[], n = 1): string => {
  const candidato = n === 1 ? base : `${base}-${n}`;
  return usados.includes(candidato) ? slugLivre(base, usados, n + 1) : candidato;
};

// Existing slugs are kept (they are page anchors); new services get a unique one.
const comSlugs = (servicos: Servico[]): Servico[] =>
  servicos.reduce<Servico[]>((prontos, servico) => {
    const usados = [...servicos, ...prontos].map(({ slug }) => slug);
    return [...prontos, { ...servico, slug: servico.slug || slugLivre(slugificar(servico.nome), usados) }];
  }, []);

/** Checks untrusted input and returns a clean `Conteudo` (only known keys, trimmed). */
export const validar = (entrada: unknown): Resultado => {
  const erros: string[] = [];
  const exigir = (condicao: boolean, onde: string, mensagem: string) => {
    if (!condicao) erros.push(`${onde}: ${mensagem}`);
  };

  const texto = (valor: unknown, onde: string, max: number, obrigatorio = true) => {
    if (typeof valor !== 'string') {
      erros.push(`${onde}: valor inválido.`);
      return '';
    }
    const limpo = valor.trim();
    exigir(!obrigatorio || limpo !== '', onde, 'preencha este campo.');
    exigir(limpo.length <= max, onde, `use no máximo ${max} caracteres.`);
    return limpo;
  };

  const lista = <T>(
    valor: unknown,
    onde: string,
    { min, max }: { min: number; max: number },
    item: (valor: Record<string, unknown>, onde: string) => T,
  ): T[] => {
    if (!Array.isArray(valor)) {
      erros.push(`${onde}: lista inválida.`);
      return [];
    }
    exigir(valor.length >= min, onde, `mantenha pelo menos ${min} item.`);
    exigir(valor.length <= max, onde, `use no máximo ${max} itens.`);
    return valor.slice(0, max).map((v, i) => item(objeto(v), `${onde} › item ${i + 1}`));
  };

  const raiz = objeto(entrada);
  const contato = objeto(raiz.contato);
  const avaliacoes = objeto(raiz.avaliacoes);
  const numeros = objeto(raiz.numeros);

  const numero = texto(contato.whatsapp, 'Contato › WhatsApp', 40);
  const whatsapp = numero.replace(/[\s()+.-]/g, '');
  exigir(
    numero === '' || /^\d{10,15}$/.test(whatsapp),
    'Contato › WhatsApp',
    'informe o número com código do país e DDD, por exemplo +55 24 99999-9999.',
  );

  const googleUrl = texto(avaliacoes.googleUrl, 'Avaliações › Link do Google', 4000, false);
  exigir(
    googleUrl === '' || (URL.canParse(googleUrl) && new URL(googleUrl).protocol === 'https:'),
    'Avaliações › Link do Google',
    'use um endereço completo que comece com https://',
  );

  const { nota } = numeros;
  const notaValida = typeof nota === 'number' && nota >= 0 && nota <= 5;
  exigir(notaValida, 'Números › Nota no Google', 'informe um número de 0 a 5.');

  const servicos = lista(raiz.servicos, 'Serviços', { min: 1, max: 30 }, (item, onde): Servico => {
    const slug = texto(item.slug, `${onde} › Endereço`, 100, false);
    exigir(slug === '' || slugValido.test(slug), `${onde} › Endereço`, 'valor inválido.');
    const icone = icones.find(({ valor }) => valor === item.icone)?.valor;
    exigir(icone !== undefined, `${onde} › Ícone`, 'escolha um ícone.');

    return {
      slug,
      nome: texto(item.nome, `${onde} › Nome`, 120),
      icone: icone ?? icones[0].valor,
      resumo: texto(item.resumo, `${onde} › Resumo`, 300),
      documentos: (Array.isArray(item.documentos) ? item.documentos : [null])
        .filter((linha) => typeof linha !== 'string' || linha.trim() !== '')
        .map((linha) => texto(linha, `${onde} › Documentos`, 500)),
      atencao: texto(item.atencao, `${onde} › Atenção`, 1000),
      mensagem: texto(item.mensagem, `${onde} › Mensagem do WhatsApp`, 500, false),
    };
  });
  servicos.forEach(({ documentos }, i) => {
    exigir(documentos.length > 0, `Serviços › item ${i + 1} › Documentos`, 'informe pelo menos um documento.');
    exigir(documentos.length <= 50, `Serviços › item ${i + 1} › Documentos`, 'use no máximo 50 linhas.');
  });
  const slugs = servicos.map(({ slug }) => slug).filter(Boolean);
  exigir(new Set(slugs).size === slugs.length, 'Serviços', 'há dois serviços com o mesmo endereço.');

  const conteudo: Conteudo = {
    contato: {
      whatsapp,
      mensagem: texto(contato.mensagem, 'Contato › Mensagem padrão', 500),
      horario: texto(contato.horario, 'Contato › Horário', 80),
      endereco: texto(contato.endereco, 'Contato › Endereço', 500),
    },
    servicos,
    avaliacoes: {
      googleUrl,
      itens: lista(avaliacoes.itens, 'Avaliações', { min: 0, max: 50 }, (item, onde) => {
        const { estrelas } = item;
        const valida = typeof estrelas === 'number' && Number.isInteger(estrelas) && estrelas >= 1 && estrelas <= 5;
        exigir(valida, `${onde} › Estrelas`, 'escolha de 1 a 5.');
        return {
          autor: texto(item.autor, `${onde} › Autor`, 120),
          estrelas: valida ? estrelas : 5,
          texto: texto(item.texto, `${onde} › Texto`, 2000),
        };
      }),
    },
    duvidas: lista(raiz.duvidas, 'Dúvidas', { min: 1, max: 50 }, (item, onde) => ({
      pergunta: texto(item.pergunta, `${onde} › Pergunta`, 300),
      resposta: texto(item.resposta, `${onde} › Resposta`, 3000),
    })),
    numeros: {
      nota: notaValida ? Math.round(nota * 10) / 10 : 0,
      declaracoes: texto(numeros.declaracoes, 'Números › Declarações entregues', 30),
    },
  };

  return erros.length > 0 ? { erros } : { conteudo: { ...conteudo, servicos: comSlugs(servicos) } };
};
