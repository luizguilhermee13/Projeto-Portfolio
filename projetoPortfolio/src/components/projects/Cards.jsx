import { coresTecnologias } from "@/data/coresTecnologias";

function Cards({ projetos }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
      {projetos.map((card) => (
        <article
          key={card.id}
          className="overflow-hidden rounded-2xl border border-line bg-surface transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
        >
          <a href={card.link} target="_blank" rel="noopener noreferrer" className="block h-full">
            <img src={card.imagem} alt={card.titulo} loading="lazy" className="aspect-16/10 w-full object-cover" />

            <div className="p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-ink">{card.titulo}</h3>

              {/* Tecnologias utilizadas */}
              <div className="mt-3 flex flex-wrap gap-2">
                {card.tecnologias.map((item) => (
                  <span
                    key={item}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${coresTecnologias[item] || "bg-surface-raised text-muted"}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}

export default Cards;
