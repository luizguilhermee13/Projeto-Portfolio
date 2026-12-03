const coresTecnologias = {
  HTML5: "bg-orange-500/10 text-orange-400",
  CSS3: "bg-blue-500/10 text-blue-400",
  JavaScript: "bg-yellow-500/10 text-yellow-400",
  React: "bg-cyan-500/10 text-cyan-400",
  "Tailwind CSS": "bg-sky-500/10 text-sky-400",
  "Node.js": "bg-green-500/10 text-green-400",
  Python: "bg-yellow-500/10 text-yellow-300",
  Supabase: "bg-emerald-500/10 text-emerald-400",
  Postman: "bg-orange-500/10 text-orange-400",
  GitHub: "bg-gray-500/10 text-gray-300",
  PostgreSQL: "bg-blue-500/10 text-blue-300",
  SQLite: "bg-sky-500/10 text-sky-300",
  Vercel: "bg-white/10 text-white",
  Render: "bg-purple-500/10 text-purple-400",
};

function Cards({ projetos }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
      {projetos.map((card) => (
        <article
          key={card.id}
          className="overflow-hidden rounded-2xl border border-line bg-surface transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
        >
          <a href={card.link} target="_blank" rel="noopener noreferrer" className="block h-full">
            <img src={card.imagem} alt={card.titulo} className="aspect-16/10 w-full object-cover" />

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
