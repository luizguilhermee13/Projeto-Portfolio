import { Link } from "react-router-dom";
import Experiencias from "@/components/sections/Experiencias";
import Button from "@/components/ui/Button";
import { coresTecnologias } from "@/data/coresTecnologias";

function Sobre() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
      {/* Cabeçalho da página */}
      <div className="flex flex-col gap-4">
        <span className="font-mono text-sm text-accent">02 / TRAJETÓRIA PROFISSIONAL</span>

        <div className="flex flex-col gap-4 sm:gap-5">
          <h1 className="max-w-4xl font-sans text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl xl:text-7xl">Minha trajetória.</h1>

          <p className="w-full max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            Da rotina operacional ao desenvolvimento web: experiências que despertaram meu interesse em tecnologia e na melhoria de
            processos.
          </p>

          <Link to="/" className="inline-flex w-fit items-center gap-2 rounded-sm text-sm text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            <span aria-hidden="true" className="text-accent">←</span> Voltar
          </Link>
        </div>
      </div>

      {/* Experiências */}
      <section aria-labelledby="sobre-experiencias" className="mt-14 flex flex-col gap-6 border-t border-line-soft pt-10 sm:mt-20 sm:gap-8 sm:pt-14 lg:mt-24">
        <div className="flex flex-col gap-3 sm:gap-4">
          <span className="font-mono text-sm text-accent">01 / EXPERIÊNCIA PROFISSIONAL</span>
          <h2 id="sobre-experiencias" className="max-w-4xl font-sans text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Onde minha trajetória começou.
          </h2>
        </div>
        <div className="flex flex-col gap-6 sm:gap-5">
          <Experiencias />
        </div>
      </section>

      {/* Tecnologia na prática */}
      <section aria-labelledby="sobre-tecnologia" className="mt-14 flex flex-col gap-6 border-t border-line-soft pt-10 sm:mt-20 sm:gap-8 sm:pt-14 lg:mt-24">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-sm text-accent">02 / TECNOLOGIA NA PRÁTICA</span>

          <h2 id="sobre-tecnologia" className="max-w-4xl font-sans text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Transformando problemas em soluções.
          </h2>
        </div>

        {/* Desafio e solução */}
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:gap-10">
          {/* Desafio */}
          <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
            <span className="font-mono text-xs text-accent">O DESAFIO</span>

            <h3 className="text-xl font-medium leading-snug text-ink sm:text-2xl lg:text-3xl">Informações dispersas.</h3>

            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Na rotina de gestão de pneus, o controle de informações em diferentes planilhas despertou a ideia de centralizar os dados e
              facilitar o acompanhamento dos processos.
            </p>
          </div>

          {/* Solução */}
          <div className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:p-7">
            <span className="font-mono text-xs text-accent">A SOLUÇÃO / PROJETO PESSOAL</span>

            <h3 className="text-xl font-medium leading-snug text-ink sm:text-2xl lg:text-3xl">Gerenciador de Pneus</h3>

            <p className="text-sm leading-relaxed text-muted sm:text-base">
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
              <Button to="/projetos" className="w-full sm:w-auto">Conhecer o projeto</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Formação acadêmica */}
      <section aria-labelledby="sobre-formacao" className="mt-14 flex flex-col gap-6 border-t border-line-soft pt-10 sm:mt-20 sm:gap-8 sm:pt-14 lg:mt-24">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-4">
          <span className="font-mono text-sm text-accent">03 / FORMAÇÃO ACADÊMICA</span>

          <h2 id="sobre-formacao" className="max-w-4xl font-sans text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">Uma jornada de aprendizado.</h2>
        </div>

        {/* Cards de formação */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Sistemas de Informação */}
          <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:p-7">
            <span className="font-mono text-xs text-accent">FEV 2019 — DEZ 2024</span>

            <h3 className="text-xl font-medium leading-snug text-ink lg:text-2xl">Sistemas de Informação</h3>

            <p className="text-sm leading-relaxed text-muted sm:text-base">UNICID · Bacharelado</p>

            <span className="mt-auto pt-1 font-mono text-xs text-muted">CONCLUÍDO</span>
          </div>

          {/* Análise e Desenvolvimento de Sistemas */}
          <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:p-7">
            <span className="font-mono text-xs text-accent">AGO 2026 — DEZ 2028 (PREVISÃO)</span>

            <h3 className="text-xl font-medium leading-snug text-ink lg:text-2xl">Análise e Desenvolvimento de Sistemas</h3>

            <p className="text-sm leading-relaxed text-muted sm:text-base">Estácio de Limeira · Tecnólogo</p>

            <span className="mt-auto pt-1 font-mono text-xs text-muted">EM ANDAMENTO</span>
          </div>

          {/* Formação complementar */}
          <div className="flex min-w-0 flex-col gap-5 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 md:col-span-2 lg:gap-8">
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h3 className="text-xl font-medium text-ink">Formação complementar</h3>

              <p className="text-sm leading-relaxed text-muted sm:text-base">
                HTML, CSS e JavaScript — Origamid. Veja os conteúdos estudados e os próximos passos no roadmap.
              </p>
            </div>

            <Button to="/roadmap" className="w-full shrink-0 sm:w-auto">
              Explorar roadmap
            </Button>
          </div>
        </div>
      </section>
    </section>
  );
}

export default Sobre;
