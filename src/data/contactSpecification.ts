export interface ColorToken {
  name: string;
  hex: string;
  role: string;
  contrastNote: string;
}

export interface TypographySpec {
  element: string;
  tag: string;
  fontFamily: string;
  weight: string;
  desktopSize: string;
  tabletSize: string;
  mobileSize: string;
  lineHeight: string;
  color: string;
}

export interface ElementorWidgetSpec {
  widgetName: string;
  nativeType: string;
  contentSettings: string[];
  styleSettings: string[];
  advancedSettings?: string[];
}

export interface ElementorContainerStep {
  id: string;
  stepNumber: string;
  title: string;
  structureType: string;
  layoutSettings: string[];
  styleSettings: string[];
  responsiveSettings: string[];
  widgets: ElementorWidgetSpec[];
}

export const PAGE_COPY = {
  seo: {
    title: 'Contato | Cícera Alves da Silva — Psicóloga',
    description:
      'Entre em contato com Cícera Alves da Silva, psicóloga clínica (CRP 03/29510), para obter informações sobre o atendimento psicológico online.',
    keyword: 'Contato Cícera Alves da Silva',
    slug: '/contato',
  },
  section1: {
    identification: 'Psicóloga Clínica | CRP 03/29510',
    h1: 'Entre em contato com Cícera Alves da Silva',
    paragraphs: [
      'Se você deseja obter informações sobre o atendimento psicológico online ou esclarecer alguma dúvida antes de iniciar o acompanhamento, entre em contato comigo por um dos canais abaixo.',
      'Será um prazer receber sua mensagem e conversar sobre sua demanda.',
    ],
  },
  section2: {
    channels: [
      {
        id: 'email',
        title: 'E-mail',
        description:
          'Para dúvidas e informações sobre o atendimento, você pode enviar uma mensagem por e-mail.',
        detailPlaceholder: '[Reutilizar e-mail do rodapé do site]',
        buttonLabel: 'Enviar e-mail',
        hrefPlaceholder: 'mailto:[EMAIL_DO_RODAPE]',
        ariaLabel: 'Enviar e-mail para Cícera Alves da Silva',
      },
      {
        id: 'whatsapp',
        title: 'WhatsApp',
        description:
          'Se preferir, você também pode entrar em contato diretamente pelo WhatsApp.',
        detail: '(74) 98154-2389',
        buttonLabel: 'Conversar pelo WhatsApp',
        href: 'https://wa.me/5574981542389',
        ariaLabel: 'Conversar pelo WhatsApp com Cícera Alves da Silva no número (74) 98154-2389',
      },
      {
        id: 'instagram',
        title: 'Instagram',
        description:
          'Acompanhe também meu perfil profissional, onde compartilho conteúdos relacionados à psicologia e à saúde emocional.',
        detail: '@ciceraalves.psi',
        buttonLabel: 'Visitar Instagram',
        href: 'https://www.instagram.com/ciceraalves.psi/',
        ariaLabel: 'Visitar perfil profissional no Instagram @ciceraalves.psi',
      },
    ],
  },
  section3: {
    text: 'Atendimento psicológico exclusivamente online para adultos e idosos.',
    signature: 'Cícera Alves da Silva — Psicóloga Clínica | CRP 03/29510',
  },
} as const;

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Verde principal',
    hex: '#06685F',
    role: 'Títulos (H1, H2), assinatura institucional, destaques de identificação e fundo dos botões principais.',
    contrastNote: '5,82:1 sobre #F4F4F4 (AA) e 6,40:1 com texto branco #FFFFFF nos botões (AA/AAA).',
  },
  {
    name: 'Laranja de destaque',
    hex: '#FF5500',
    role: 'Apenas em pequenos detalhes: linha divisória sutil na abertura e ícones dos três canais.',
    contrastNote: 'Uso restrito a elementos gráficos/ícones não textuais para manter leitura confortável e acessível.',
  },
  {
    name: 'Cinza escuro para textos',
    hex: '#2E2E2E',
    role: 'Parágrafos de apresentação, descrições dos canais e texto institucional de encerramento.',
    contrastNote: '12,4:1 sobre #F4F4F4 e 13,5:1 sobre #FFFFFF (nível AAA).',
  },
  {
    name: 'Fundo claro',
    hex: '#F4F4F4',
    role: 'Fundo geral da página em todas as seções, garantindo leveza e descanso visual.',
    contrastNote: 'Superfície dos blocos de contato em branco neutro (#FFFFFF) com borda sutil 1px para separação limpa.',
  },
];

