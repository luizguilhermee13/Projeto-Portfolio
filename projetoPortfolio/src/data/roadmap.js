// Conteúdo editável: certificados Origamid, experiência declarada e projetos do portfólio.
// Os status indicam a origem do aprendizado, não porcentagens de domínio.
export const certificadosRoadmap = [
  {
    "titulo": "HTML e CSS para Iniciantes",
    "instituicao": "Origamid",
    "horas": 46,
    "conclusao": "13/08/2026",
    "url": "https://origamid.com/certificate/720e9aea33"
  },
  {
    "titulo": "JavaScript Completo ES6",
    "instituicao": "Origamid",
    "horas": 74,
    "conclusao": "14/10/2026",
    "url": "https://origamid.com/certificate/c32d02e59f"
  }
];

export const statusRoadmap = {
  "certificado": {
    "label": "Curso concluído",
    "classes": "text-emerald-300 bg-emerald-400/10",
    "dot": "bg-emerald-400"
  },
  "pratica": {
    "label": "Em prática",
    "classes": "text-accent bg-accent/10",
    "dot": "bg-accent"
  },
  "basico": {
    "label": "Básico",
    "classes": "text-amber-300 bg-amber-400/10",
    "dot": "bg-amber-400"
  },
  "futuro": {
    "label": "Próximo passo",
    "classes": "text-muted bg-surface-raised",
    "dot": "bg-muted"
  }
};

