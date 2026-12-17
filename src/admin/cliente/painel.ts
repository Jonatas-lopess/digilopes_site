// Client script of /admin: fills the form from the saved content and sends it back on save.
import type { Conteudo } from '../../conteudo/modelo';

type Campo = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
type Dados = Record<string, unknown>;

const um = <T extends Element = HTMLElement>(seletor: string, raiz: ParentNode = document) =>
  raiz.querySelector<T>(seletor)!;
const todos = <T extends Element = HTMLElement>(seletor: string, raiz: ParentNode = document) => [
  ...raiz.querySelectorAll<T>(seletor),
];

const listas = {
  servicos: {
    titulo: 'Serviço',
    novo: { slug: '', nome: '', icone: 'irpf', resumo: '', documentos: [], atencao: '', mensagem: '' },
  },
  'avaliacoes.itens': { titulo: 'Avaliação', novo: { autor: '', estrelas: 5, texto: '' } },
  duvidas: { titulo: 'Pergunta', novo: { pergunta: '', resposta: '' } },
};
type Lista = keyof typeof listas;
const nomesDasListas = Object.keys(listas) as Lista[];

const valorEm = (dados: unknown, caminho: string) =>
  caminho.split('.').reduce<unknown>((atual, chave) => (atual as Dados)[chave], dados);

const comValor = (dados: Dados, [chave, ...resto]: string[], valor: unknown): Dados => ({
  ...dados,
  [chave]: resto.length > 0 ? comValor((dados[chave] ?? {}) as Dados, resto, valor) : valor,
});

const preencher = (campo: Campo, valor: unknown) => {
  if (campo instanceof HTMLInputElement && campo.type === 'radio') campo.checked = campo.value === valor;
  else campo.value = Array.isArray(valor) ? valor.join('\n') : String(valor);
};

const extrair = (campo: Campo): unknown => {
  if ('linhas' in campo.dataset) return campo.value.split('\n').filter((linha) => linha.trim() !== '');
  if ('numero' in campo.dataset) return Number(campo.value);
  if (campo.type === 'number') return campo.value === '' ? null : Number(campo.value);
  return campo.value;
};

const camposDe = (raiz: ParentNode) =>
  todos<Campo>('[data-campo]', raiz).filter(
    (campo) => !(campo instanceof HTMLInputElement && campo.type === 'radio' && !campo.checked),
  );

const form = um<HTMLFormElement>('#painel');
const retorno = um('.retorno');
const botaoSalvar = um<HTMLButtonElement>('.salvar');
const alerta = um('[data-alerta-avaliacoes]');
const container = (lista: Lista) => um(`[data-lista="${lista}"]`);

const contador = (() => {
  let n = 0;
  return () => ++n;
})();

const atualizarLista = (lista: Lista) => {
  const itens = todos('.item', container(lista));
  itens.forEach((item, i) => {
    um('legend', item).textContent = `${listas[lista].titulo} ${i + 1}`;
    item.querySelector<HTMLButtonElement>('[data-mover="-1"]')?.toggleAttribute('disabled', i === 0);
    item.querySelector<HTMLButtonElement>('[data-mover="1"]')?.toggleAttribute('disabled', i === itens.length - 1);
  });
  if (lista === 'avaliacoes.itens') alerta.hidden = itens.length >= Number(alerta.dataset.alertaAvaliacoes);
};

const criarItem = (lista: Lista, dados: Dados) => {
  const item = um<HTMLTemplateElement>(`template[data-modelo="${lista}"]`).content.firstElementChild!.cloneNode(
    true,
  ) as HTMLElement;
  const grupo = `icone-${contador()}`;
  todos<HTMLInputElement>('input[type="radio"]', item).forEach((radio) => (radio.name = grupo));
  todos<Campo>('[data-campo]', item).forEach((campo) => preencher(campo, dados[campo.dataset.campo!]));
  return item;
};

const mostrar = (conteudo: Conteudo) => {
  nomesDasListas.forEach((lista) => {
    const itens = valorEm(conteudo, lista) as Dados[];
    container(lista).replaceChildren(...itens.map((dados) => criarItem(lista, dados)));
    atualizarLista(lista);
  });
  todos<Campo>('[data-campo*="."]', form).forEach((campo) => preencher(campo, valorEm(conteudo, campo.dataset.campo!)));
};

