import { coresTecnologias } from "@/data/coresTecnologias";
import { statusRoadmap } from "@/data/roadmap";

function RoadmapSkill({ skill, onSelect }) {
  const status = statusRoadmap[skill.status];
  const cor = coresTecnologias[skill.cor || skill.nome] || "bg-accent/10 text-accent";

  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      aria-haspopup="dialog"
      className="group flex h-full w-full min-w-0 cursor-pointer flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-left transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-4 xl:p-5"
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className={`inline-flex h-10 min-w-10 items-center justify-center rounded-lg px-2 font-mono text-xs font-semibold ${cor}`}>{skill.sigla}</span>
        <span className="text-lg text-muted transition-colors group-hover:text-accent" aria-hidden="true">↗</span>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold leading-snug wrap-break-word text-ink">{skill.nome}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">{skill.resumo}</p>
      </div>
      <span className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-medium ${status.classes}`}>
        <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${status.dot}`} />
        {status.label}
      </span>
    </button>
  );
}

export default RoadmapSkill;
