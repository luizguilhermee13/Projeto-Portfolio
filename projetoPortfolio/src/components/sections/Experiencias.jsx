import { experiencias } from "@/data/experiencias";

function Experiencias() {
  return (
    <>
      {experiencias.map((experiencia) => (
        <article
          key={experiencia.id}
          className="grid min-w-0 grid-cols-[12px_minmax(0,1fr)] gap-x-3 gap-y-3 sm:gap-x-4 lg:grid-cols-[minmax(0,180px)_12px_minmax(0,1fr)] lg:gap-x-6 xl:grid-cols-[200px_12px_minmax(0,1fr)]"
        >
          {/* Período e empresa */}
          <div className="col-start-2 row-start-1 flex min-w-0 flex-col gap-1.5 lg:col-start-1 lg:gap-2 lg:pt-6">
            <span className="font-mono text-xs text-accent">{experiencia.periodo}</span>

            <p className="text-sm font-medium text-ink sm:text-base">{experiencia.empresa}</p>
          </div>

          {/* Linha do tempo */}
          <div aria-hidden="true" className="col-start-1 row-span-2 row-start-1 flex flex-col items-center gap-2 pt-1.5 lg:col-start-2 lg:row-span-1 lg:pt-7">
            <div className="size-3 shrink-0 rounded-full bg-accent"></div>

            <div className="w-px flex-1 bg-line"></div>
          </div>

          {/* Informações da experiência */}
          <div className="col-start-2 row-start-2 min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-6 lg:col-start-3 lg:row-start-1 lg:p-7">
            <h3 className="text-xl font-medium leading-snug text-ink lg:text-2xl">{experiencia.cargo}</h3>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{experiencia.descricao}</p>

            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-subtle sm:text-base">
              {experiencia.atividades.map((atividade) => (
                <li key={atividade}>{atividade}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </>
  );
}

export default Experiencias;
