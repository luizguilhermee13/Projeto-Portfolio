import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { certificadosRoadmap, etapasRoadmap, skillsRoadmap, statusRoadmap } from "@/data/roadmap";
import RoadmapSkill from "@/components/roadmap/RoadmapSkill";
import RoadmapConnector from "@/components/roadmap/RoadmapConnector";
import SkillDialog from "@/components/roadmap/SkillDialog";

const colunas = {
  1: "max-w-xs",
  2: "sm:grid-cols-2 sm:max-w-none",
  3: "md:grid-cols-3 md:max-w-none",
  4: "lg:grid-cols-4 lg:max-w-none",
};

function Roadmap() {
  const [skillAtiva, setSkillAtiva] = useState(null);
  const dialogRef = useRef(null);
  const totalHoras = certificadosRoadmap.reduce((total, certificado) => total + certificado.horas, 0);

  function abrirSkill(skill) {
    setSkillAtiva(skill);
    dialogRef.current?.showModal();
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
        <span aria-hidden="true">←</span> Voltar ao portfólio
      </Link>

      <div className="mt-10 flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 max-w-3xl">
          <p className="font-mono text-sm text-accent">03 / APRENDIZADO CONTÍNUO</p>
          <h1 className="mt-4 text-4xl font-medium leading-tight tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Meu roadmap<span className="text-accent">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Minha jornada do front-end ao full stack. Explore as tecnologias, os conteúdos estudados e os próximos passos.
          </p>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:shrink-0">
          <div className="min-w-0 rounded-2xl border border-line bg-surface p-3 sm:p-5">
            <p className="font-mono text-xl text-accent sm:text-2xl">{totalHoras}h</p>
            <p className="mt-1 text-xs text-muted">Formação certificada</p>
          </div>
          <div className="min-w-0 rounded-2xl border border-line bg-surface p-3 sm:p-5">
            <p className="font-mono text-xl text-accent sm:text-2xl">{certificadosRoadmap.length}</p>
            <p className="mt-1 text-xs text-muted">Cursos concluídos</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-line bg-surface/90 p-4 sm:p-5">
        <p className="font-mono text-xs text-muted">LEGENDA</p>
        {Object.entries(statusRoadmap).map(([id, status]) => (
          <div key={id} className="flex items-center gap-2 text-xs text-ink sm:text-sm">
            <span aria-hidden="true" className={`size-2 rounded-full ${status.dot}`} />
            {status.label}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">
        Selecione uma tecnologia para conhecer os tópicos, as referências e os projetos relacionados. Os status não são notas de proficiência.
      </p>

      <div className="mx-auto mt-12 max-w-5xl">
        <div className="mx-auto w-fit rounded-full border border-accent/40 bg-accent/10 px-6 py-3 text-center font-mono text-xs tracking-widest text-accent">
          INÍCIO DA JORNADA
        </div>
        <RoadmapConnector quantidade={1} />

        {etapasRoadmap.map((etapa) => (
          <section key={etapa.numero} aria-labelledby={`etapa-${etapa.numero}`}>
            <div className="mx-auto max-w-md rounded-xl border border-line bg-surface-soft px-5 py-4 text-center">
              <p className="font-mono text-xs text-accent">ETAPA {etapa.numero}</p>
              <h2 id={`etapa-${etapa.numero}`} className="mt-1 text-lg font-medium text-ink sm:text-xl">{etapa.titulo}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{etapa.descricao}</p>
            </div>
            <RoadmapConnector quantidade={etapa.skills.length} />
            <div className={`mx-auto grid w-full max-w-md grid-cols-1 gap-3 sm:gap-4 ${colunas[etapa.skills.length]}`}>
              {etapa.skills.map((id) => (
                <RoadmapSkill key={id} skill={skillsRoadmap[id]} onSelect={abrirSkill} />
              ))}
            </div>
            <RoadmapConnector quantidade={etapa.skills.length} convergir />
          </section>
        ))}
        <div className="mx-auto max-w-lg rounded-2xl border border-accent/40 bg-surface p-6 text-center sm:p-8">
          <p className="font-mono text-xs text-accent">EM CONSTANTE EVOLUÇÃO</p>
          <h2 className="mt-3 text-2xl font-medium text-ink">Aprender construindo.</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">Cada projeto é uma oportunidade de aplicar e consolidar o conhecimento.</p>
          <Link to="/projetos" className="mt-5 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-page transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            Explorar projetos <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
        </div>
      </div>

      <section aria-labelledby="certificados-titulo" className="mt-16 border-t border-line pt-10 sm:mt-20">
        <p className="font-mono text-xs text-accent">FORMAÇÃO / ORIGAMID</p>
        <h2 id="certificados-titulo" className="mt-3 text-3xl font-medium text-ink">Certificados.</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {certificadosRoadmap.map((certificado) => (
            <a key={certificado.url} href={certificado.url} target="_blank" rel="noopener noreferrer" className="group flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              <div className="min-w-0">
                <p className="font-mono text-xs text-accent">{certificado.instituicao} / {certificado.horas} HORAS</p>
                <h3 className="mt-2 text-lg font-medium text-ink">{certificado.titulo}</h3>
                <p className="mt-1 text-xs text-muted">Concluído em {certificado.conclusao}</p>
              </div>
              <span aria-hidden="true" className="shrink-0 text-xl text-accent">↗</span>
            </a>
          ))}
        </div>
      </section>

      <SkillDialog dialogRef={dialogRef} skill={skillAtiva} onClose={() => setSkillAtiva(null)} />
    </section>
  );
}

export default Roadmap;
