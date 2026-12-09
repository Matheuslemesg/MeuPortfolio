import type { ExperienceItem } from '@/types/portfolio'

export const experienceData: ExperienceItem[] = [
  {
    id: 'fullstack-soitic',
    period: '2025 – Atual',
    role: 'Desenvolvedor FullStack (C#, Vue)',
    company: 'Grupo SOITIC',
    stage: 'Etapa 03 • Engenharia Full Stack',
    summary:
      'Desenvolvimento ponta a ponta de módulos web críticos para Saúde e Segurança do Trabalho, integrando APIs em C#/.NET, interfaces interativas em Vue.js e persistência em SQL Server.',
    highlights: [
      'Desenvolvi funcionalidades completas de SST — PGR, LTCAT, eSocial, PCMSO e ASO — em C#/.NET, Vue.js e SQL Server.',
      'Criei recursos inovadores de Audiometria e Análise Ergonômica do Trabalho (AET) com gráficos e imagens interativas.',
      'Implementei novas funcionalidades que ampliaram o escopo do produto e aumentaram o potencial de atração de novos clientes.',
    ],
    technologies: ['C#', '.NET', 'Vue.js', 'TypeScript', 'SQL Server', 'SST / eSocial'],
    isCurrent: true,
  },
  {
    id: 'qa-soitic',
    period: '2022 – 2025',
    role: 'Analista de Teste (Q.A.)',
    company: 'Grupo SOITIC',
    stage: 'Etapa 02 • Qualidade & Automação',
    summary:
      'Garantia de qualidade, automação de rotinas E2E e apoio direto à evolução de funcionalidades em homologação e produção, atuando próximo ao Product Owner e aos times técnicos.',
    highlights: [
      'Recebimento de fóruns e solicitações de colaboradores, avaliando a forma mais viável de aplicar adequações e correções em produção.',
      'Aplicação e manutenção de rotinas de testes automatizados com Selenium e Robot Framework.',
      'Criação de novas funcionalidades em ambiente de homologação seguindo documentação do P.O. de cada projeto e garantindo padrão no desenvolvimento.',
    ],
    technologies: ['Selenium', 'Robot Framework', 'QA', 'JIRA', 'Kanban', 'SQL Server'],
  },
  {
    id: 'analista-sistemas-soitic',
    period: '2021 – 2022',
    role: 'Analista de Sistemas',
    company: 'Grupo SOITIC',
    stage: 'Etapa 01 • Sistemas, Suporte & BI',
    summary:
      'Atuação próxima aos usuários finais com treinamentos, atualizações de sistemas Cliente/Servidor e construção de relatórios analíticos extraídos diretamente de bancos de dados.',
    highlights: [
      'Auxílio a usuários dos sistemas com treinamentos técnicos e esclarecimento de dúvidas sobre fluxos operacionais.',
      'Atualização e acompanhamento de ambientes Cliente/Servidor.',
      'Criação de relatórios e planilhas gerenciais através do sistema MyBI, extraindo dados do Banco de Dados dos usuários.',
    ],
    technologies: ['MyBI', 'SQL Server', 'MySQL', 'Cliente/Servidor', 'Treinamentos'],
  },
]
