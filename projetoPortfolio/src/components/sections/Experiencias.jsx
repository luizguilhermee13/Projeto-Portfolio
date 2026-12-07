import { experiencias } from "@/data/experiencias";

function Experiencias() {
  return (
    <>
      {experiencias.map((experiencia) => (
        <article key={experiencia.id} className="grid grid-cols-1 gap-4 md:grid-cols-[200px_12px_1fr] md:gap-6">
          {/* Período e empresa */}
          <div className="flex flex-col gap-2 md:pt-6">
            <span className="font-mono text-xs text-accent">{experiencia.periodo}</span>

            <p className="font-medium text-ink">{experiencia.empresa}</p>
          </div>

          {/* Linha do tempo */}
          <div className="hidden flex-col items-center gap-2 pt-7 md:flex">
            <div className="size-3 shrink-0 rounded-full bg-accent"></div>

            <div className="w-px flex-1 bg-line"></div>
          </div>

          {/* Informações da experiência */}
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
            <h3 className="text-xl font-medium text-ink sm:text-2xl">{experiencia.cargo}</h3>

            <p className="mt-3 text-sm leading-relaxed text-muted">{experiencia.descricao}</p>

            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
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
