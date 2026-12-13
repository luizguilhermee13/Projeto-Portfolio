// As ramificações conectam o centro de cada etapa ao centro de cada card.
// Em telas pequenas, a trilha é vertical para evitar rolagem horizontal.
function RoadmapConnector({ quantidade, convergir = false }) {
  const linhaVertical = { 1: "", 2: "sm:hidden", 3: "md:hidden", 4: "lg:hidden" }[quantidade];
  const ramificacoes = { 1: "hidden", 2: "hidden sm:block", 3: "hidden md:block", 4: "hidden lg:block" }[quantidade];
  const largura = 1000;
  const centro = largura / 2;
  const centros = Array.from({ length: quantidade }, (_, i) => ((i + 0.5) / quantidade) * largura);
  const yInicio = convergir ? 40 : 0;
  const yFim = convergir ? 0 : 40;

  return (
    <div aria-hidden="true" className="relative h-8 w-full sm:h-10">
      <div className={`absolute inset-y-0 left-1/2 w-px bg-accent/35 ${linhaVertical}`} />
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className={`h-full w-full text-accent/35 ${ramificacoes}`} fill="none">
        <path d={`M ${centro} ${yInicio} V 20 H ${centros[0]} M ${centro} 20 H ${centros[centros.length - 1]}`} stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        {centros.map((x) => (
          <path key={x} d={`M ${x} 20 V ${yFim}`} stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </div>
  );
}

export default RoadmapConnector;
