import { Link } from "react-router-dom";

function Projetos() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
      <Link to="/" className="inline-block text-sm text-muted hover:text-ink">
        ← Voltar
      </Link>
      <h1 className="mt-6 text-4xl font-medium text-ink">Projetos</h1>
      {/* Adicione o conteúdo desta página aqui. */}
    </section>
  );
}

export default Projetos;
