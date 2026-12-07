import { Link } from "react-router-dom";
import Experiencias from "../components/sections/Experiencias";
import Button from "@/components/ui/Button";
import { coresTecnologias } from "@/data/coresTecnologias";

function Sobre() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
      {/* sobre Header */}
      <div className="flex flex-col gap-4">
        <span className="font-mono text-sm text-accent">02 / TRAJETÓRIA PROFISSIONAL</span>

        <div className="flex flex-col gap-4 ">
          <h1 className="max-w-4xl font-sans text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">Minha trajetória.</h1>

          <span className="font-mono text-xs text-muted sm:text-sm w-200">
            Da rotina operacional ao desenvolvimento web: experiências que despertaram meu interesse em tecnologia e na melhoria de
            processos.
          </span>

          <Link to="/" className="inline-block text-sm text-muted hover:text-ink mb-2">
            <span className="text-accent">←</span> Voltar
          </Link>
        </div>
      </div>

      {/* Experiências */}
      <div className="mt-16 flex flex-col gap-5 border-2 border-zinc-950 py-4 mb-8">
        <span className="font-mono text-sm text-accent">01 / EXPERIÊNCIA PROFISSIONAL</span>
        <h2 className="max-w-4xl font-sans text-4xl leading-tight tracking-tight text-ink ">Onde minha trajetória começou.</h2>
        <Experiencias />
      </div>

      {/* Tecnologia na prática */}
      <div className="mt-20 flex flex-col gap-8">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-sm text-accent">03 / TECNOLOGIA NA PRÁTICA</span>

          <h2 className="max-w-4xl font-sans text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
            Transformando problemas em soluções.
          </h2>
        </div>

        {/* Desafio e solução */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          {/* Desafio */}
          <div className="flex flex-col gap-4">
            <span className="font-mono text-xs text-accent">O DESAFIO</span>

            <h3 className="text-2xl font-medium text-ink sm:text-3xl">Informações dispersas.</h3>

            <p className="leading-relaxed text-muted">
              Na rotina de gestão de pneus, o controle de informações em diferentes planilhas despertou a ideia de centralizar os dados e
              facilitar o acompanhamento dos processos.
            </p>
          </div>

          {/* Solução */}
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-7">
            <span className="font-mono text-xs text-accent">A SOLUÇÃO / PROJETO PESSOAL</span>

            <h3 className="text-2xl font-medium text-ink sm:text-3xl">Gerenciador de Pneus</h3>

            <p className="leading-relaxed text-muted">
              Sistema web em evolução para controle de estoque, movimentações, recapagem e indicadores de frota.
            </p>

            {/* Tecnologias utilizadas */}
            <ul className="flex flex-wrap gap-2">
              {["React", "Supabase", "Tailwind CSS"].map((item) => (
                <li
                  key={item}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${coresTecnologias[item] || "bg-surface-raised text-muted"}`}
                >
                  {item}
                </li>
              ))}
            </ul>

            {/* Botão */}
            <div className="mt-2">
              <Button to="/projetos">Conhecer o projeto</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Formação acadêmica */}
      <div className="mt-20 flex flex-col gap-8">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-sm text-accent">04 / FORMAÇÃO ACADÊMICA</span>

          <h2 className="max-w-4xl font-sans text-3xl leading-tight tracking-tight text-ink sm:text-4xl">Uma jornada de aprendizado.</h2>
        </div>

        {/* Cards de formação */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Sistemas de Informação */}
          <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 sm:p-7">
            <span className="font-mono text-xs text-accent">FEV 2019 — DEZ 2024</span>

            <h3 className="text-xl font-medium text-ink sm:text-2xl">Sistemas de Informação</h3>

            <p className="text-sm text-muted">UNICID · Bacharelado</p>

            <span className="font-mono text-xs text-muted">CONCLUÍDO</span>
          </div>

          {/* Análise e Desenvolvimento de Sistemas */}
          <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 sm:p-7">
            <span className="font-mono text-xs text-accent">AGO 2026 — DEZ 2028 (PREVISÃO)</span>

            <h3 className="text-xl font-medium text-ink sm:text-2xl">Análise e Desenvolvimento de Sistemas</h3>

            <p className="text-sm text-muted">Estácio de Limeira · Tecnólogo</p>

            <span className="font-mono text-xs text-muted">EM ANDAMENTO</span>
          </div>

          {/* Formação complementar */}
          <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 md:col-span-2">
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium text-ink">Formação complementar</h3>

              <p className="text-sm leading-relaxed text-muted">
                HTML, CSS e JavaScript — Origamid. Veja os conteúdos estudados e os próximos passos no roadmap.
              </p>
            </div>

            <Button to="/roadmap" className="w-full shrink-0 sm:w-auto">
              Explorar roadmap
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