export const TYPOGRAPHY_SPECS: TypographySpec[] = [
  {
    element: 'Título principal (H1)',
    tag: 'H1',
    fontFamily: 'Lora (Google Fonts nativa no Elementor)',
    weight: '500 (Medium)',
    desktopSize: '42px',
    tabletSize: '34px',
    mobileSize: '28px',
    lineHeight: '1.22',
    color: '#06685F',
  },
  {
    element: 'Identificação profissional',
    tag: 'P / Span',
    fontFamily: 'DM Sans (Google Fonts nativa no Elementor)',
    weight: '500 (Medium)',
    desktopSize: '14px',
    tabletSize: '14px',
    mobileSize: '13px',
    lineHeight: '1.4',
    color: '#06685F',
  },
  {
    element: 'Texto de apresentação',
    tag: 'P',
    fontFamily: 'DM Sans',
    weight: '400 (Regular)',
    desktopSize: '17px',
    tabletSize: '16px',
    mobileSize: '16px',
    lineHeight: '1.65',
    color: '#2E2E2E',
  },
  {
    element: 'Títulos dos canais (E-mail, WhatsApp, Instagram)',
    tag: 'H2',
    fontFamily: 'Lora',
    weight: '500 (Medium)',
    desktopSize: '24px',
    tabletSize: '22px',
    mobileSize: '21px',
    lineHeight: '1.3',
    color: '#06685F',
  },
  {
    element: 'Descrição dos canais',
    tag: 'P',
    fontFamily: 'DM Sans',
    weight: '400 (Regular)',
    desktopSize: '15px',
    tabletSize: '15px',
    mobileSize: '15px',
    lineHeight: '1.6',
    color: '#2E2E2E',
  },
  {
    element: 'Dado direto (número / @perfil / e-mail)',
    tag: 'H3 / P',
    fontFamily: 'DM Sans',
    weight: '600 (SemiBold)',
    desktopSize: '16px',
    tabletSize: '16px',
    mobileSize: '16px',
    lineHeight: '1.4',
    color: '#06685F',
  },
  {
    element: 'Botões principais',
    tag: 'A / Button',
    fontFamily: 'DM Sans',
    weight: '500 (Medium)',
    desktopSize: '15px',
    tabletSize: '15px',
    mobileSize: '15px',
    lineHeight: '1.2',
    color: '#FFFFFF em fundo #06685F',
  },
  {
    element: 'Encerramento institucional',
    tag: 'P',
    fontFamily: 'DM Sans / Lora',
    weight: '400 / 500',
    desktopSize: '15px',
    tabletSize: '15px',
    mobileSize: '14px',
    lineHeight: '1.6',
    color: '#2E2E2E e #06685F',
  },
];

