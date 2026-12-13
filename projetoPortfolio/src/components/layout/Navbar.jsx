import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";

function Navbar() {
  return (
    <nav className="w-full border-b border-line-soft bg-page/95 backdrop-blur">
      <div className="mx-auto flex min-h-20 w-full max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-4 px-4 py-4 sm:px-8 lg:gap-4">
        <div className="flex min-w-0 items-center gap-5 xl:gap-10">
          <Link to="/#inicio" className="font-sans text-lg font-semibold leading-tight text-ink sm:text-2xl">
            Luiz Delila <span className="text-accent">.</span>
          </Link>

          <span className="hidden font-mono text-[11px] text-muted xl:block xl:text-xs">
            DESENVOLVEDOR FRONT-END
          </span>
        </div>

        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <div className="hidden items-center gap-6 text-sm text-muted lg:flex">
            <Link to="/#projetos" className="transition-colors hover:text-ink">
              Projetos
            </Link>
            <Link to="/#sobre" className="transition-colors hover:text-ink">
              Sobre
            </Link>
            <Link to="/roadmap" className="transition-colors hover:text-ink">
              Roadmap
            </Link>
          </div>

          <Button className="min-w-0 gap-2 px-3 text-xs sm:gap-4 sm:px-4 sm:text-sm" to="/#contato">
            Vamos Conversar
          </Button>
        </div>

        <div className="order-3 flex w-full flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-3 text-sm text-muted lg:hidden">
          <Link to="/#projetos" className="transition-colors hover:text-ink">
            Projetos
          </Link>
          <Link to="/#sobre" className="transition-colors hover:text-ink">
            Sobre
          </Link>
          <Link to="/roadmap" className="transition-colors hover:text-ink">
            Roadmap
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
