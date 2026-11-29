import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemasObjetivos from "@/components/ProblemasObjetivos";
import Referencias from "@/components/Referencias";
import Introduccion from "@/components/Introduccion";
import Justificacion from "@/components/Justificacion";
import MarcoTeorico from "@/components/MarcoTeorico";
import Metodologia from "@/components/Metodologia";
import Codificacion from "@/components/Codificacion";
import Resultados from "@/components/Resultados";
import Hallazgos from "@/components/Hallazgos";
import Discusion from "@/components/Discusion";
import Hipotesis from "@/components/Hipotesis";
import Conclusiones from "@/components/Conclusiones";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemasObjetivos />
        <Introduccion />
        <Justificacion />
        <MarcoTeorico />
        <Metodologia />
        <Codificacion />
        <Resultados />
        <Hallazgos />
        <Discusion />
        <Hipotesis />
        <Conclusiones />
        <Referencias />
      </main>
      <Footer />
    </>
  );
}
