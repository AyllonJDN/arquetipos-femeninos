"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SectionDivider from "./SectionDivider";

type Item = {
  clave: string;
  corto: string;
  cima: string;
  teoria: string[];
  antecedentes: string[];
  sintesis: string;
};

const items: Item[] = [
  {
    clave: "general",
    corto: "General",
    cima: "Recepción activa y negociada, distinta según la producción (serie frente a película).",
    teoria: ["Hall (1980): el público decodifica", "Orozco Gómez (1996): interpreta y negocia", "Martín-Barbero (1987): las mediaciones"],
    antecedentes: [
      "Alarcón-Llontop et al. (2025)",
      "Gómez Bellido y Martínez García (2026)",
      "Maguiña-Ballón y Chávez-Somoza (2024)",
      "Gómez-Puertas et al. (2023)",
    ],
    sintesis:
      "Los tres vértices coinciden en que la recepción es activa y depende del contexto. Lo que aporta esta investigación es que, en el caso peruano estudiado, la negociación se hace rasgo por rasgo y cambia según el formato de la producción.",
  },
  {
    clave: "o1",
    corto: "Objetivo 1",
    cima: "Cuidadora, conflictiva, luchadora y mujer común; el castigo de Francesca está en su caracterización.",
    teoria: ["Garrido y Zaptsi (2021): taxonomía neoarquetípica", "Beauvoir, Friedan, Wolf, Mulvey, Berger y Tuchman: roles, cuerpo y mirada", "Cuenca Orellana (2022): de lo prefeminista a lo postfeminista"],
    antecedentes: ["Alarcón-Llontop et al. (2025): complejidad de los personajes", "Bartoletti (2026): poder y feminidad", "Morales Pino (2022): tensiones de género"],
    sintesis:
      "Los arquetipos tradicionales siguen presentes y conviven con modelos nuevos. El aporte de esta investigación es que los participantes no solo los reconocieron: también los cuestionaron con argumentos cercanos a los de las autoras del marco teórico.",
  },
  {
    clave: "o2",
    corto: "Objetivo 2",
    cima: "Vestuario, música y escenarios fijan el rol y la clase; el humor vuelve aceptables ciertos límites.",
    teoria: ["Casetti y Di Chio (1991): los códigos no son azarosos", "Barthes (1977): denotación y connotación", "Berger (2000) y Mulvey (1975): la apariencia comunica"],
    antecedentes: ["Alarcón-Llontop et al. (2025): límites narrativos de los personajes", "Bobaru (2025): el viaje de la heroína (estudio literario; comparación de ideas)"],
    sintesis:
      "La teoría se confirma por completo. El aporte nuevo es el humor como recurso que vuelve aceptables ciertos límites narrativos, un punto poco explorado en los antecedentes que podría profundizarse en estudios futuros.",
  },
  {
    clave: "o3",
    corto: "Objetivo 3",
    cima: "Predomina la lectura negociada; la oposicional apunta a rasgos, no a producciones enteras.",
    teoria: ["Hall (1980): la lectura negociada", "Morley (1996): la lectura cambia según quién mira (caso Doña Nelly)"],
    antecedentes: ["Maguiña-Ballón y Chávez-Somoza (2024): historias poco realistas; aquí la película se sintió más realista"],
    sintesis:
      "Los tres vértices coinciden en que la audiencia no acepta ni rechaza todo en bloque. Lo que se agrega es que la lectura crítica depende también de cómo se construye el personaje y no solo del perfil del público.",
  },
  {
    clave: "o4",
    corto: "Objetivo 4",
    cima: "Empatía con la película, rechazo hacia la serie; el rechazo pasa de la incomodidad a la valoración crítica.",
    teoria: ["Ang (1985): lo real emocional", "Livingstone (1998): emoción y recepción", "Hall (1980) y Morley (1996): negociación"],
    antecedentes: ["Weber et al. (2025): los modelos idealizados en redes afectan el ánimo; aquí se los cuestionó (comparación cautelosa)"],
    sintesis:
      "La teoría respalda que la emoción es parte de la interpretación. El antecedente no se confirma ni se refuta, pero deja un contraste útil: frente a modelos idealizados que pueden afectar, este grupo respondió con cuestionamiento.",
  },
  {
    clave: "o5",
    corto: "Objetivo 5",
    cima: "Siete de ocho participantes relacionaron su lectura con su familia, sus valores o su generación.",
    teoria: ["Martín-Barbero (1987): las mediaciones", "Morley (1996): la historia propia del espectador"],
    antecedentes: [
      "Maguiña-Ballón y Chávez-Somoza (2024): mirada crítica de los jóvenes limeños",
      "Gómez Bellido y Martínez García (2026): expectativas sociales que cambian con el tiempo",
      "Gómez-Puertas et al. (2023): no comparable con este grupo",
    ],
    sintesis:
      "La teoría y los antecedentes coinciden en que la recepción está condicionada por la historia previa y el entorno. La variable socioeconómica queda como limitación del grupo estudiado.",
  },
  {
    clave: "o6",
    corto: "Objetivo 6",
    cima: "Conversación en familia, con amigas y en la universidad; casi sin prácticas digitales.",
    teoria: ["De Certeau (1996): el público usa y adapta lo que recibe", "Jenkins (2008): circulación en internet (no confirmada en este grupo)"],
    antecedentes: ["García-Vega y De la Fuente Prieto (2022): comunidades de fans en redes (no observadas en este grupo)"],
    sintesis:
      "La teoría de la apropiación se confirma en lo cotidiano, pero la dimensión digital que describe Jenkins (2008) no se confirma en este grupo. Lo que sí se puede afirmar es que la circulación de significados se dio en espacios cercanos.",
  },
];

