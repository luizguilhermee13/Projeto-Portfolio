import projeto1Img from "@/assets/gerenciadorPneus2.png";
import projeto2Img from "@/assets/cafeteriaGoument.png";
import projeto3Img from "@/assets/pokedex.png";
import projeto4Img from "@/assets/bikcraft.png";

function Cards() {
  const conteudoCards = [
    {
      id: 1,
      titulo: "Gerenciador de Pneus",
      imagem: projeto1Img,
      tecnologias: "HTML5 , CSS3 , TAILWIND CSS, Javascript, Node , SQLITE/POSTGRE , Postman , Supabase , Render, Vencel e GitHub",
      link: "https://gerenciador-pneus.web.app/",
    },
    {
      id: 2,
      titulo: "Cafeteria Gourmet",
      imagem: projeto2Img,
      tecnologias: "HTML5 , CSS3 , TAILWIND CSS, Javascript, Vencel e GitHub",
      link: "https://cafeteria-projeto-psi.vercel.app/",
    },
    {
      id: 3,
      titulo: "Pokedex",
      imagem: projeto3Img,
      tecnologias: "HTML5 , CSS3 , TAILWIND CSS, Javascript, React, Node , Render e GitHub",
      link: "https://projectpokedex.onrender.com/",
    },
    {
      id: 4,
      titulo: "Bikcraft",
      imagem: projeto4Img,
      tecnologias: "HTML5 , CSS3, Javascript e GitHub",
      link: "https://luizguilhermee13.github.io/bikcraft/",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
      {conteudoCards.map((card) => (
        <article
          key={card.id}
          className="overflow-hidden rounded-2xl border border-line bg-surface transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
        >
          <a href={card.link} target="_blank" rel="noopener noreferrer">
            <img src={card.imagem} alt={card.titulo} className="aspect-16/10 w-full object-cover" />

            <div className="p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-ink">{card.titulo}</h3>
              <p className="mt-1 text-sm text-muted">{card.tecnologias}</p>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}

export default Cards;