export const ELEMENTOR_STEPS: ElementorContainerStep[] = [
  {
    id: 'secao-1',
    stepNumber: '01',
    title: 'Seção 1 — Apresentação (Container Pai + Bloco Editorial)',
    structureType: 'Container Flexbox (Largura Boxed: 1140px)',
    layoutSettings: [
      'Aba Layout → Largura do conteúdo: Boxed (1140px).',
      'Direção: Coluna (Vertical).',
      'Alinhar itens: Flex Start (esquerda) em todos os dispositivos.',
      'Espaçamento entre elementos (Gap): 16px.',
    ],
    styleSettings: [
      'Aba Estilo → Fundo: Tipo Clássico, Cor #F4F4F4.',
    ],
    responsiveSettings: [
      'Desktop — Padding: Superior 88px | Direita 24px | Inferior 48px | Esquerda 24px.',
      'Tablet — Padding: Superior 64px | Direita 24px | Inferior 40px | Esquerda 24px.',
      'Celular — Padding: Superior 48px | Direita 20px | Inferior 32px | Esquerda 20px.',
    ],
    widgets: [
      {
        widgetName: '1.1 Linha de destaque discreta',
        nativeType: 'Widget Divisor (nativo)',
        contentSettings: [
          'Estilo: Sólido.',
          'Largura: 44px.',
          'Alinhamento: Esquerda.',
        ],
        styleSettings: [
          'Cor: #FF5500.',
          'Peso (Espessura): 2px.',
          'Gap (Espaço): 0px.',
        ],
      },
      {
        widgetName: '1.2 Identificação profissional',
        nativeType: 'Widget Título (tag HTML: p ou div)',
        contentSettings: [
          'Título: Psicóloga Clínica | CRP 03/29510',
          'Tag HTML: p (nunca H1 nem H2 aqui, para preservar a hierarquia).',
        ],
        styleSettings: [
          'Cor do texto: #06685F.',
          'Tipografia: DM Sans, Tamanho 14px (13px no celular), Peso 500, Altura da linha 1.4.',
        ],
      },
      {
        widgetName: '1.3 Título principal da página',
        nativeType: 'Widget Título (tag HTML: H1)',
        contentSettings: [
          'Título: Entre em contato com Cícera Alves da Silva',
          'Tag HTML: H1 (único H1 da página inteira).',
        ],
        styleSettings: [
          'Cor do texto: #06685F.',
          'Tipografia: Lora, Tamanho 42px (Desktop) / 34px (Tablet) / 28px (Celular), Peso 500, Altura da linha 1.22.',
        ],
        advancedSettings: [
          'Largura: Personalizada → Máx. 700px (evita linhas longas e melhora a quebra visual do título).',
        ],
      },
      {
        widgetName: '1.4 Texto de acolhimento',
        nativeType: 'Widget Editor de texto',
        contentSettings: [
          'Inserir os dois parágrafos exatos da apresentação.',
        ],
        styleSettings: [
          'Cor do texto: #2E2E2E.',
          'Tipografia: DM Sans, Tamanho 17px (Desktop) / 16px (Tablet e Celular), Peso 400, Altura da linha 1.65.',
        ],
        advancedSettings: [
          'Largura: Personalizada → Máx. 640px (medida ideal de leitura entre 60 e 70 caracteres por linha).',
        ],
      },
    ],
  },
  {
    id: 'secao-2',
    stepNumber: '02',
    title: 'Seção 2 — Canais de contato (Container em 3 Colunas)',
    structureType: 'Container Pai (Boxed 1140px) contendo 3 Containers Filhos iguais',
    layoutSettings: [
      'Container Pai → Largura do conteúdo: Boxed (1140px).',
      'Direção no Desktop: Linha (Horizontal).',
      'Alinhar itens: Stretch (Esticar — garante que as 3 colunas fiquem com exatamente a mesma altura).',
      'Espaçamento entre elementos (Gap): 24px.',
      'Cada Container Filho (Canal 1, 2 e 3) → Largura: 33.33% no Desktop, Direção: Coluna, Justificar conteúdo: Espaço entre (Space Between) ou usando margem superior automática no botão.',
    ],
    styleSettings: [
      'Container Pai → Fundo: #F4F4F4.',
      'Cada Container Filho → Fundo: #FFFFFF | Borda: Sólida 1px em cor rgba(46, 46, 46, 0.10) | Arredondamento: 8px | Sombra da caixa: Nenhuma (0).',
    ],
    responsiveSettings: [
      'Desktop (≥1025px) — Direção: Linha, 3 colunas de 33.33%, Gap 24px. Padding do Container Pai: 8px 24px 64px.',
      'Tablet (768px–1024px) — Container Pai com Envolver (Wrap): Sim e Gap 20px; Canais 1 e 2 com Largura ~48% (lado a lado) e Canal 3 com Largura 100% abaixo, mantendo os botões confortáveis em uma única linha.',
      'Celular (≤767px) — Direção: Coluna (empilhado), Largura dos Filhos: 100%, Gap 16px. Padding interno de cada canal: 28px 24px. Botões com Largura 100% para toque confortável.',
    ],
    widgets: [
      {
        widgetName: '2.1 Ícone do canal',
        nativeType: 'Widget Ícone (nativo)',
        contentSettings: [
          'Canal 1: Biblioteca de ícones → Envelope (fa-regular fa-envelope).',
          'Canal 2: Biblioteca de ícones → WhatsApp (fa-brands fa-whatsapp).',
          'Canal 3: Biblioteca de ícones → Instagram (fa-brands fa-instagram).',
          'Visualização: Padrão (sem círculo ou caixa de fundo pesada). Alinhamento: Esquerda.',
        ],
        styleSettings: [
          'Cor primária: #FF5500.',
          'Tamanho: 24px.',
        ],
      },
      {
        widgetName: '2.2 Título do canal',
        nativeType: 'Widget Título (tag HTML: H2)',
        contentSettings: [
          'Textos: "E-mail", "WhatsApp" e "Instagram".',
          'Tag HTML: H2.',
        ],
        styleSettings: [
          'Cor do texto: #06685F.',
          'Tipografia: Lora, Tamanho 24px (Desktop) / 21px (Celular), Peso 500.',
        ],
      },
      {
        widgetName: '2.3 Descrição do canal',
        nativeType: 'Widget Editor de texto',
        contentSettings: [
          'Inserir a descrição específica de cada canal conforme o roteiro.',
        ],
        styleSettings: [
          'Cor do texto: #2E2E2E.',
          'Tipografia: DM Sans, Tamanho 15px, Peso 400, Altura da linha 1.6.',
        ],
      },
      {
        widgetName: '2.4 Identificador direto (Canal 1, 2 e 3)',
        nativeType: 'Widget Título (tag HTML: H3)',
        contentSettings: [
          'Canal 1 (E-mail): Inserir o mesmo endereço de e-mail já exibido no rodapé do site.',
          'Canal 2 (WhatsApp): (74) 98154-2389',
          'Canal 3 (Instagram): @ciceraalves.psi',
          'Tag HTML: H3.',
        ],
        styleSettings: [
          'Cor do texto: #06685F.',
          'Tipografia: DM Sans, Tamanho 16px, Peso 600.',
        ],
      },
      {
        widgetName: '2.5 Botão de ação do canal',
        nativeType: 'Widget Botão (nativo)',
        contentSettings: [
          'Canal 1 — Texto: "Enviar e-mail" | Link: mailto:[copiar_email_do_rodape].',
          'Canal 2 — Texto: "Conversar pelo WhatsApp" | Link: https://wa.me/5574981542389 (abrir em nova aba).',
          'Canal 3 — Texto: "Visitar Instagram" | Link: https://www.instagram.com/ciceraalves.psi/ (abrir em nova aba).',
          'Alinhamento: Justificado (100% da largura do bloco no celular; no desktop pode ser Esquerda ou Justificado para alinhamento uniforme).',
        ],
        styleSettings: [
          'Tipografia: DM Sans, Tamanho 15px, Peso 500.',
          'Normal — Cor do texto: #FFFFFF | Cor de fundo: #06685F.',
          'Hover — Cor do texto: #FFFFFF | Cor de fundo: #044E47 (ou borda inferior sutil).',
          'Arredondamento (Border Radius): 6px em todos os lados.',
          'Padding: Superior 14px | Direita 22px | Inferior 14px | Esquerda 22px (garante altura ≥ 46px para acessibilidade ao toque).',
        ],
        advancedSettings: [
          'Para manter todos os 3 botões alinhados na base no Desktop: coloque o Ícone, Título, Descrição e Dado dentro de um sub-container superior, e no Container Filho defina Justificar conteúdo: Espaço entre (Space Between). Tudo nativo do Elementor Free.',
        ],
      },
    ],
  },
  {
    id: 'secao-3',
    stepNumber: '03',
    title: 'Seção 3 — Encerramento institucional',
    structureType: 'Container Flexbox (Largura Boxed: 1140px)',
    layoutSettings: [
      'Largura do conteúdo: Boxed (1140px).',
      'Direção: Coluna.',
      'Espaçamento entre elementos (Gap): 8px.',
    ],
    styleSettings: [
      'Fundo: #F4F4F4.',
    ],
    responsiveSettings: [
      'Desktop — Padding: Superior 0px | Direita 24px | Inferior 80px | Esquerda 24px.',
      'Tablet — Padding: Superior 0px | Direita 24px | Inferior 64px | Esquerda 24px.',
      'Celular — Padding: Superior 8px | Direita 20px | Inferior 56px | Esquerda 20px.',
    ],
    widgets: [
      {
        widgetName: '3.1 Linha divisória sutil',
        nativeType: 'Widget Divisor (nativo)',
        contentSettings: [
          'Estilo: Sólido | Largura: 100%.',
        ],
        styleSettings: [
          'Cor: rgba(46, 46, 46, 0.12).',
          'Peso: 1px.',
          'Espaçamento inferior: 24px.',
        ],
      },
      {
        widgetName: '3.2 Texto de atendimento',
        nativeType: 'Widget Editor de texto',
        contentSettings: [
          'Texto: Atendimento psicológico exclusivamente online para adultos e idosos.',
        ],
        styleSettings: [
          'Cor do texto: #2E2E2E.',
          'Tipografia: DM Sans, Tamanho 15px (14px no celular), Peso 400.',
        ],
      },
      {
        widgetName: '3.3 Assinatura institucional',
        nativeType: 'Widget Título (tag HTML: p)',
        contentSettings: [
          'Texto: Cícera Alves da Silva — Psicóloga Clínica | CRP 03/29510',
          'Tag HTML: p.',
        ],
        styleSettings: [
          'Cor do texto: #06685F.',
          'Tipografia: Lora, Tamanho 15px (14px no celular), Peso 500.',
        ],
      },
    ],
  },
];

