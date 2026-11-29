import { Compass, Users, Clapperboard, ArrowRight, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import CountUp from "./CountUp";
import SectionDivider from "./SectionDivider";

const tarjetas = [
  {
    icon: Compass,
    title: "Enfoque cualitativo",
    text: "La investigación sigue un enfoque cualitativo porque el objetivo no era medir cuántas personas piensan una cosa u otra, sino comprender a profundidad cómo los jóvenes construyen sentido frente a los arquetipos femeninos de la ficción peruana.",
  },
  {
    icon: Users,
    title: "Focus group de 8 personas",
    text: "Se aplicó un focus group a ocho participantes (cinco mujeres y tres hombres), de entre 20 y 30 años, a quienes se les pidió comparar dos producciones peruanas muy distintas entre sí en formato: una serie de larga duración y una película.",
  },
  {
    icon: Clapperboard,
    title: "Dos producciones en comparación",
    text: "Se analizó la serie Al fondo hay sitio y la película Soltera, casada, viuda y divorciada, para observar si el formato audiovisual (serial vs. unitario) cambia la forma en que el público recibe los arquetipos femeninos.",
  },
];

const cifras = [
  { to: 8, suffix: "", label: "participantes", sub: "5 mujeres · 3 hombres" },
  { to: 140, suffix: " min", label: "de discusión", sub: "cerca de 2 h 20 min" },
  { to: 15, suffix: "", label: "preguntas abiertas", sub: "guía de focus group" },
  { to: 6, suffix: "", label: "objetivos específicos", sub: "más el objetivo general" },
];

const ruta = [
  { t: "Preparación de la guía", d: "Construida a partir de las preguntas y objetivos, y revisada y aprobada por Sandra Bustamante Parodi, doctora en Comunicación e Interculturalidad. Fue una revisión académica, no una validación estadística." },
  { t: "Conformación del grupo", d: "Ocho jóvenes de 20 a 30 años residentes en Lima, con conocimiento de ambas producciones. Selección no probabilística e intencional." },
  { t: "Focus group", d: "Sábado 24 de octubre de 2026, 9:10 p. m., por Zoom. La autora moderó y fue dando la palabra a cada participante." },
  { t: "Transcripción y orden", d: "Se transcribió la sesión completa y se ordenó por pregunta y por participante, sin resumir las respuestas." },
  { t: "Análisis temático", d: "Siguiendo a Braun y Clarke (2006): familiarización, codificación, construcción y revisión de temas." },
];

const participantes = [
  ["E1", "Almendra"],
  ["E2", "Astrid"],
  ["E3", "Camila"],
  ["E4", "Xiomara"],
  ["E5", "Jesús"],
  ["E6", "Josué"],
  ["E7", "Paul"],
  ["E8", "Pamela"],
];

export default function Metodologia() {
  return (
    <section id="metodologia" className="relative bg-white pt-20 pb-32 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-marino mb-3 text-center">
            Metodología
          </h2>
          <span
            className="block w-16 h-[3px] mx-auto mb-14 rounded-full bg-gradient-to-r from-transparent via-acento to-transparent animate-shimmer"
            aria-hidden="true"
          />
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6 sm:gap-4 mb-10 items-stretch">
          {tarjetas.map((t, i) => {
            const Icon = t.icon;
            return (
              <div key={t.title} className="flex items-center">
                <Reveal
                  direction="up"
                  delay={i * 0.12}
                  className={`flex-1 ${i % 2 === 1 ? "sm:mt-8" : ""}`}
                >
                  <GlowCard className="group bg-claro rounded-2xl p-6 h-full border border-transparent hover:border-acento/30 hover:-translate-y-1.5 shadow-sm hover:shadow-lg hover:shadow-acento/10">
                    <div className="w-12 h-12 rounded-xl bg-marino flex items-center justify-center mb-4 group-hover:bg-acento transition-colors duration-300">
                      <Icon className="text-white" size={22} />
                    </div>
                    <h3 className="font-serif font-semibold text-lg text-marino mb-3">
                      {t.title}
                    </h3>
                    <p className="text-sm text-marino/85 leading-relaxed">{t.text}</p>
                  </GlowCard>
                </Reveal>

                {i < tarjetas.length - 1 && (
                  <ArrowRight
                    className="hidden sm:block text-acento/40 mx-2 shrink-0"
                    size={28}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <p className="text-center max-w-3xl mx-auto text-marino/90 leading-relaxed italic mb-20">
            Esta comparación permitió contrastar dos regímenes narrativos
            distintos frente a un mismo fenómeno: la representación de la
            mujer en la ficción televisiva y cinematográfica peruana
            contemporánea.
          </p>
        </Reveal>

        {/* Ficha técnica */}
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-acento font-semibold mb-2 text-center">
            Ficha técnica
          </p>
          <h3 className="font-serif font-semibold text-xl text-marino mb-10 text-center">
            El trabajo de campo en cifras
          </h3>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {cifras.map((c, i) => (
            <Reveal key={c.label} direction="scale" delay={i * 0.08}>
              <GlowCard className="bg-marino text-white rounded-2xl p-5 text-center h-full hover:-translate-y-1 hover:shadow-lg hover:shadow-marino/30" tone="dark">
                <p className="font-serif font-bold text-4xl sm:text-5xl mb-1">
                  <CountUp to={c.to} suffix={c.suffix} />
                </p>
                <p className="text-sm font-semibold">{c.label}</p>
                <p className="text-xs text-white/50 mt-1">{c.sub}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        {/* Ruta del trabajo de campo */}
        <div className="relative mb-16">
          <div
            className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-acento/30 md:-translate-x-1/2"
            aria-hidden="true"
          />
          <ol className="space-y-8 md:space-y-6">
            {ruta.map((r, i) => {
              const left = i % 2 === 0;
              return (
                <li key={r.t} className="relative md:grid md:grid-cols-2 md:gap-x-10">
                  <Reveal
                    direction={left ? "left" : "right"}
                    delay={0.05 * i}
                    className={left ? "md:col-start-1 md:text-right" : "md:col-start-2"}
                  >
                    <div className={`relative pl-12 ${left ? "md:pl-0 md:pr-10" : "md:pl-10"}`}>
                      <span
                        className={`absolute top-1 w-3 h-3 rounded-full bg-acento ring-4 ring-white left-4 -translate-x-1/2 md:translate-x-0 ${
                          left ? "md:left-auto md:-right-[7px]" : "md:-left-[7px]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-serif text-acento text-sm font-semibold">
                        Paso {i + 1}
                      </span>
                      <h4 className="font-serif font-semibold text-marino">{r.t}</h4>
                      <p className="text-sm text-marino/75 leading-relaxed mt-1">{r.d}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Participantes */}
        <Reveal>
          <div className="bg-claro rounded-2xl p-6 sm:p-8 border border-marino/5">
            <div className="flex items-center justify-center gap-2 mb-5">
              <ShieldCheck className="text-acento" size={18} />
              <p className="text-xs uppercase tracking-wide text-marino/60 font-semibold">
                Participantes · código usado en el análisis
              </p>
            </div>
            <ul className="flex flex-wrap justify-center gap-2 mb-5">
              {participantes.map(([cod, nombre]) => (
                <li
                  key={cod}
                  className="flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white border border-marino/10 text-sm text-marino hover:border-acento hover:shadow-md hover:shadow-acento/10 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="w-7 h-7 rounded-full bg-marino text-white text-[11px] font-semibold flex items-center justify-center">
                    {cod}
                  </span>
                  {nombre}
                </li>
              ))}
            </ul>
            <p className="text-center text-xs text-marino/60">
              Participación voluntaria y con consentimiento informado. Los fragmentos se citan
              textualmente con el nombre del participante y el número de pregunta, por ejemplo (Almendra, P1).
            </p>
          </div>
        </Reveal>
      </div>

      <SectionDivider fill="#15395e" />
    </section>
  );
}
