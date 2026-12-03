import Introducao from "@/components/sections/Introducao";
import CaixaDeFerramentas from "@/components/sections/CaixaDeFerramentas";
import ProjetosFeitos from "@/components/sections/ProjetosFeitos";
import SectionSobre from "@/components/sections/SectionSobre";
import SectionProcesso from "@/components/sections/SectionProcesso";

function Home() {
  return (
    <>
      <Introducao />
      <CaixaDeFerramentas />
      <ProjetosFeitos />
      <SectionSobre />
      <SectionProcesso />
    </>
  );
}

export default Home;