export function generateMarkdownExport(): string {
  const lines: string[] = [
    '# Especificação — Página de Contato | Cícera Alves da Silva — Psicóloga',
    '',
    '## 1. SEO e Metadados',
    `- **Título SEO:** ${PAGE_COPY.seo.title}`,
    `- **Meta descrição:** ${PAGE_COPY.seo.description}`,
    `- **Palavra-chave principal:** ${PAGE_COPY.seo.keyword}`,
    '',
    '## 2. Paleta de Cores Obrigatória',
    ...COLOR_TOKENS.map((c) => `- **${c.name}** (\`${c.hex}\`): ${c.role}`),
    '',
    '## 3. Tipografia (Fontes Nativas Google Fonts no Elementor Free)',
    ...TYPOGRAPHY_SPECS.map(
      (t) =>
        `- **${t.element}** (\`${t.tag}\`): ${t.fontFamily}, Peso ${t.weight}, Desktop ${t.desktopSize} / Tablet ${t.tabletSize} / Celular ${t.mobileSize}, Line-height ${t.lineHeight}, Cor ${t.color}`
    ),
    '',
    '## 4. Textos e Links Exatos',
    `### Seção 1 — Apresentação`,
    `- Identificação: ${PAGE_COPY.section1.identification}`,
    `- H1: ${PAGE_COPY.section1.h1}`,
    ...PAGE_COPY.section1.paragraphs.map((p) => `- Parágrafo: ${p}`),
    '',
    '### Seção 2 — Canais de contato',
    '- **E-mail**: Para dúvidas e informações sobre o atendimento, você pode enviar uma mensagem por e-mail. | Botão: Enviar e-mail | Link: reutilizar e-mail do rodapé do site (`mailto:...`).',
    '- **WhatsApp**: Se preferir, você também pode entrar em contato diretamente pelo WhatsApp. | Número: (74) 98154-2389 | Botão: Conversar pelo WhatsApp | Link: https://wa.me/5574981542389',
    '- **Instagram**: Acompanhe também meu perfil profissional, onde compartilho conteúdos relacionados à psicologia e à saúde emocional. | Perfil: @ciceraalves.psi | Botão: Visitar Instagram | Link: https://www.instagram.com/ciceraalves.psi/',
    '',
    '### Seção 3 — Encerramento institucional',
    `- ${PAGE_COPY.section3.text}`,
    `- ${PAGE_COPY.section3.signature}`,
    '',
    '## 5. Montagem no Elementor Free (Hello Elementor)',
    ...ELEMENTOR_STEPS.flatMap((step) => [
      `### ${step.stepNumber}. ${step.title}`,
      `Estrutura: ${step.structureType}`,
      ...step.layoutSettings.map((s) => `- Layout: ${s}`),
      ...step.styleSettings.map((s) => `- Estilo: ${s}`),
      ...step.responsiveSettings.map((s) => `- Responsivo: ${s}`),
      ...step.widgets.flatMap((w) => [
        `  - **${w.widgetName}** (${w.nativeType})`,
        ...w.contentSettings.map((c) => `    - Conteúdo: ${c}`),
        ...w.styleSettings.map((s) => `    - Estilo: ${s}`),
        ...(w.advancedSettings || []).map((a) => `    - Avançado: ${a}`),
      ]),
      '',
    ]),
  ];
  return lines.join('\n');
}
