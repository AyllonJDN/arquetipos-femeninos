"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleDot, ChevronDown } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SectionDivider from "./SectionDivider";

type Veredicto = "apoya" | "parcial";

const hipotesis: {
  id: string;
  enunciado: string;
  evidencia: string;
  veredicto: Veredicto;
}[] = [
  {
    id: "Hipótesis general",
    enunciado:
      "Los jóvenes reciben el discurso mediático desde lecturas hegemónicas, negociadas y oposicionales, condicionadas por sus esquemas previos, experiencias y grupos de referencia.",
    evidencia:
      "Predominó la lectura negociada. La hegemónica apareció en el humor y la oposicional en rasgos puntuales. Siete de ocho participantes relacionaron su lectura con su experiencia o sus ideas previas.",
    veredicto: "apoya",
  },
  {
    id: "Hipótesis 1",
    enunciado:
      "Los personajes reproducen arquetipos, estereotipos y roles de género en sus características físicas, psicológicas, sociales y simbólicas.",
    evidencia:
      "El grupo reconoció a la madre abnegada, la mujer de poder fría, la matriarca y la niña rica, con rasgos en vestuario, personalidad, clase y valores simbólicos. También señaló personajes que cuestionan el rol.",
    veredicto: "apoya",
  },
  {
    id: "Hipótesis 2",
    enunciado:
      "Los recursos narrativos, visuales y sonoros construyen y refuerzan los arquetipos.",
    evidencia:
      "El vestuario, la música propia de cada personaje y los escenarios se leyeron como códigos que fijan el rol y la clase social.",
    veredicto: "apoya",
  },
  {
    id: "Hipótesis 3",
    enunciado:
      "Los jóvenes interpretan los arquetipos mediante lecturas hegemónicas, negociadas u oposicionales según su cercanía con los personajes y situaciones.",
    evidencia:
      "La lectura negociada predominó y la identificación fue mayor con la película. Sin embargo, la cercanía no fue el único factor: también pesaron los rasgos del personaje y su caricaturización.",
    veredicto: "parcial",
  },
  {
    id: "Hipótesis 4",
    enunciado:
      "Los personajes generan distintos niveles de aceptación, rechazo, identificación, empatía y cuestionamiento según cómo son representados.",
    evidencia:
      "Hubo rechazo y distancia hacia los personajes caricaturizados de la serie y empatía hacia las protagonistas de la película. La aceptación y el cuestionamiento se repartieron por rasgo.",
    veredicto: "apoya",
  },
  {
    id: "Hipótesis 5",
    enunciado:
      "Los esquemas previos, las experiencias personales y los grupos de referencia influyen en la recepción.",
    evidencia:
      "Siete de ocho participantes relacionaron su lectura con su familia, sus valores o su generación. Josué no opinó.",
    veredicto: "apoya",
  },
  {
    id: "Hipótesis 6",
    enunciado:
      "Las audiencias se apropian de los significados y los hacen circular en conversaciones y prácticas digitales.",
    evidencia:
      "Hubo apropiación y conversación en familia, con amigas y en la universidad, pero las prácticas digitales casi no aparecieron.",
    veredicto: "parcial",
  },
];

export default function Hipotesis() {
  const [abierta, setAbierta] = useState<number | null>(0);
  const apoyadas = hipotesis.filter((h) => h.veredicto === "apoya").length;

  return (
    <section id="hipotesis" className="relative bg-white pt-20 pb-32 px-6 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Comprobación de hipótesis"
          title="¿Qué dijo la evidencia?"
          subtitle="Al ser un estudio cualitativo y descriptivo, no se usaron pruebas estadísticas: cada hipótesis se contrastó con lo que el grupo expresó y con sus argumentos."
        />

        <Reveal>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-marino text-white text-sm">
              <Check size={15} /> {apoyadas} con apoyo
            </span>
            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-claro text-marino text-sm border border-marino/10">
              <CircleDot size={15} className="text-acento" /> {hipotesis.length - apoyadas} apoyadas en parte
            </span>
          </div>
        </Reveal>

        <ul className="space-y-3">
          {hipotesis.map((h, i) => {
            const open = abierta === i;
            return (
              <Reveal key={h.id} delay={i * 0.05}>
                <li
                  className={`rounded-2xl border transition-all duration-300 ${
                    open
                      ? "bg-claro border-acento/40 shadow-lg shadow-acento/10"
                      : "bg-white border-marino/10 hover:border-acento/30"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setAbierta(open ? null : i)}
                    aria-expanded={open}
                    className="w-full flex items-center gap-4 text-left p-5"
                  >
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
                        h.veredicto === "apoya" ? "bg-marino text-white" : "bg-white text-acento border-2 border-acento"
                      }`}
                    >
                      {h.veredicto === "apoya" ? <Check size={17} /> : <CircleDot size={17} />}
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs uppercase tracking-wide text-acento font-semibold">
                        {h.id} · {h.veredicto === "apoya" ? "Se apoya" : "Se apoya en parte"}
                      </span>
                      <span className="block font-serif text-marino mt-0.5 leading-snug">{h.enunciado}</span>
                    </span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-marino/40 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pl-[4.25rem]">
                          <p className="text-xs uppercase tracking-wide text-marino/50 font-semibold mb-1">
                            Evidencia en el focus group
                          </p>
                          <p className="text-marino/85 leading-relaxed text-sm sm:text-base">{h.evidencia}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              </Reveal>
            );
          })}
        </ul>

        <Reveal>
          <p className="text-center text-sm text-marino/60 mt-8 max-w-2xl mx-auto">
            La tercera hipótesis se apoya en parte porque la cercanía con los personajes no explica por sí sola la
            lectura, y la sexta porque la circulación de significados ocurrió sobre todo en la conversación cercana y no
            en el entorno digital.
          </p>
        </Reveal>
      </div>

      <SectionDivider fill="#0e2a47" />
    </section>
  );
}
