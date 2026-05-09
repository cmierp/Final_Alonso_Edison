import Hero from "@/components/sections/Hero";
import ValorProyecto from "@/components/sections/ValorProyecto";
import Historia from "@/components/sections/Historia";
import QuienesSomos from "@/components/sections/QuienesSomos";
import Objetivos from "@/components/sections/Objetivos";
import Resultados from "@/components/sections/Resultados";
import Proyecto from "@/components/sections/Proyecto";
import AntesDepues from "@/components/sections/AntesDepues";
import Galeria from "@/components/sections/Galeria";
import Ubicacion from "@/components/sections/Ubicacion";
import CTAIntermedia from "@/components/sections/CTAIntermedia";
import Contacto from "@/components/sections/Contacto";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <ValorProyecto />
      <Historia />
      <QuienesSomos />
      <Objetivos />
      <Resultados />
      <Proyecto />
      <AntesDepues />
      <Galeria />
      <Ubicacion />
      <CTAIntermedia />
      <Contacto />
      <Footer />
    </main>
  );
}
