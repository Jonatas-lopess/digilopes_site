// Content editable in /admin. `padrao` is what the site shows until the first save.
export const icones = [
  { valor: 'irpf', rotulo: 'IRPF' },
  { valor: 'mei', rotulo: 'MEI' },
  { valor: 'dasn', rotulo: 'DASN' },
  { valor: 'empresa', rotulo: 'Empresa' },
] as const;

export type Servico = {
  // Anchor on /servicos; empty until the server assigns one.
  slug: string;
  nome: string;
  icone: (typeof icones)[number]['valor'];
  resumo: string;
  documentos: string[];
  atencao: string;
  // Falls back to contato.mensagem when empty.
  mensagem: string;
};

export type Avaliacao = { autor: string; estrelas: number; texto: string };

export type Duvida = { pergunta: string; resposta: string };

export type Conteudo = {
  // whatsapp: digits only, with country code.
  contato: { whatsapp: string; mensagem: string; horario: string; endereco: string };
  servicos: Servico[];
  avaliacoes: { googleUrl: string; itens: Avaliacao[] };
  duvidas: Duvida[];
  numeros: { nota: number; declaracoes: string };
};

export const avaliacoesVisiveis = { min: 3, max: 5 };

export const padrao: Conteudo = {
  contato: {
    whatsapp: '5524992690072',
    mensagem: 'Olá! Encontrei vocês pelo site e gostaria de mais informações.',
    horario: '09:00 ─ 17:00',
    endereco:
      'Edifício Santa Cecília — Rua 14, 183, Sala 301, Vila Santa Cecília, Volta Redonda - RJ, CEP 27260-180',
  },
  servicos: [
    {
      slug: 'irpf',
      nome: 'Declaração de IRPF',
      icone: 'irpf',
      resumo: 'Declare seus rendimentos, bens e despesas.',
      documentos: [
        'Informes de rendimentos de empregadores, bancos e INSS, quando aplicável.',
        'Comprovantes de despesas dedutíveis, como saúde e educação, se houver.',
        'Dados de bens, dívidas e dependentes, conforme o caso.',
      ],
      atencao: 'Se já declarou antes, separe também a última declaração e o recibo de entrega.',
      mensagem: 'Olá! Encontrei vocês pelo site e tenho interesse na Declaração de IRPF.',
    },
    {
      slug: 'mei',
      nome: 'Abertura e regularização de MEI',
      icone: 'mei',
      resumo: 'Formalize sua atividade ou verifique pendências do seu MEI.',
      documentos: [
        'CPF, documento de identificação e dados de contato.',
        'Endereço e descrição da atividade que pretende exercer.',
        'Para regularização: CNPJ do MEI e avisos de pendências, se houver.',
      ],
      atencao:
        'Antes de abrir, confirme se sua atividade é permitida para MEI. Não compartilhe sua senha gov.br.',
      mensagem:
        'Olá! Encontrei vocês pelo site e tenho interesse na Abertura e regularização de MEI.',
    },
    {
      slug: 'dasn-simei',
      nome: 'DASN-SIMEI',
      icone: 'dasn',
      resumo: 'Entregue a declaração anual de faturamento do MEI.',
      documentos: [
        'CNPJ do MEI e ano de referência.',
        'Total da receita bruta do ano, por tipo de atividade quando aplicável.',
        'Informação sobre contratação de empregado no período, se houver.',
      ],
      atencao: 'A declaração deve ser entregue mesmo que não tenha havido faturamento.',
      mensagem: 'Olá! Encontrei vocês pelo site e tenho interesse na DASN-SIMEI.',
    },
    {
      slug: 'abertura-de-empresa',
      nome: 'Abertura de empresa',
      icone: 'empresa',
      resumo: 'Organize os primeiros passos para formalizar seu negócio.',
      documentos: [
        'Identificação do titular e dos sócios, se houver.',
        'Endereço pretendido e descrição das atividades.',
        'Informações iniciais sobre capital e participação dos sócios, se aplicável.',
      ],
      atencao: 'Antes de assumir um imóvel, verifique se a atividade é permitida no endereço.',
      mensagem: 'Olá! Encontrei vocês pelo site e tenho interesse na Abertura de Empresa.',
    },
  ],
  avaliacoes: {
    googleUrl:
      'https://www.google.com/search?q=ag%C3%AAncia+digilopes&sca_esv=f30879f16894ffb4&sxsrf=AKL5yDh5TsznIgnrsMSkC7rfD-nFPG0gkg%3A1797517183191&source=hp&ei=f-8ja8LjCbip1sQP5bXGyAw&iflsig=AHSINFcAAAAAayP9j3kex8c9tmOOaK4jwV_UnvVCzWaL&uact=5&oq=ag%C3%AAncia+digilopes&gs_lp=Egdnd3Mtd2l6IhJhZ8OqbmNpYSBkaWdpbG9wZXMyBRAhGKABMgUQIRigATIFECEYoAFIxyRQwgZYpyBwAXgAkAEAmAGvAaAB-w-qAQQwLjE3sAEAuAEDyAEA-AEBmAISoALDEKgCAsICBxAjGOoCGCfCAhEQLhiABBixAxiDARjHARjRA8ICCxAuGIAEGLEDGIMBwgILEAAYgAQYsQMYgwHCAhEQABiABBiKBRiNBhixAxiDAcICDhAuGIAEGIoFGLEDGIMBwgIFEAAYgATCAg4QABiABBiKBRixAxiDAcICCBAAGIAEGLQHwgIIEAAYgAQYsQPCAgsQLhiABBjHARivAcICBxAAGIAEGA3CAgYQABgeGA3CAggQABgIGB4YDcICCBAAGIAEGKIEwgIFEAAY7wWYAwbiAwQYACBd4gMEGAAgXuIDBBgAIF_iAwQYACBg4gMEGAAgYeIDBBgAIGLxBUEIFsZ9rWJ4kgcEMS4xN6AHtmCyBwQwLjE3uAe9EMIHBjMuMTMuMsgHKoAIAQ&sclient=gws-wiz&zx=1797521320753#lrd=0x9e990a5560cf57:0x510deab83d0779e7,1,,,,',
    itens: [
      {
        autor: 'Aline do val',
        estrelas: 5,
        texto:
          'Já estamos juntos há mais de 3 anos confiando no excelente trabalho da DigiLopes. Super indico!!! Pode confiar. Parabéns pela competência e compromisso.',
      },
      {
        autor: 'Jeferson Barros',
        estrelas: 5,
        texto:
          'Muito bom, a anos já faço meu IRPF com eles , e sem problemas , a vantagem e que quando chega no prazo , já logo pedem o nossos documentos,aí não tem como esquecer.',
      },
      {
        autor: 'Ana Paula Camilo',
        estrelas: 5,
        texto:
          'Faço minha declaração do IR com eles há anos. Profissionais altamente comprometidos com os clientes. Indico!',
      },
    ],
  },
  duvidas: [
    {
      pergunta: 'Quais documentos preciso para declarar o IRPF?',
      resposta:
        'Separe os informes de rendimentos, os comprovantes de despesas dedutíveis e os dados de bens e dívidas. A lista pode variar conforme sua situação.',
    },
    {
      pergunta: 'Posso pedir ajuda com um MEI que já existe?',
      resposta:
        'Sim. Informe o que você precisa regularizar para identificarmos juntos as pendências e os próximos passos.',
    },
    {
      pergunta: 'O que é a DASN-SIMEI?',
      resposta:
        'É a declaração anual em que o MEI informa o faturamento do ano anterior. Ela deve ser entregue mesmo se não houve faturamento.',
    },
    {
      pergunta: 'Como começo a abertura de uma empresa?',
      resposta:
        'Conte que atividade você pretende exercer. A partir disso, podemos orientar sobre o tipo de empresa e os documentos necessários.',
    },
  ],
  numeros: { nota: 5, declaracoes: '+5000' },
};
