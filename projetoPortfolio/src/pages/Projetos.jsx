import { Link } from "react-router-dom";
import Cards from "@/components/projects/Cards";
import { projetos } from "@/data/projetos";

function Projetos() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-12 sm:gap-8 sm:px-8 sm:py-16 lg:py-20">
      <Link to="/" className="inline-flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        <span aria-hidden="true">←</span> Voltar
      </Link>
      <h1 className="text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">Projetos</h1>
      <Cards projetos={projetos} />
    </section>
  );
}

export default Projetos;
