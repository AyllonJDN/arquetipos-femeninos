"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Tv, Film } from "lucide-react";
import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import SectionDivider from "./SectionDivider";


const porObjetivo = [
  { n: 1, t: "Arquetipos reconocibles", x: "En la serie destacan Charo como madre abnegada, Francesca y Doña Nelly como mujeres de poder asociadas a la frialdad e Isabela como niña rica atrapada en el conflicto de clase. En la película, las protagonistas se recuerdan por su situación sentimental." },
  { n: 2, t: "Recursos audiovisuales", x: "El vestuario resultó el código más inmediato: el recato comunica abnegación y la elegancia poder. La música fija a cada mujer en un rol y los escenarios separan mundos sociales. En la película, el viaje relaja esos códigos (Casetti y Di Chio, 1991)." },
  { n: 3, t: "Lecturas de Hall", x: "Predominó la lectura negociada (Hall, 1980). Conviven personajes que cuestionan el rol tradicional con otros que lo mantienen, sin que apareciera casi nunca una lectura completamente oposicional o completamente hegemónica." },
  { n: 4, t: "Empatía y rechazo", x: "La empatía se concentró en la película, donde la mayoría se identificó con alguna protagonista. La serie generó sobre todo rechazo frente a personajes percibidos como caricaturas. La aceptación y el cuestionamiento se reparten por rasgo y no por personaje." },
  { n: 5, t: "Interpretación situada", x: "La interpretación está situada en la propia historia: varias participantes compararon a Charo y a Francesca con mujeres de su familia para medir su verosimilitud, y otros apelaron a valores generacionales actuales." },
  { n: 6, t: "Apropiación", x: "La serie produjo un consumo de bajo involucramiento asociado a la nostalgia. La película funcionó como detonante social, vista y comentada en familia, que impulsó una reflexión crítica sobre estereotipos que varios no habían notado antes (De Certeau, 1996; Jenkins, 2008)." },
];

const limitaciones = [
  "Grupo reducido de ocho participantes",
  "Perfil universitario y joven",
  "Familiaridad desigual con las producciones",
  "Carácter retrospectivo de algunos relatos",
  "Posible influencia de la interacción grupal",
  "Interpretación realizada solo por la autora",
];

const referencias = [
  "Alarcón-Llontop, L.-R., Antón-Chávez, A., y Clavijo-Correa, J. (2025). Presencia de mujeres en series de ficción televisiva peruanas (2023): Desafíos narrativos de la representación femenina. Comunicación y Medios, 34(51), 149–161. https://doi.org/10.5354/0719-1529.2025.76182",
  "Ang, I. (1985). Watching Dallas: Soap opera and the melodramatic imagination. Methuen.",
  "Barthes, R. (1977). Image, music, text. Fontana Press.",
  "Braun, V., y Clarke, V. (2006). Using thematic analysis in psychology. Qualitative Research in Psychology, 3(2), 77–101.",
  "Casetti, F., y Di Chio, F. (1991). Cómo analizar un film. Paidós.",
  "De Certeau, M. (1996). La invención de lo cotidiano: Artes de hacer. Universidad Iberoamericana.",
  "Garrido, R., y Zaptsi, A. (2021). Archetypes, Me Too, Time’s Up and the representation of diverse women on TV. Comunicar, 29(68). https://doi.org/10.3916/C68-2021-02",
  "Gómez Bellido, M., y Martínez García, Á. (2026). Mujeres y arquetipos. Análisis crítico del papel de los personajes femeninos en el cine español del primer trimestre de 2023. Oceánide, 18, 18–27. https://doi.org/10.37668/oceanide.v18i.155",
  "Hall, S. (1980). Encoding/decoding. En S. Hall, D. Hobson, A. Lowe y P. Willis (Eds.), Culture, media, language (pp. 128–138). Hutchinson.",
  "Jenkins, H. (2008). Convergence culture: La cultura de la convergencia de los medios de comunicación. Paidós.",
  "Jung, C. G. (1964). El hombre y sus símbolos. Paidós.",
  "Livingstone, S. (1998). Making sense of television: The psychology of audience interpretation (2.ª ed.). Routledge.",
  "Maguiña-Ballón, A., y Chávez-Somoza, A. R. (2024). La percepción de los comportamientos tóxicos influidos por las expectativas románticas de la ficción. Revista Contacto, 4(2), 17–35. https://doi.org/10.48204/contacto.v4n2.6667",
  "Martín-Barbero, J. (1987). De los medios a las mediaciones: Comunicación, cultura y hegemonía. Editorial Gustavo Gili.",
  "Morley, D. (1996). Televisión, audiencias y estudios culturales. Amorrortu.",
];

function Nodo({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "accent";
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.035, y: -2 }}
      transition={{ duration: 0.2 }}
      className={`rounded-xl px-5 py-4 text-center cursor-default border ${
        tone === "accent"
          ? "bg-acento border-acento/60 text-white"
          : "bg-white/5 border-white/15 text-white/90"
      }`}
    >
      {children}
    </motion.div>
  );
}