function Vertice({
  titulo,
  children,
  principal = false,
  delay = 0,
}: {
  titulo: string;
  children: React.ReactNode;
  principal?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className={`rounded-xl p-5 text-center border h-full ${
        principal
          ? "bg-acento border-acento/60 text-white shadow-lg shadow-acento/30"
          : "bg-white/[0.06] border-white/15 text-white/90 hover:border-acento/60 transition-colors"
      }`}
    >
      <p className={`text-xs uppercase tracking-wide font-semibold mb-2 ${principal ? "text-white/80" : "text-acento"}`}>
        {titulo}
      </p>
      {children}
    </motion.div>
  );
}

export default function Discusion() {
  const [activo, setActivo] = useState(0);
  const it = items[activo];

  return (
    <section id="discusion" className="relative bg-marino pt-24 pb-32 px-6 sm:px-8 overflow-hidden">
      <div
        className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-acento/10 blur-3xl animate-float-slower"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto">
        <SectionHeading
          tone="dark"
          eyebrow="Discusión"
          title="Triangulación de resultados"
          subtitle="Cada hallazgo se contrasta con las bases teóricas y con los antecedentes. Es un contraste de perspectivas y referentes, no una triangulación de técnicas ni de investigadores."
        />

        <Reveal>
          <ul className="flex flex-wrap justify-center gap-2 mb-12">
            {items.map((x, i) => (
              <li key={x.clave}>
                <button
                  type="button"
                  onClick={() => setActivo(i)}
                  className={`px-4 py-2 rounded-full text-sm border transition-all duration-300 ${
                    activo === i
                      ? "bg-acento border-acento text-white shadow-md shadow-acento/30"
                      : "border-white/15 text-white/60 hover:text-white hover:border-white/40"
                  }`}
                >
                  {x.corto}
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={it.clave}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative"
            >
              <div className="max-w-xl mx-auto">
                <Vertice titulo="Resultados de la investigación" principal>
                  <p className="font-serif text-base sm:text-lg leading-snug text-balance">{it.cima}</p>
                </Vertice>
              </div>

              {/* Conector animado entre la cima y las dos bases */}
              <div className="hidden md:flex flex-col items-center" aria-hidden="true">
                <svg width="2" height="36" className="text-white/40">
                  <line x1="1" y1="0" x2="1" y2="36" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" className="animate-dash-flow" />
                </svg>
                <svg width="60%" height="22" viewBox="0 0 100 22" preserveAspectRatio="none" className="text-white/40 mb-2">
                  <path d="M 50 0 L 50 11 M 0 11 L 100 11 M 0 11 L 0 22 M 100 11 L 100 22" stroke="currentColor" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" strokeDasharray="5 5" className="animate-dash-flow" />
                </svg>
              </div>
              <div className="md:hidden h-6" />

              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <Vertice titulo="Bases teóricas" delay={0.1}>
                  <ul className="space-y-1.5 text-sm">
                    {it.teoria.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </Vertice>
                <Vertice titulo="Antecedentes de la investigación" delay={0.18}>
                  {it.antecedentes.length > 0 ? (
                    <ul className="space-y-1.5 text-sm">
                      {it.antecedentes.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-white/55">
                      Este hallazgo se contrasta con la teoría; no se incluye aquí un antecedente comparable.
                    </p>
                  )}
                </Vertice>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-10 bg-white/[0.05] border border-white/10 rounded-2xl p-6 sm:p-7"
              >
                <p className="text-xs uppercase tracking-wide text-acento font-semibold mb-2">
                  Síntesis de la triangulación
                </p>
                <p className="font-serif text-white/95 leading-relaxed text-balance">{it.sintesis}</p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <SectionDivider fill="#ffffff" />
    </section>
  );
}
