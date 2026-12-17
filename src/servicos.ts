// Services offered, shared by the homepage shortcuts and the /servicos page.
export type Servico = {
  slug: string;
  nome: string;
  icone: string;
  resumo: string;
  documentos: string[];
  atencao: string;
  // WhatsApp link for this service; falls back to site.whatsappUrl.
  whatsUrl?: string;
};

export const servicos: Servico[] = [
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
    whatsUrl: 'https://wa.me/+5524992690072?text=Ol%C3%A1!%20Encontrei%20voc%C3%AAs%20pelo%20site%20e%20tenho%20interesse%20na%20Declara%C3%A7%C3%A3o%20de%20IRPF.'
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
      atencao: 'Antes de abrir, confirme se sua atividade é permitida para MEI. Não compartilhe sua senha gov.br.',
    whatsUrl: 'https://wa.me/+5524992690072?text=Ol%C3%A1!%20Encontrei%20voc%C3%AAs%20pelo%20site%20e%20tenho%20interesse%20na%20Abertura%20e%20regulariza%C3%A7%C3%A3o%20de%20MEI.'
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
    whatsUrl: 'https://wa.me/+5524992690072?text=Ol%C3%A1!%20Encontrei%20voc%C3%AAs%20pelo%20site%20e%20tenho%20interesse%20na%20DASN-SIMEI.'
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
    whatsUrl: 'https://wa.me/+5524992690072?text=Ol%C3%A1!%20Encontrei%20voc%C3%AAs%20pelo%20site%20e%20tenho%20interesse%20na%20Abertura%20de%20Empresa.'
  },
];
