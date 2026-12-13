import { Link } from "react-router-dom";
import { statusRoadmap } from "@/data/roadmap";

function SkillDialog({ dialogRef, skill, onClose }) {
  const status = skill ? statusRoadmap[skill.status] : null;
  const fechar = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="roadmap-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) fechar();
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] sm:max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="p-4 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs text-accent">ROADMAP / DETALHES</p>
            <h2 id="roadmap-dialog-title" className="mt-2 text-xl font-medium leading-tight wrap-break-word sm:text-3xl">{skill?.nome || "Detalhes da tecnologia"}</h2>
          </div>
          <button type="button" onClick={fechar} aria-label="Fechar detalhes" className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-xl text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent">×</button>
        </div>
        {skill && (
          <>
            <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-medium ${status.classes}`}>{status.label}</span>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{skill.descricao}</p>
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="font-medium text-ink">{skill.status === "futuro" ? "O que pretendo estudar" : "Conteúdos e conhecimentos"}</h3>
              <ul className="mt-3 space-y-2">
                {skill.topicos.map((topico) => (
                  <li key={topico} className="flex gap-3 text-sm leading-relaxed text-muted"><span className="text-accent" aria-hidden="true">•</span><span className="min-w-0 wrap-break-word">{topico}</span></li>
                ))}
              </ul>
            </div>
            {skill.certificados?.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h3 className="font-medium text-ink">Formação relacionada</h3>
                {skill.certificados.map((certificado) => (
                  <a key={certificado.url} href={certificado.url} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-xl border border-line bg-surface-raised p-4 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent">
                    <p className="text-sm font-medium text-accent">{certificado.titulo} ↗</p>
                    <p className="mt-1 text-xs text-muted">{certificado.instituicao} · {certificado.horas}h do curso completo · {certificado.conclusao}</p>
                  </a>
                ))}
              </div>
            )}
            {skill.referencia && (
              <div className="mt-6 border-t border-line pt-5">
                <h3 className="font-medium">Referência de estudo</h3>
                <a href={skill.referencia.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-accent hover:underline">{skill.referencia.titulo} ↗</a>
              </div>
            )}
            {skill.projetos.length > 0 && (
              <div className="mt-6 border-t border-line pt-5">
                <h3 className="font-medium">Aplicação em projetos</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skill.projetos.map((projeto) => <span key={projeto} className="rounded-md bg-surface-raised px-3 py-1.5 text-xs text-muted">{projeto}</span>)}
                </div>
                <Link to="/projetos" onClick={fechar} className="mt-4 inline-block text-sm text-accent hover:underline">Ver portfólio de projetos ↗</Link>
              </div>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}

export default SkillDialog;
