import { BookOpen, Lightbulb, HeartHandshake, Wrench } from "lucide-react";
import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import SectionHeading from "./SectionHeading";
import SectionDivider from "./SectionDivider";

const tarjetas = [
  {
    icon: BookOpen,
    title: "Justificación teórica",
    text: "Aporta a los estudios de recepción partiendo de que recibir un mensaje no es un proceso pasivo: está ligado a las experiencias individuales y al contexto sociocultural de cada espectador (Hall, 1980). Combina la semiótica de Barthes, el análisis audiovisual de Casetti y Di Chio, los arquetipos de Jung y la feminidad como construcción social en Simone de Beauvoir.",
  },
  {
    icon: Lightbulb,
    title: "Justificación práctica",
    text: "Sirve de referencia a estudiantes, investigadores, profesionales de los medios y productores audiovisuales, porque muestra qué piensa un público joven sobre la representación de las mujeres y qué expectativas y valoraciones tiene sobre estos contenidos.",
  },
  {
    icon: HeartHandshake,
    title: "Relevancia social",
    text: "Contribuye al debate sobre la representación de las mujeres en los medios y sus vínculos con los imaginarios sociales. Los principales beneficiarios son los jóvenes peruanos, a quienes invita a mirar con enfoque crítico los mensajes que consumen.",
  },
  {
    icon: Wrench,
    title: "Utilidad metodológica",
    text: "Une un marco de análisis audiovisual con un focus group, y así observa dos caras del mismo fenómeno: cómo se representa a las mujeres en pantalla y cómo el público recibe e interpreta esos discursos.",
  },
];

const palabras = [
  "arquetipos femeninos",
  "recepción mediática",
  "series peruanas",
  "lecturas negociadas",
  "jóvenes",
];

export default function Justificacion() {
  return (
    <section id="justificacion" className="relative bg-claro pt-20 pb-32 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Problema y justificación"
          title="Por qué importa mirar a la audiencia"
          subtitle="Se ha descrito mucho cómo se construyen los arquetipos femeninos, pero se sabe poco cómo los interpreta quien los ve."
        />

        <Reveal direction="scale">
          <figure className="relative bg-marino text-white rounded-2xl p-6 sm:p-9 mb-12 overflow-hidden">
            <div
              className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-acento/25 blur-2xl"
              aria-hidden="true"
            />
            <p className="relative text-xs uppercase tracking-wide font-semibold text-acento mb-3">
              El vacío que aborda este estudio
            </p>
            <blockquote className="relative font-serif text-lg sm:text-xl leading-relaxed text-balance">
              La mayoría de estudios se ha quedado en describir a los
              personajes o en analizar lo que se ve en pantalla. Se sabe muy
              poco sobre cómo los peruanos que ven series nacionales interpretan
              hoy estos arquetipos femeninos, y menos todavía cómo los cambios
              sociales de los últimos años influyen en esa mirada.
            </blockquote>
          </figure>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {tarjetas.map((t, i) => {
            const Icon = t.icon;
            return (
              <Reveal key={t.title} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.08}>
                <GlowCard className="bg-white rounded-2xl p-6 h-full border border-marino/5 hover:border-acento/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-acento/10">
                  <div className="w-11 h-11 rounded-xl bg-marino flex items-center justify-center mb-4">
                    <Icon className="text-white" size={20} />
                  </div>
                  <h3 className="font-serif font-semibold text-lg text-marino mb-2">{t.title}</h3>
                  <p className="text-sm text-marino/80 leading-relaxed">{t.text}</p>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs uppercase tracking-wide text-marino/50 font-semibold mr-1">
              Palabras clave
            </span>
            {palabras.map((p) => (
              <span
                key={p}
                className="text-xs sm:text-sm px-3 py-1 rounded-full bg-white text-marino border border-marino/10 hover:bg-acento hover:text-white hover:border-acento transition-colors duration-300"
              >
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <SectionDivider fill="#0e2a47" />
    </section>
  );
}
