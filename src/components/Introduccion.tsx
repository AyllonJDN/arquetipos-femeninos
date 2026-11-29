import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SectionDivider from "./SectionDivider";

export default function Introduccion() {
  return (
    <section id="introduccion" className="relative bg-white pt-20 pb-32 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Contexto"
          title="Introducción"
          subtitle="Los medios no solo entretienen: también moldean la forma en que miramos a las mujeres."
        />

        <div className="grid sm:grid-cols-2 gap-8 text-marino/90 leading-relaxed">
          <Reveal direction="left">
            <p>
              Los medios de comunicación tienen un papel central en cómo se
              construyen y se difunden las imágenes que tenemos sobre
              distintos grupos sociales. Dentro de ese panorama, las series y
              películas transmiten discursos que van moldeando lo que el
              público piensa, valora y toma como ejemplo de comportamiento, y
              los personajes femeninos son una forma privilegiada de ver cómo
              se repiten, se cuestionan o se transforman ciertas ideas sobre
              el rol de la mujer en la sociedad.
            </p>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <p>
              Entre 2020 y 2025, los debates sobre igualdad de género,
              discriminación y representación femenina ganaron una relevancia
              excepcional gracias a los medios tradicionales y digitales. Esto
              abrió paso a nuevas formas de interpretar contenidos que antes
              se aceptaban sin mayor cuestionamiento, y despertó la pregunta
              que guía esta investigación.
            </p>
          </Reveal>
        </div>
      </div>

      <SectionDivider fill="#f4f6f8" flip />
    </section>
  );
}
