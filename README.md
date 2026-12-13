# Portfólio Pessoal — Luiz Delila

Portfólio desenvolvido em React para apresentar meus projetos, experiências profissionais, formação e evolução no desenvolvimento web. A interface foi prototipada no Figma e segue uma identidade visual própria, com layout adaptável e fundo animado em Canvas.

**[Acessar portfólio](https://projeto-portfolio-mu-opal.vercel.app/)** · [Protótipo no Figma](https://www.figma.com/proto/TZTT7VDUAMTiSJ4nqys5we/Prototipo-Portfolio-2026?node-id=1-3&p=f&t=WbrKuTLxAOeqlZXi-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1)

## Funcionalidades

- **Home:** apresentação, ferramentas, projetos em destaque e contato.
- **Projetos:** galeria com 13 projetos, capturas de tela, tecnologias e links.
- **Sobre mim:** trajetória profissional, formação acadêmica e aplicação de tecnologia em problemas reais.
- **Roadmap:** trilha interativa de conhecimentos, detalhes de cada habilidade e certificados de HTML, CSS e JavaScript.

## Tecnologias

- React e JavaScript (ES6+)
- Vite e React Router
- Tailwind CSS
- HTML5 Canvas
- Git e GitHub
- Figma
- Vercel

## Executar localmente

É necessário ter Node.js compatível com a versão do Vite e npm instalados.

```bash
git clone https://github.com/luizguilhermee13/Projeto-Portfolio.git
cd Projeto-Portfolio/projetoPortfolio
npm ci
npm run dev
```

O Vite informa o endereço local no terminal.

```bash
npm run lint     # análise estática
npm run build    # build de produção em dist/
npm run preview  # prévia do build
```

## Estrutura

```text
projetoPortfolio/
├── src/
│   ├── assets/       # Imagens dos projetos
│   ├── components/   # Layout, seções, cards, UI e roadmap
│   ├── data/         # Projetos, experiências, cores e conhecimentos
│   ├── pages/        # Home, Projetos, Sobre e Roadmap
│   ├── router/       # Rotas da aplicação
│   ├── App.jsx
│   └── index.css     # Tema e estilos globais
├── package.json
└── vercel.json       # Redirecionamento das rotas da SPA
```

Os dados são separados dos componentes para facilitar a manutenção. A Home reutiliza os quatro primeiros projetos da galeria, e as cores das tecnologias são compartilhadas entre as páginas.

## Deploy

Aplicação publicada na Vercel, com deploy a partir da branch `main`. O diretório da aplicação é `projetoPortfolio`.

## Contato

- [GitHub](https://github.com/luizguilhermee13)
- [LinkedIn](https://www.linkedin.com/in/luiz-delila-56a38a203/)

Projeto pessoal em evolução contínua.
