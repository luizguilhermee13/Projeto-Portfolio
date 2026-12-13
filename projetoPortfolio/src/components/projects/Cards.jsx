import { coresTecnologias } from "@/data/coresTecnologias";

function Cards({ projetos }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
      {projetos.map((card) => (
        <article
          key={card.id}
          className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface transition-transform duration-300 motion-safe:hover:-translate-y-1 focus-within:border-accent cursor-pointer"
        >
          <a href={card.link} target="_blank" rel="noopener noreferrer" className="block h-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent">
            <img src={card.imagem} alt={card.titulo} loading="lazy" className="block aspect-16/10 w-full object-cover" />

            <div className="p-4 sm:p-5">
              <h3 className="text-lg font-semibold leading-snug wrap-break-word text-ink">{card.titulo}</h3>

              {/* Tecnologias utilizadas */}
              <div className="mt-3 flex flex-wrap gap-2">
                {card.tecnologias.map((item) => (
                  <span
                    key={item}
                    className={`max-w-full rounded-md px-2.5 py-1 text-xs font-medium wrap-break-word ${coresTecnologias[item] || "bg-surface-raised text-muted"}`}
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