export const skillsRoadmap = {
  "html": {
    "id": "html",
    "nome": "HTML5",
    "sigla": "HTML",
    "status": "certificado",
    "resumo": "Estrutura e semântica da web",
    "descricao": "Conteúdo estudado no curso de HTML e CSS para Iniciantes, com aplicação na construção de páginas.",
    "topicos": [
      "Estrutura HTML, tags e caminhos de links",
      "Semântica, acessibilidade e pontos de referência",
      "Listas, navegação, imagens e formulários",
      "Organização de páginas e otimizações"
    ],
    "certificados": [
      {
        "titulo": "HTML e CSS para Iniciantes",
        "instituicao": "Origamid",
        "horas": 46,
        "conclusao": "13/08/2026",
        "url": "https://origamid.com/certificate/720e9aea33"
      }
    ],
    "projetos": [
      "Bikcraft",
      "Cafeteria Gourmet"
    ]
  },
  "css": {
    "id": "css",
    "nome": "CSS3",
    "sigla": "CSS",
    "status": "certificado",
    "resumo": "Estilos, layouts e responsividade",
    "descricao": "Formação em CSS com exercícios de posicionamento e desenvolvimento de interfaces responsivas.",
    "topicos": [
      "Seletores, especificidade, box model e display",
      "Flexbox, Grid, alinhamento e posicionamento",
      "Media queries, unidades, max-width e object-fit",
      "Tipografia, cores, backgrounds e sombras",
      "Pseudo-classes, pseudo-elementos, propriedades customizadas e CSS utilitário",
      "Modo claro e escuro"
    ],
    "certificados": [
      {
        "titulo": "HTML e CSS para Iniciantes",
        "instituicao": "Origamid",
        "horas": 46,
        "conclusao": "13/08/2026",
        "url": "https://origamid.com/certificate/720e9aea33"
      }
    ],
    "projetos": [
      "Bikcraft",
      "Portfólio Pessoal"
    ]
  },
  "js": {
    "id": "js",
    "nome": "JavaScript",
    "sigla": "JS",
    "status": "certificado",
    "resumo": "Lógica e interatividade",
    "descricao": "Conteúdo programático do curso JavaScript Completo ES6. A conclusão do curso não representa domínio avançado de todos os temas.",
    "topicos": [
      "Variáveis, tipos, operadores, condicionais e escopo",
      "Funções, arrays, objetos, loops e métodos de iteração",
      "DOM, eventos, atributos, formulários e LocalStorage",
      "Constructor functions, prototypes, classes, get/set e extends",
      "Destructuring, rest/spread, closures e módulos",
      "Promises, fetch, JSON, API/HTTP e async/await",
      "RegExp, debounce, debugging, ESLint, NPM, Webpack e Babel"
    ],
    "certificados": [
      {
        "titulo": "JavaScript Completo ES6",
        "instituicao": "Origamid",
        "horas": 74,
        "conclusao": "14/10/2026",
        "url": "https://origamid.com/certificate/c32d02e59f"
      }
    ],
    "projetos": [
      "Pokédex",
      "To Do",
      "Carrinho de Hamburgueria"
    ]
  },
  "git": {
    "id": "git",
    "nome": "Git e GitHub",
    "sigla": "GIT",
    "cor": "GitHub",
    "status": "basico",
    "resumo": "Versionamento com GitHub Desktop",
    "descricao": "Conhecimento básico declarado, com uso do GitHub Desktop para versionar e publicar alterações. Curso em Vídeo como referência de estudo, sem alegação de certificado.",
    "topicos": [
      "Clonar repositórios",
      "Adicionar e enviar arquivos",
      "Criar commits",
      "Enviar alterações com push",
      "Uso do GitHub Desktop"
    ],
    "referencia": {
      "titulo": "Git e GitHub — Curso em Vídeo",
      "url": "https://www.cursoemvideo.com/curso/curso-de-git-e-github/"
    },
    "projetos": []
  },
  "tailwind": {
    "id": "tailwind",
    "nome": "Tailwind CSS",
    "sigla": "TW",
    "status": "pratica",
    "resumo": "Estilização por classes utilitárias",
    "descricao": "Utilizado na construção e adaptação de interfaces nos projetos do portfólio.",
    "topicos": [
      "Classes utilitárias e estilos responsivos",
      "Flexbox, grid, espaçamentos e cores",
      "Componentização visual e reaproveitamento de estilos"
    ],
    "projetos": [
      "Portfólio Pessoal",
      "Pokédex",
      "Cafeteria Gourmet"
    ]
  },
  "react": {
    "id": "react",
    "nome": "React",
    "sigla": "RE",
    "status": "pratica",
    "resumo": "Interfaces com componentes",
    "descricao": "Em desenvolvimento por meio de projetos, com foco em organização de componentes e interfaces dinâmicas.",
    "topicos": [
      "JSX e componentes reutilizáveis",
      "Props, arrays, renderização de listas e keys",
      "Estados e efeitos (useState e useEffect)",
      "Renderização condicional e eventos",
      "Rotas e navegação SPA com React Router"
    ],
    "projetos": [
      "Portfólio Pessoal",
      "Pokédex",
      "Gerenciador de Pneus"
    ]
  },
  "vite": {
    "id": "vite",
    "nome": "Vite e npm",
    "sigla": "NPM",
    "cor": "Vite",
    "status": "pratica",
    "resumo": "Ambiente e dependências",
    "descricao": "Ferramentas usadas para iniciar, desenvolver e gerar builds das aplicações React.",
    "topicos": [
      "Instalação e gerenciamento de dependências",
      "Scripts de desenvolvimento e build",
      "Organização de aplicações e importação de módulos"
    ],
    "projetos": [
      "Portfólio Pessoal",
      "Pokédex"
    ]
  },
  "apis": {
    "id": "apis",
    "nome": "API REST",
    "sigla": "API",
    "status": "pratica",
    "resumo": "Integração entre aplicações",
    "descricao": "Estudo de HTTP e consumo de APIs, aplicado em projetos de consulta de dados.",
    "topicos": [
      "Requisições HTTP, fetch e JSON",
      "Promises e async/await",
      "Integração com APIs externas",
      "Postman como ferramenta de apoio"
    ],
    "certificados": [
      {
        "titulo": "JavaScript Completo ES6",
        "instituicao": "Origamid",
        "horas": 74,
        "conclusao": "14/10/2026",
        "url": "https://origamid.com/certificate/c32d02e59f"
      }
    ],
    "projetos": [
      "Pokédex",
      "TMDB - Filmes e Séries"
    ]
  },
  "node": {
    "id": "node",
    "nome": "Node.js",
    "sigla": "NODE",
    "status": "basico",
    "resumo": "Rotas e integração com banco",
    "descricao": "Conhecimento básico declarado em desenvolvimento de back-end com Node.js e Express.",
    "topicos": [
      "Criação de servidor e rotas básicas",
      "Recebimento e retorno de dados em JSON",
      "Conexão da aplicação ao banco de dados"
    ],
    "projetos": [
      "Pokédex",
      "Miranda Treinamentos"
    ]
  },
  "sql": {
    "id": "sql",
    "nome": "SQL",
    "sigla": "SQL",
    "cor": "PostgreSQL",
    "status": "basico",
    "resumo": "Consultas e operações CRUD",
    "descricao": "Conhecimento básico de consultas SQL, limitado às operações declaradas.",
    "topicos": [
      "SELECT — consultar registros",
      "INSERT — inserir registros",
      "UPDATE — atualizar registros",
      "DELETE — excluir registros"
    ],
    "projetos": [
      "Gerenciador de Pneus"
    ]
  },
  "db": {
    "id": "db",
    "nome": "Supabase",
    "sigla": "DB",
    "status": "pratica",
    "resumo": "Persistência e integração de dados",
    "descricao": "Contato prático com bancos relacionais e integração de aplicações via Supabase. Não implica domínio de administração ou segurança de banco.",
    "topicos": [
      "Conexão do cliente ao Supabase",
      "Leitura e gravação de dados",
      "Contato com PostgreSQL e SQLite em projetos"
    ],
    "projetos": [
      "Gerenciador de Pneus",
      "Miranda Treinamentos"
    ]
  },
  "deploy": {
    "id": "deploy",
    "nome": "Deploy",
    "sigla": "WEB",
    "cor": "Vercel",
    "status": "pratica",
    "resumo": "Publicação de aplicações",
    "descricao": "Experiência prática com plataformas utilizadas nos projetos pessoais.",
    "topicos": [
      "Publicação de front-end na Vercel e Firebase Hosting",
      "Publicação de aplicações no Render",
      "GitHub Pages para sites estáticos",
      "Contato com configuração de builds e rotas SPA"
    ],
    "projetos": [
      "Portfólio Pessoal",
      "Pokédex",
      "Bikcraft"
    ]
  },
  "quality": {
    "id": "quality",
    "nome": "Testes e qualidade",
    "sigla": "QA",
    "status": "futuro",
    "resumo": "Próxima etapa de aprofundamento",
    "descricao": "Objetivo sugerido para ampliar a confiabilidade do código, sem declarar experiência avançada.",
    "topicos": [
      "Testes unitários e de integração",
      "Testes de componentes e fluxos",
      "Automação de validações e CI/CD"
    ],
    "projetos": []
  },
  "security": {
    "id": "security",
    "nome": "Segurança e autenticação",
    "sigla": "SEC",
    "status": "futuro",
    "resumo": "Aprofundar proteção das aplicações",
    "descricao": "Próximo passo de estudo, além do contato com autenticação em aplicações existentes.",
    "topicos": [
      "Autenticação e autorização",
      "Validação de entradas e tratamento de erros",
      "Políticas de acesso e proteção de credenciais"
    ],
    "projetos": []
  },
  "advanced": {
    "id": "advanced",
    "nome": "SQL e back-end",
    "sigla": "DEV",
    "status": "futuro",
    "resumo": "Evolução rumo a full stack",
    "descricao": "Trilha sugerida para avançar além das operações básicas e estruturar serviços mais robustos.",
    "topicos": [
      "JOIN, GROUP BY e consultas relacionais",
      "Modelagem de dados, índices e transações",
      "Arquitetura de APIs, middlewares e testes"
    ],
    "projetos": []
  }
};

export const etapasRoadmap = [
  {
    "numero": "01",
    "titulo": "Fundamentos da web",
    "descricao": "A base de tudo o que construo.",
    "skills": [
      "html",
      "css",
      "js"
    ]
  },
  {
    "numero": "02",
    "titulo": "Desenvolvimento front-end",
    "descricao": "Do código à interface.",
    "skills": [
      "git",
      "tailwind",
      "react",
      "vite"
    ]
  },
  {
    "numero": "03",
    "titulo": "Integração e back-end",
    "descricao": "Conectando interfaces, serviços e dados.",
    "skills": [
      "apis",
      "node",
      "sql",
      "db"
    ]
  },
  {
    "numero": "04",
    "titulo": "Publicação",
    "descricao": "Projetos disponíveis na web.",
    "skills": [
      "deploy"
    ]
  },
  {
    "numero": "05",
    "titulo": "Próximos passos",
    "descricao": "Objetivos de aprendizado — não habilidades já dominadas.",
    "skills": [
      "quality",
      "security",
      "advanced"
    ]
  }
];
