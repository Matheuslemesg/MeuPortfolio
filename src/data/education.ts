import type { EducationItem } from '@/types/portfolio'

export const educationData: EducationItem[] = [
  {
    id: 'estacio-ads',
    year: '2024',
    title: 'Graduação Tecnológica em Análise e Desenvolvimento de Sistemas',
    institution: 'Universidade Estácio de Sá',
    type: 'Ensino Superior',
    description:
      'Formação focada em engenharia de software, desenvolvimento web, arquitetura de sistemas, banco de dados e metodologias ágeis.',
    featured: true,
  },
  {
    id: 'elfutec-bd',
    year: '2022',
    title: 'Analista de Banco de Dados',
    institution: 'Elfutec',
    type: 'Formação Técnica',
    description:
      'Especialização prática em modelagem relacional, consultas SQL, integridade de dados e administração de bancos de dados.',
  },
  {
    id: 'senac-admin',
    year: '2015',
    title: 'Rotinas Administrativas e Informática Básica',
    institution: 'SENAC',
    type: 'Formação Complementar',
    description:
      'Base em processos organizacionais, documentação corporativa e ferramentas de produtividade de escritório.',
  },
]
