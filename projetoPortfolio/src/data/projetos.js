import projeto1Img from "@/assets/gerenciadorPneus2.png";
import projeto2Img from "@/assets/cafeteriaGoument.png";
import projeto3Img from "@/assets/pokedex.png";
import projeto4Img from "@/assets/bikcraft.png";
import projeto5Img from "@/assets/projetoTMDB.png";
import projeto6Img from "@/assets/temp.jpg";
import projeto7Img from "@/assets/google.png";
import projeto8Img from "@/assets/projetoTodo.png";
import projeto9Img from "@/assets/projetoCarrinho.png";
import projeto10Img from "@/assets/projetoYtApi.png";
import projeto11Img from "@/assets/projetoTwitter.png";
import projeto12Img from "@/assets/projetoPortfolio.png";

import imagemPadrao from "@/assets/temp.jpg";

// Os quatro primeiros projetos são exibidos na Home com slice(0, 4).
// Nos demais, substitua imagemPadrao quando adicionar as respectivas imagens.
// Gerenciador de Pneus: tecnologias incluem a evolução das versões anterior e atual.
export const projetos = [
  {
    id: 1,
    titulo: "Gerenciador de Pneus",
    imagem: projeto1Img,
    descricao:
      "Sistema web para controle, gestão e rastreabilidade de pneus de frotas, desenvolvido com base em experiências operacionais.",
    tecnologias: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "SQLite",
      "PostgreSQL",
      "Supabase",
      "Chart.js",
      "Recharts",
      "Firebase",
      "Render",
      "Vercel",
      "GitHub",
    ],
    link: "https://gerenciador-pneus.web.app/",
    repositorio: "https://github.com/luizguilhermee13/GerenciadorPneus",
  },
  {
    id: 2,
    titulo: "Cafeteria Gourmet",
    imagem: projeto2Img,
    descricao:
      "Sistema de cafeteria desenvolvido originalmente como TCC de Sistemas de Informação, atualmente em processo de reestruturação para React.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "React", "Vite", "React Router", "Tailwind CSS", "Vercel", "GitHub"],
    link: "https://cafeteria-projeto-psi.vercel.app/",
    repositorio: "https://github.com/luizguilhermee13/cafeteria-projeto",
  },
  {
    id: 3,
    titulo: "Pokédex",
    imagem: projeto3Img,
    descricao: "Aplicação integrada à PokéAPI para pesquisar Pokémon, visualizar informações e gerenciar favoritos.",
    tecnologias: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PokéAPI",
      "LocalStorage",
      "Render",
      "GitHub",
    ],
    link: "https://projectpokedex.onrender.com/",
    repositorio: "https://github.com/luizguilhermee13/ProjectPokedex",
  },
  {
    id: 4,
    titulo: "Bikcraft",
    imagem: projeto4Img,
    descricao: "Site responsivo de uma empresa fictícia de bicicletas elétricas, desenvolvido durante o curso da Origamid.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Formspree", "GitHub Pages", "GitHub"],
    link: "https://luizguilhermee13.github.io/bikcraft/",
    repositorio: "https://github.com/luizguilhermee13/bikcraft",
  },
  {
    id: 5,
    titulo: "Miranda Treinamentos",
    imagem: imagemPadrao,
    descricao: "Aplicação web progressiva para cadastro e consulta de locais e equipamentos de segurança, utilizando QR Codes.",
    tecnologias: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Supabase",
      "PostgreSQL",
      "PWA",
      "QR Code",
      "Firebase",
      "GitHub",
    ],
    link: "https://github.com/luizguilhermee13/Miranda-Treinamentos",
    repositorio: "https://github.com/luizguilhermee13/Miranda-Treinamentos",
  },
  {
    id: 6,
    titulo: "TMDB - Filmes e Séries",
    imagem: projeto5Img,
    descricao:
      "Aplicação desenvolvida para praticar o consumo de APIs no React, apresentando informações de filmes e séries através da API do TMDB.",
    tecnologias: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Vite",
      "React Router",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "API REST",
      "GitHub",
    ],
    link: "https://github.com/luizguilhermee13/ProjetoTMDB_Api",
    repositorio: "https://github.com/luizguilhermee13/ProjetoTMDB_Api",
  },
  {
    id: 7,
    titulo: "Guia Ansal - Gestão de Pneus",
    imagem: projeto6Img,
    descricao: "Central de guias operacionais e materiais de treinamento para auxiliar colaboradores nos processos de gestão de pneus.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "GitHub"],
    link: "https://github.com/luizguilhermee13/GuiaPneusAnsal",
    repositorio: "https://github.com/luizguilhermee13/GuiaPneusAnsal",
  },
  {
    id: 8,
    titulo: "Landing-Page Google",
    imagem: projeto7Img,
    descricao: "landing page Google",
    tecnologias: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "GitHub"],
    link: "https://github.com/luizguilhermee13/sistema-ocr-backend",
    repositorio: "https://github.com/luizguilhermee13/sistema-ocr-backend",
  },
  {
    id: 9,
    titulo: "To Do - Gerenciador de Tarefas",
    imagem: projeto8Img,
    descricao: "Aplicação de gerenciamento de tarefas e categorias, desenvolvida para praticar lógica de programação e manipulação do DOM.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "GitHub"],
    link: "https://github.com/luizguilhermee13/To_do",
    repositorio: "https://github.com/luizguilhermee13/To_do",
  },
  {
    id: 10,
    titulo: "Carrinho de Hamburgueria",
    imagem: projeto9Img,
    descricao: "Interface de pedidos de uma hamburgueria com carrinho de compras, cálculo de valores e armazenamento local.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "LocalStorage", "GitHub"],
    link: "https://github.com/luizguilhermee13/carrinhoHamburgueria",
    repositorio: "https://github.com/luizguilhermee13/carrinhoHamburgueria",
  },
  {
    id: 11,
    titulo: "YouTube API",
    imagem: projeto10Img,
    descricao: "Interface inspirada no YouTube, desenvolvida para praticar requisições assíncronas e renderização dinâmica de dados.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "YouTube Data API", "API REST", "GitHub"],
    link: "https://github.com/luizguilhermee13/youtubeApi",
    repositorio: "https://github.com/luizguilhermee13/youtubeApi",
  },
  {
    id: 12,
    titulo: "Miniprojetos Front-End",
    imagem: projeto11Img,
    descricao:
      "Coleção de projetos desenvolvidos durante os estudos de front-end, incluindo busca de CEP, jogo da velha e clones de interfaces.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "API REST", "GitHub"],
    link: "https://github.com/luizguilhermee13/Projetos_Curtos_Front-End",
    repositorio: "https://github.com/luizguilhermee13/Projetos_Curtos_Front-End",
  },
  {
    id: 13,
    titulo: "Portfólio Pessoal",
    imagem: projeto12Img,
    descricao:
      "Portfólio pessoal desenvolvido para apresentar projetos, conhecimentos e trajetória profissional, com identidade visual prototipada no Figma.",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "React", "Vite", "React Router", "Tailwind CSS", "Canvas", "Figma", "Vercel", "GitHub"],
    link: "https://projeto-portfolio-mu-opal.vercel.app/",
    repositorio: "https://github.com/luizguilhermee13/Projeto-Portfolio",
  },
];