export default function Conclusiones() {
  return (
    <section id="conclusiones" className="relative bg-marino pt-20 pb-32 px-6 sm:px-8 overflow-hidden">
      <span
        className="absolute top-6 left-4 sm:left-10 font-serif text-[8rem] sm:text-[11rem] leading-none text-white/5 select-none"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <div className="relative max-w-4xl mx-auto">
        <Reveal>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white mb-3 text-center">
            Conclusiones
          </h2>
          <p className="text-center text-sm text-white/50 mb-14 max-w-xl mx-auto">
            Cómo el formato de cada producción deriva en dos formas distintas
            de recibir a sus personajes femeninos
          </p>
        </Reveal>

        {/* Mapa de síntesis: de la producción, a la lectura que genera, a la conclusión central */}
        <div className="grid sm:grid-cols-2 gap-6 mb-4">
          <Reveal direction="left">
            <Nodo>
              <Tv className="mx-auto mb-2 text-acento" size={22} />
              <span className="block text-xs uppercase tracking-wide text-white/50 mb-1">
                Serie
              </span>
              <span className="font-serif text-base">
                Al fondo hay sitio — lectura por tipos fijos
              </span>
            </Nodo>
          </Reveal>
          <Reveal direction="right">
            <Nodo>
              <Film className="mx-auto mb-2 text-acento" size={22} />
              <span className="block text-xs uppercase tracking-wide text-white/50 mb-1">
                Película
              </span>
              <span className="font-serif text-base">
                Soltera, casada, viuda y divorciada — lectura por situaciones
              </span>
            </Nodo>
          </Reveal>
        </div>

        <div className="flex justify-around px-6 sm:px-16 mb-4" aria-hidden="true">
          <ArrowDown className="text-white/25" size={20} />
          <ArrowDown className="text-white/25" size={20} />
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <Reveal direction="left" delay={0.1}>
            <Nodo>
              <span className="font-serif text-base">Genera distancia</span>
            </Nodo>
          </Reveal>
          <Reveal direction="right" delay={0.1}>
            <Nodo>
              <span className="font-serif text-base">Despierta empatía</span>
            </Nodo>
          </Reveal>
        </div>

        <div className="flex justify-center mb-8" aria-hidden="true">
          <svg width="160" height="40" viewBox="0 0 160 40" className="text-white/25">
            <path
              d="M 10 0 Q 10 30 80 30"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M 150 0 Q 150 30 80 30"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <path d="M 80 30 L 80 40" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        <Reveal direction="scale" delay={0.2}>
          <div className="mb-16">
            <Nodo tone="accent">
              <span className="font-serif text-lg sm:text-xl text-balance">
                Recepción activa y negociada: el público no acepta ni rechaza
                a un personaje en bloque, negocia rasgo por rasgo
              </span>
            </Nodo>
          </div>
        </Reveal>

        <Reveal direction="up">
          <blockquote className="relative bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-9 mb-10">
            <p className="font-serif text-lg sm:text-xl text-white leading-relaxed text-balance">
              Con respecto al objetivo general, se concluye que los jóvenes
              peruanos de 20 a 30 años reciben el discurso mediático de los
              arquetipos femeninos de forma activa y distinta según el
              formato. Frente a la serie Al fondo hay sitio predomina una
              lectura por tipos fijos que genera distancia, mientras que
              frente a la película Soltera, casada, viuda y divorciada
              predomina una lectura por situaciones que despierta empatía. En
              ambos casos el público negocia rasgo por rasgo, lo que confirma
              que la recepción no es pasiva (Hall, 1980; Martín-Barbero,
              1987).
            </p>
            <footer className="mt-4 text-sm text-acento font-semibold">
              — Conclusión general de la tesis
            </footer>
          </blockquote>
        </Reveal>

        <Reveal>
          <h3 className="font-serif font-semibold text-xl text-white mb-8 text-center">
            Conclusiones por objetivo específico
          </h3>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-4 mb-16">
          {porObjetivo.map((o, i) => (
            <Reveal key={o.n} direction={i % 2 === 0 ? "left" : "right"} delay={(i % 2) * 0.08}>
              <GlowCard
                tone="dark"
                className="bg-white/[0.04] border border-white/10 hover:border-acento/50 rounded-2xl p-5 h-full hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-8 h-8 rounded-full bg-acento text-white text-sm font-semibold flex items-center justify-center shrink-0">
                    {o.n}
                  </span>
                  <h4 className="font-serif font-semibold text-white">{o.t}</h4>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">{o.x}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mb-16">
            <p className="text-xs uppercase tracking-wide text-acento font-semibold mb-4 text-center">
              Cómo leer estas conclusiones
            </p>
            <ul className="flex flex-wrap justify-center gap-2 mb-4">
              {limitaciones.map((l) => (
                <li
                  key={l}
                  className="text-xs sm:text-sm px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/80 hover:bg-white/10 transition-colors"
                >
                  {l}
                </li>
              ))}
            </ul>
            <p className="text-sm text-white/50 text-center max-w-xl mx-auto">
              Investigación cualitativa basada en un focus group de 8 participantes. Los hallazgos deben leerse como
              una primera aproximación exploratoria.
            </p>
          </div>
        </Reveal>

        <Reveal direction="scale">
          <div className="relative text-center rounded-2xl border border-acento/50 bg-gradient-to-b from-acento/25 to-acento/5 px-6 py-10 sm:px-12 mb-14 overflow-hidden">
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
              aria-hidden="true"
            />
            <p className="text-xs uppercase tracking-[0.2em] text-white/60 font-semibold mb-4">
              La idea central
            </p>
            <p className="font-serif text-xl sm:text-2xl text-white leading-snug text-balance">
              El problema no está en la existencia de los arquetipos, sino en la uniformidad con la que se impusieron
              como la única forma válida de ser mujer.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <details className="group border-t border-white/10 pt-6">
            <summary className="cursor-pointer list-none flex items-center justify-between text-xs uppercase tracking-wide text-white/50 hover:text-white/80 font-semibold transition-colors">
              <span>Referencias citadas ({referencias.length})</span>
              <span className="text-lg leading-none transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <ul className="mt-4 text-xs text-white/45 space-y-2 leading-relaxed">
              {referencias.map((r) => (
                <li key={r} className="pl-4 -indent-4">
                  {r}
                </li>
              ))}
            </ul>
          </details>
        </Reveal>
      </div>
      <SectionDivider fill="#081a2c" />
    </section>
  );
}
