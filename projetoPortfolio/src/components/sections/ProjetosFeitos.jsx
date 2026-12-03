import Button from "@/components/ui/Button";
import Cards from "@/components/projects/Cards";
import projeto1Img from "@/assets/gerenciadorPneus2.png";
import projeto2Img from "@/assets/cafeteriaGoument.png";
import projeto3Img from "@/assets/pokedex.png";
import projeto4Img from "@/assets/bikcraft.png";

function ProjetosFeitos() {
  const conteudoCards = [
    {
      id: 1,
      titulo: "Gerenciador de Pneus",
      imagem: projeto1Img,
      tecnologias: [
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "JavaScript",
        "Node.js",
        "SQLite",
        "PostgreSQL",
        "Postman",
        "Supabase",
        "Render",
        "Vercel",
        "GitHub",
      ],
      link: "https://gerenciador-pneus.web.app/",
    },
    {
      id: 2,
      titulo: "Cafeteria Gourmet",
      imagem: projeto2Img,
      tecnologias: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "Vercel", "GitHub"],
      link: "https://cafeteria-projeto-psi.vercel.app/",
    },
    {
      id: 3,
      titulo: "Pokedex",
      imagem: projeto3Img,
      tecnologias: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "React", "Node.js", "Render", "GitHub"],
      link: "https://projectpokedex.onrender.com/",
    },
    {
      id: 4,
      titulo: "Bikcraft",
      imagem: projeto4Img,
      tecnologias: ["HTML5", "CSS3", "JavaScript", "GitHub"],
      link: "https://luizguilhermee13.github.io/bikcraft/",
    },
  ];

  return (
    <section id="projetos" className="w-full bg-black py-20 sm:py-24 lg:py-28">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 sm:px-8">
        <div className="flex flex-col gap-4">
          <span className="font-mono text-sm text-accent">01 / PROJETOS SELECIONADOS</span>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-4xl font-sans text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Ideias que viraram interface.
            </h2>

            <span className="font-mono text-xs text-muted sm:text-sm lg:text-right">EXPLORAÇÕES & PROJETOS CONCEITO</span>
          </div>
        </div>

        <Cards projetos={conteudoCards} />

        <div className="flex flex-col gap-5 border-t border-line-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-xs text-muted sm:text-sm">CADA PROJETO, UMA NOVA FORMA DE RESOLVER</span>
          <Button to="/projetos" className="w-full sm:w-auto">
            Ver mais Projetos
          </Button>
        </div>
      </div>
    </section>
  );
}

export default ProjetosFeitos;
