import type { ProjectItem } from '@/types/portfolio'

export const projectsData: ProjectItem[] = [
  {
    slug: 'plataforma-sst-esocial',
    title: 'Módulos de SST & Conformidade eSocial',
    subtitle: 'PGR, LTCAT, PCMSO e ASO em escala corporativa',
    category: 'Full Stack • SST',
    period: '2025 – Atual',
    context: 'Grupo SOITIC — Sistema Web Corporativo',
    summary:
      'Implementação de módulos essenciais de Saúde e Segurança do Trabalho conectando APIs C#/.NET, interfaces Vue.js e modelagem em SQL Server.',
    challenge:
      'Traduzir exigências rigorosas de normas regulamentadoras (PGR, LTCAT, PCMSO, ASO) e eventos do eSocial em fluxos digitais claros, auditáveis e consistentes.',
    solution:
      'Desenvolvimento de regras de negócio estruturadas em C#/.NET integradas a telas ágeis em Vue.js e consultas SQL Server otimizadas, padronizando cadastros, validações e geração de documentação técnica.',
    deliverables: [
      'Gestão completa de riscos ocupacionais e exames médicos ocupacionais',
      'Geração e validação de documentação técnica (PGR, LTCAT, PCMSO e ASO)',
      'Adequação de fluxos de envio e consistência de dados para o eSocial',
      'Expansão de escopo comercial para atrair novas empresas clientes',
    ],
    technologies: ['C#', '.NET', 'Vue.js', 'TypeScript', 'SQL Server', 'eSocial'],
    accent: 'primary',
    visualType: 'sst',
  },
  {
    slug: 'audiometria-aet-interativa',
    title: 'Recursos Interativos de Audiometria e AET',
    subtitle: 'Gráficos clínicos e mapeamento visual interativo',
    category: 'Front-end • Visualização',
    period: '2025 – Atual',
    context: 'Grupo SOITIC — Inovação em Produto',
    summary:
      'Criação de ferramentas visuais interativas para registro e análise de Audiometria ocupacional e Análise Ergonômica do Trabalho (AET).',
    challenge:
      'Substituir preenchimentos rígidos e documentos estáticos por uma experiência visual intuitiva capaz de representar curvas audiométricas e marcações ergonômicas com precisão.',
    solution:
      'Construção de componentes reativos com gráficos e imagens interativas no front-end em Vue.js + TypeScript, sincronizados com persistência estruturada no back-end em C# e SQL Server.',
    deliverables: [
      'Visualização interativa de dados de Audiometria para exames ocupacionais',
      'Mapeamento visual e marcações dinâmicas para Análise Ergonômica (AET)',
      'Diferencial competitivo demonstrável em apresentações comerciais do sistema',
    ],
    technologies: ['Vue.js', 'TypeScript', 'Gráficos Interativos', 'C#', 'SQL Server'],
    accent: 'secondary',
    visualType: 'audiometry',
  },
  {
    slug: 'automacao-testes-qa',
    title: 'Suíte de Automação de Testes E2E',
    subtitle: 'Garantia de qualidade contínua em homologação e produção',
    category: 'QA • Automação',
    period: '2022 – 2025',
    context: 'Grupo SOITIC — Engenharia de Qualidade',
    summary:
      'Estruturação e execução de rotinas automatizadas de testes funcionais para validar fluxos críticos antes da subida em produção.',
    challenge:
      'Reduzir regressões durante evoluções frequentes de múltiplos módulos do sistema, mantendo aderência estrita às especificações dos Product Owners.',
    solution:
      'Implementação de scripts automatizados com Selenium e Robot Framework integrados ao ciclo de homologação e triagem de solicitações via JIRA e Kanban.',
    deliverables: [
      'Rotinas automatizadas cobrindo fluxos críticos de ponta a ponta',
      'Validação sistemática frente à documentação técnica dos P.O.s',
      'Triagem técnica de fóruns e correções priorizadas em produção',
    ],
    technologies: ['Selenium', 'Robot Framework', 'QA', 'JIRA', 'Kanban'],
    accent: 'primary',
    visualType: 'qa',
  },
  {
    slug: 'relatorios-gerenciais-mybi',
    title: 'Relatórios Gerenciais & Extração de Dados',
    subtitle: 'Inteligência operacional a partir de bancos relacionais',
    category: 'Dados • BI',
    period: '2021 – 2022',
    context: 'Grupo SOITIC — Análise de Sistemas',
    summary:
      'Construção de consultas, relatórios e planilhas personalizadas extraindo dados diretamente das bases de clientes via MyBI.',
    challenge:
      'Transformar dados operacionais distribuídos em bancos relacionais de ambientes Cliente/Servidor em visões claras para tomada de decisão.',
    solution:
      'Modelagem de consultas SQL precisas e criação de relatórios reutilizáveis no MyBI, acompanhados de treinamentos práticos para autonomia dos usuários.',
    deliverables: [
      'Consultas SQL estruturadas para extração segura de indicadores',
      'Relatórios e planilhas sob demanda no sistema MyBI',
      'Capacitação de usuários e atualização de ambientes Cliente/Servidor',
    ],
    technologies: ['MyBI', 'SQL Server', 'MySQL', 'Power BI', 'Microsoft Office'],
    accent: 'secondary',
    visualType: 'bi',
  },
]
