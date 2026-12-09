import type { NavItem, ProfileData } from '@/types/portfolio'

export const navItems: NavItem[] = [
  { id: 'sobre', label: 'Sobre', to: '/sobre', index: '01' },
  { id: 'experiencia', label: 'Experiência', to: '/experiencia', index: '02' },
  { id: 'skills', label: 'Skills', to: '/skills', index: '03' },
  { id: 'projetos', label: 'Projetos', to: '/projetos', index: '04' },
  { id: 'formacao', label: 'Formação', to: '/formacao', index: '05' },
  { id: 'contato', label: 'Contato', to: '/contato', index: '06' },
]

export const sectionIds = [
  'inicio',
  'sobre',
  'experiencia',
  'skills',
  'projetos',
  'formacao',
  'contato',
]

export const profileData: ProfileData = {
  name: 'Matheus Lemes Guedes',
  shortName: 'Matheus Lemes',
  monogram: 'MLG',
  role: 'Desenvolvedor C# | Desenvolvedor Full Stack',
  tagline:
    'Construo aplicações web escaláveis em C# (.NET), Vue.js, TypeScript e SQL Server, com foco em regras de negócio complexas, qualidade de software e sistemas de Saúde e Segurança do Trabalho (SST).',
  availability: 'Desenvolvedor Full Stack no Grupo SOITIC',
  location: 'Poços de Caldas, MG — Brasil',
  email: 'matheuslemesg@gmail.com',
  phoneDisplay: '(35) 99754-4103',
  phoneHref: 'tel:+5535997544103',
  whatsappHref: 'https://wa.me/5535997544103',
  githubUrl: 'https://github.com/Matheuslemesg',
  githubHandle: '@Matheuslemesg',
  summaryParagraphs: [
    'Profissional da área de tecnologia com formação em Análise e Desenvolvimento de Sistemas, atuando como Desenvolvedor Full Stack no desenvolvimento e evolução de sistemas web. Experiência sólida com C# (.NET), Vue.js, TypeScript e SQL Server na criação de APIs, interfaces interativas e implementação de regras de negócio.',
    'Atuação direta em sistemas voltados para Saúde e Segurança do Trabalho (SST), contribuindo em funcionalidades de gestão de riscos ocupacionais, exames médicos ocupacionais e documentação técnica em conformidade com normas regulamentadoras (PGR, LTCAT, eSocial, PCMSO e ASO).',
    'Vivência prática em modelagem e manipulação de bancos de dados, integração entre sistemas, análise de requisitos, correção de bugs e processos de qualidade com testes automatizados (QA), trabalhando em fluxo ágil Kanban com GitHub, JIRA, Slack e Bitrix24.',
  ],
  metrics: [
    {
      value: '4+',
      label: 'Anos de trajetória',
      detail: 'Evolução contínua de Sistemas → QA → Full Stack',
    },
    {
      value: '3',
      label: 'Cargos no Grupo SOITIC',
      detail: 'Visão ponta a ponta do produto e do cliente',
    },
    {
      value: 'SST',
      label: 'Domínio regulatório',
      detail: 'PGR, LTCAT, PCMSO, ASO, eSocial, AET e Audiometria',
    },
  ],
  pillars: [
    {
      title: 'Engenharia Full Stack',
      description:
        'Criação de APIs em C#/.NET, regras de negócio robustas e interfaces modernas e responsivas em Vue.js com TypeScript.',
      icon: 'code',
      tags: ['C# / .NET', 'Vue.js', 'TypeScript'],
    },
    {
      title: 'Dados & Domínio SST',
      description:
        'Modelagem relacional em SQL Server e MySQL aplicada a normas regulamentadoras, relatórios gerenciais e visualizações interativas.',
      icon: 'database',
      tags: ['SQL Server', 'MySQL', 'eSocial / SST'],
    },
    {
      title: 'Qualidade & Fluxo Ágil',
      description:
        'Base consolidada em QA e automação de testes E2E, garantindo entregas padronizadas e seguras em equipes ágeis com Kanban.',
      icon: 'shield-check',
      tags: ['Selenium', 'Robot Framework', 'Kanban / JIRA'],
    },
  ],
}
