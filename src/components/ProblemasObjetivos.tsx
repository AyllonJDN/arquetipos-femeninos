"use client";

import { motion } from "framer-motion";
import { ArrowRight, HelpCircle, Target } from "lucide-react";
import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import SectionHeading from "./SectionHeading";
import SectionDivider from "./SectionDivider";

const general = {
  problema:
    "¿Cómo reciben los jóvenes peruanos de 20 a 30 años el discurso mediático de los arquetipos femeninos representados en las series peruanas seleccionadas, emitidas o distribuidas entre 2020 y 2025?",
  objetivo:
    "Analizar cómo los jóvenes peruanos de 20 a 30 años reciben el discurso mediático de los arquetipos femeninos representados en las series peruanas seleccionadas, emitidas o distribuidas entre 2020 y 2025.",
};

const especificos = [
  {
    n: 1,
    tema: "Arquetipos y roles",
    dimension: "Arquetipos mediáticos y neoarquetípicos",
    problema:
      "¿Qué arquetipos, estereotipos y roles de género están presentes en los personajes femeninos de las series peruanas seleccionadas entre 2020 y 2025?",
    objetivo:
      "Identificar los arquetipos, estereotipos y roles de género presentes en los personajes femeninos, considerando sus características físicas, psicológicas, sociales y simbólicas.",
  },
  {
    n: 2,
    tema: "Recursos audiovisuales",
    dimension: "Semiótico-discursiva",
    problema:
      "¿Qué recursos narrativos, visuales y sonoros construyen y refuerzan los arquetipos femeninos en las series peruanas seleccionadas?",
    objetivo:
      "Analizar los recursos narrativos, visuales y sonoros mediante los cuales se construyen y refuerzan los arquetipos femeninos.",
  },
  {
    n: 3,
    tema: "Lecturas de Hall",
    dimension: "Interpretativa",
    problema:
      "¿Cómo interpretan los jóvenes peruanos de 20 a 30 años los arquetipos femeninos representados, considerando lecturas hegemónicas, negociadas y oposicionales?",
    objetivo:
      "Determinar cómo los jóvenes peruanos de 20 a 30 años interpretan los arquetipos femeninos representados, considerando sus lecturas hegemónicas, negociadas y oposicionales.",
  },
  {
    n: 4,
    tema: "Respuesta emocional",
    dimension: "Afectiva y valorativa",
    problema:
      "¿Qué niveles de aceptación, rechazo, identificación, empatía y cuestionamiento generan los personajes femeninos en los jóvenes estudiados?",
    objetivo:
      "Describir los niveles de aceptación, rechazo, identificación, empatía y cuestionamiento que generan los personajes femeninos en la audiencia estudiada.",
  },
  {
    n: 5,
    tema: "Mediaciones",
    dimension: "Sociocultural",
    problema:
      "¿Cómo se relacionan los esquemas previos sobre género, las experiencias personales y los grupos de referencia con la recepción de los arquetipos femeninos?",
    objetivo:
      "Analizar la influencia de los esquemas previos sobre género, las experiencias personales y los grupos de referencia en la recepción de los arquetipos femeninos.",
  },
  {
    n: 6,
    tema: "Apropiación y circulación",
    dimension: "Pragmática y temporal",
    problema:
      "¿Qué formas de apropiación y circulación de significados desarrollan las audiencias en sus conversaciones y prácticas digitales sobre los arquetipos femeninos?",
    objetivo:
      "Examinar las formas de apropiación y circulación de los significados asociados con los arquetipos femeninos en las conversaciones y prácticas digitales de las audiencias.",
  },
];

export default function ProblemasObjetivos() {
  return (
    <section id="objetivos" className="relative bg-claro pt-20 pb-32 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Punto de partida"
          title="Problemas y objetivos de la investigación"
          subtitle="Cada problema específico se responde con su objetivo correspondiente. Un problema general, seis específicos."
        />

        {/* General */}
        <Reveal direction="scale">
          <div className="relative grid md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-3 items-stretch mb-12">
            <GlowCard
              tone="dark"
              className="bg-marino text-white rounded-2xl p-6 sm:p-7 shadow-lg shadow-marino/20"
            >
              <p className="flex items-center gap-2 text-xs uppercase tracking-wide font-semibold text-acento mb-3">
                <HelpCircle size={16} /> Problema general
              </p>
              <p className="font-serif text-base sm:text-lg leading-snug">{general.problema}</p>
            </GlowCard>

            <div className="flex items-center justify-center" aria-hidden="true">
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-11 h-11 rounded-full bg-acento text-white flex items-center justify-center shadow-md shadow-acento/40 rotate-90 md:rotate-0"
              >
                <ArrowRight size={20} />
              </motion.span>
            </div>

            <GlowCard
              tone="dark"
              className="bg-acento text-white rounded-2xl p-6 sm:p-7 shadow-lg shadow-acento/30"
            >
              <p className="flex items-center gap-2 text-xs uppercase tracking-wide font-semibold text-white/80 mb-3">
                <Target size={16} /> Objetivo general
              </p>
              <p className="font-serif text-base sm:text-lg leading-snug">{general.objetivo}</p>
            </GlowCard>
          </div>
        </Reveal>

        {/* Tabla de específicos */}
        <div
          className="hidden md:grid grid-cols-[3rem_1fr_2rem_1fr] gap-4 px-5 pb-3 text-xs uppercase tracking-wide font-semibold text-marino/50"
          aria-hidden="true"
        >
          <span>N.º</span>
          <span>Problema específico</span>
          <span />
          <span>Objetivo específico</span>
        </div>

        <ol className="space-y-3">
          {especificos.map((e, i) => (
            <Reveal key={e.n} direction={i % 2 === 0 ? "left" : "right"} delay={0.04 * i}>
              <li>
                <GlowCard className="bg-white rounded-2xl border border-marino/5 hover:border-acento/40 hover:shadow-lg hover:shadow-acento/10 hover:-translate-y-0.5 p-5">
                  <div className="grid md:grid-cols-[3rem_1fr_2rem_1fr] gap-3 md:gap-4 items-start">
                    <div className="flex md:block items-center gap-3">
                      <span className="w-10 h-10 rounded-full bg-marino text-white font-serif font-semibold flex items-center justify-center">
                        {e.n}
                      </span>
                      <span className="md:hidden text-sm font-semibold text-marino">{e.tema}</span>
                    </div>

                    <div>
                      <p className="md:hidden text-[11px] uppercase tracking-wide text-acento font-semibold mb-1">
                        Problema
                      </p>
                      <p className="hidden md:block text-xs font-semibold text-marino mb-1">{e.tema}</p>
                      <p className="text-sm text-marino/85 leading-relaxed">{e.problema}</p>
                    </div>

                    <ArrowRight className="hidden md:block text-acento/50 mt-1" size={20} aria-hidden="true" />

                    <div>
                      <p className="md:hidden text-[11px] uppercase tracking-wide text-acento font-semibold mb-1">
                        Objetivo
                      </p>
                      <p className="text-sm text-marino/85 leading-relaxed">{e.objetivo}</p>
                      <span className="inline-block mt-3 text-[11px] px-2.5 py-1 rounded-full bg-claro border border-marino/10 text-marino/70">
                        Dimensión · {e.dimension}
                      </span>
                    </div>
                  </div>
                </GlowCard>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>

      <SectionDivider fill="#ffffff" />
    </section>
  );
}