const coletar = () => {
  const soltos = camposDe(form)
    .filter((campo) => !campo.closest('.item'))
    .reduce<Dados>((dados, campo) => comValor(dados, campo.dataset.campo!.split('.'), extrair(campo)), {});

  return nomesDasListas.reduce(
    (dados, lista) =>
      comValor(
        dados,
        lista.split('.'),
        todos('.item', container(lista)).map((item) =>
          Object.fromEntries(camposDe(item).map((campo) => [campo.dataset.campo!, extrair(campo)])),
        ),
      ),
    soltos,
  );
};

let alterado = false;

const avisar = (tipo: 'ok' | 'erro' | '', mensagens: string[] = []) => {
  retorno.dataset.tipo = tipo;
  retorno.replaceChildren(
    ...mensagens.map((mensagem) => Object.assign(document.createElement('p'), { textContent: mensagem })),
  );
};

const marcarAlterado = () => {
  alterado = true;
  if (retorno.dataset.tipo === 'ok') avisar('');
};

const salvar = async () => {
  botaoSalvar.disabled = true;
  form.inert = true;
  avisar('', ['Salvando…']);
  try {
    const resposta = await fetch('/api/admin/conteudo', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(coletar()),
      // Cloudflare Access answers an expired session with a redirect to its login page.
      redirect: 'manual',
    });
    if (resposta.type === 'opaqueredirect' || resposta.status === 401 || resposta.status === 403) {
      avisar('erro', [
        'Não foi possível salvar: sua sessão pode ter expirado. Abra o painel em outra aba para entrar de novo e depois clique em Salvar.',
      ]);
      return;
    }
    const corpo = (await resposta.json()) as { conteudo?: Conteudo; aviso?: string; erros?: string[] };
    if (!resposta.ok || !corpo.conteudo) {
      avisar('erro', corpo.erros ?? ['Não foi possível salvar. Tente de novo.']);
      return;
    }
    // Show what was stored (trimmed values, slugs of new services).
    mostrar(corpo.conteudo);
    alterado = false;
    avisar('ok', [corpo.aviso ?? 'Alterações salvas.']);
  } catch {
    avisar('erro', ['Não foi possível salvar. Verifique sua conexão e tente de novo.']);
  } finally {
    botaoSalvar.disabled = false;
    form.inert = false;
  }
};

const abrirAba = (aba: HTMLElement) =>
  todos('[role="tab"]').forEach((outra) => {
    outra.setAttribute('aria-selected', String(outra === aba));
    um(`#${outra.getAttribute('aria-controls')}`).hidden = outra !== aba;
  });

const listaDe = (elemento: Element) => elemento.closest<HTMLElement>('[data-lista]')!.dataset.lista as Lista;

form.addEventListener('click', ({ target }) => {
  const botao = (target as Element).closest<HTMLButtonElement>('button');
  if (!botao) return;

  if (botao.role === 'tab') return abrirAba(botao);

  const { adicionar, mover } = botao.dataset;
  if (adicionar) {
    const lista = adicionar as Lista;
    const item = criarItem(lista, listas[lista].novo);
    container(lista).append(item);
    atualizarLista(lista);
    marcarAlterado();
    item.querySelector<Campo>('[data-campo]:not([type="hidden"])')?.focus();
    return;
  }

  const item = botao.closest<HTMLElement>('.item');
  if (!item) return;
  const lista = listaDe(item);

  if (mover) {
    const vizinho = mover === '-1' ? item.previousElementSibling : item.nextElementSibling;
    if (!vizinho) return;
    vizinho[mover === '-1' ? 'before' : 'after'](item);
  } else if ('remover' in botao.dataset) {
    if (!confirm(`Remover "${um('legend', item).textContent}"? A remoção só vale depois de salvar.`)) return;
    item.remove();
  } else return;

  atualizarLista(lista);
  marcarAlterado();
});

form.addEventListener('input', marcarAlterado);

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  void salvar();
});

addEventListener('beforeunload', (evento) => {
  if (alterado) evento.preventDefault();
});

mostrar(JSON.parse(um('#conteudo').textContent!) as Conteudo);
