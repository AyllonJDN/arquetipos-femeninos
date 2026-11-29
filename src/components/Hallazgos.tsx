"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import SectionHeading from "./SectionHeading";
import SectionDivider from "./SectionDivider";

type Fila = { aspecto: string; resumen: string };
type Cita = { texto: string; quien: string };
type Dato = { valor: number; de: number; etiqueta: string };

type Tab = {
  clave: string;
  corto: string;
  titulo: string;
  preguntas: string;
  dimension: string;
  titular: string;
  filas: Fila[];
  citas: Cita[];
  dato?: Dato;
  chips?: string[];
};

const tabs: Tab[] = [
  {
    clave: "general",
    corto: "Objetivo general",
    titulo: "Cómo reciben los jóvenes el discurso mediático",
    preguntas: "15 preguntas de la guía",
    dimension: "Recepción del discurso mediático",
    titular:
      "El grupo no recibió las dos producciones de la misma manera: frente a la serie predominó una lectura por tipos fijos y frente a la película, una lectura por situaciones.",
    filas: [
      { aspecto: "Forma de lectura", resumen: "Serie: por tipos fijos, con tono de caricatura. Película: por situaciones, con más complejidad." },
      { aspecto: "Respuesta predominante", resumen: "Serie: distancia y rechazo hacia Charo, Doña Nelly y la Francesca controladora. Película: empatía con Daniela, Cecilia, Connie y Lorena." },
      { aspecto: "Posición de lectura", resumen: "Negociada en ambas. En la serie hay lectura hegemónica en el humor y oposicional en rasgos puntuales; en la película, cuestionamiento del título y del juicio moral." },
      { aspecto: "Uso posterior", resumen: "Serie: recuerdo de infancia, nostalgia y risa. Película: se vio acompañado y se comentó en familia y con amigas." },
    ],
    citas: [
      { texto: "para mí el problema no es que una historia presente estereotipos sino que los muestra como si todas las mujeres tuvieran que comportarse de la misma manera", quien: "Camila, P2" },
      { texto: "deja una sonrisa, por lo menos", quien: "Josué, P15" },
    ],
  },
  {
    clave: "o1",
    corto: "Objetivo 1",
    titulo: "Arquetipos, estereotipos y roles de género",
    preguntas: "Preguntas 1, 2, 4, 5, 6, 7, 8 y 9",
    dimension: "Arquetipos mediáticos, neoarquetípica, construcción simbólica, función narrativa, representación de género y desarrollo narrativo",
    titular:
      "En la serie destacan la madre abnegada, la mujer de poder y la niña rica; en la película, cuatro protagonistas recordadas por su situación sentimental.",
    chips: [
      "Cuidadora · Charo",
      "Conflictiva · Doña Nelly y Francesca",
      "Luchadora · Shirley y Teresita",
      "Mujer común o compleja · protagonistas de la película",
    ],
    filas: [
      { aspecto: "Rasgos de los personajes", resumen: "Se describen por el vestuario (recatado, elegante o llamativo), por el sufrimiento, el capricho o el control, por la clase social y por símbolos como la madre sacrificada, la mujer fuerte pero fría y la soltera juzgada." },
      { aspecto: "Desarrollo y sanción", resumen: "La serie tiende a repetir el arquetipo, aunque algunos personajes negocian el rol (Charo, Francesca) o lo transforman (Shirley, Teresita). El castigo ocurre sobre todo en la caracterización. Doña Nelly es un caso negativo: Jesús la ubicó en la estructura tradicional y Paul la vio cuestionando el rol." },
      { aspecto: "Representación de género", resumen: "Decide quien tiene recursos. Hay dependencia emocional y control ejercido también por otras mujeres. La maternidad se muestra como sacrificio, la sexualidad con doble estándar y el poder femenino con frialdad." },
    ],
    dato: { valor: 5, de: 8, etiqueta: "recordaron a Charo al pensar en personajes femeninos de la serie" },
    citas: [
      { texto: "esa faceta de sufrida", quien: "Almendra, P1" },
      { texto: "pueden recibir críticas por comportarse de una manera que en un hombre se consideraría normal", quien: "Almendra, P8" },
    ],
  },
  {
    clave: "o2",
    corto: "Objetivo 2",
    titulo: "Recursos narrativos, visuales y sonoros",
    preguntas: "Preguntas 3 y 7",
    dimension: "Semiótico-discursiva",
    titular:
      "El vestuario, la música y los escenarios se mencionaron siempre juntos y casi siempre ligados al rol o a la clase social del personaje.",
    chips: ["Vestuario", "Música propia por personaje", "Escenarios", "Humor", "El viaje en la película"],
    filas: [
      { aspecto: "Vestuario", resumen: "Fue el recurso más mencionado. El recato comunica abnegación, la elegancia poder y los colores vivos extroversión. En la película marca a la soltera y a la viuda." },
      { aspecto: "Música y escenarios", resumen: "Cada personaje tiene un tema musical que fija su rol, sobre todo Charo. Las casas y los espacios separan mundos sociales, como los González y los Maldini." },
      { aspecto: "Humor, diálogos y viaje", resumen: "El humor hace parecer normales situaciones serias y puede reforzar prejuicios. En la película el viaje relaja los códigos y deja ver la vulnerabilidad de las protagonistas." },
    ],
    citas: [
      { texto: "la ropa sobria y pulcra proyecta estatus y distancia", quien: "Xiomara, P3" },
      { texto: "la carretera actúa como una metáfora visual del encierro urbano", quien: "Jesús, P3" },
      { texto: "si yo llego a esa edad estando soltera se supone que así estoy representada de esta forma", quien: "Astrid, P3" },
    ],
  },
  {
    clave: "o3",
    corto: "Objetivo 3",
    titulo: "Lecturas hegemónicas, negociadas y oposicionales",
    preguntas: "Preguntas 2, 9, 10 y 11",
    dimension: "Interpretativa",
    titular:
      "Predominó la lectura negociada. La oposicional no apuntó a producciones enteras, sino a rasgos puntuales.",
    chips: ["Hegemónica · humor", "Negociada · predominante", "Oposicional · rasgos puntuales"],
    filas: [
      { aspecto: "Lectura negociada", resumen: "Fue la que predominó. Aceptaron una parte de cada personaje y cuestionaron otra, como la independencia de Francesca frente a su control, o la maternidad de Charo frente a su sacrificio obligado." },
      { aspecto: "Hegemónica y oposicional", resumen: "La hegemónica apareció poco, sobre todo en el humor. La oposicional se dirigió a rasgos como el clasismo, la rivalidad entre mujeres y el juicio moral desigual, y no a producciones completas." },
      { aspecto: "Distanciamiento e identificación", resumen: "Hubo distanciamiento frente a los personajes caricaturizados de la serie e identificación en la película. Doña Nelly mostró que un mismo personaje puede leerse como tradicional o como transgresor." },
    ],
    citas: [
      { texto: "Siempre, siempre hay rivalidades", quien: "Xiomara, P11" },
      { texto: "la crítica termina siendo imposible de esquivar", quien: "Josué, P10" },
    ],
  },
  {
    clave: "o4",
    corto: "Objetivo 4",
    titulo: "Aceptación, rechazo, identificación y empatía",
    preguntas: "Preguntas 11 y 12",
    dimension: "Afectiva y valorativa",
    titular:
      "La empatía se concentró en la película y el rechazo en la serie. La aceptación y el cuestionamiento se repartieron por rasgo, no por personaje completo.",
    filas: [
      { aspecto: "Aceptación", resumen: "En la serie, Francesca por su independencia y Charo como madre protectora. En la película, la amistad entre mujeres, el duelo con apoyo, la resiliencia y la verosimilitud." },
      { aspecto: "Rechazo y cuestionamiento", resumen: "Charo sufrida y sacrificada, el control de Francesca, la manipulación de Doña Nelly, el clasismo de Cayetana, las rivalidades entre mujeres y el juicio moral hacia la mujer soltera." },
      { aspecto: "Empatía e identificación", resumen: "Se concentró en la película, donde cinco participantes se sintieron cerca de Daniela, Cecilia, Connie o Lorena. En la serie fue menor y puntual." },
      { aspecto: "Criterio de valoración", resumen: "Francesca fue aceptada por su independencia y cuestionada por su control; Charo, aceptada como madre protectora y rechazada como mujer sufrida." },
    ],
    dato: { valor: 5, de: 8, etiqueta: "se sintieron cerca de alguna protagonista de la película" },
    citas: [
      { texto: "a veces una puede quedarse en situaciones que ya no la hacen feliz por miedo a cambiar", quien: "Pamela, P12" },
      { texto: "realmente no me sentí identificada a ningún personaje", quien: "Almendra, P12" },
    ],
  },
  {
    clave: "o5",
    corto: "Objetivo 5",
    titulo: "Esquemas previos, experiencias y grupos de referencia",
    preguntas: "Preguntas 13 y 14",
    dimension: "Sociocultural",
    titular:
      "Siete de los ocho participantes relacionaron su lectura con su familia, sus valores o su generación. Los personajes se leyeron junto a las mujeres que conocen.",
    filas: [
      { aspecto: "Experiencias familiares", resumen: "Compararon a Charo, Francesca y Connie con madres, tías y familiares reales para medir qué tan creíbles eran." },
      { aspecto: "Esquemas previos y mirada generacional", resumen: "Hablaron de que una mujer no tiene que cumplir expectativas como casarse o tener hijos, y de una generación más crítica con las relaciones tóxicas y más atenta a la salud mental y la independencia." },
      { aspecto: "Grupos de referencia", resumen: "La madre, las amistades, la universidad y las tías aparecieron como espacios de diálogo. No se vio una división clara de posturas entre mujeres y hombres." },
    ],
    dato: { valor: 7, de: 8, etiqueta: "conectaron su lectura con su familia, valores o generación (87,5 %)" },
    citas: [
      { texto: "romantiza aguantar malos tratos o discriminación de clases", quien: "Xiomara, P13" },
      { texto: "un ojo crítico para los patrones de conducta que antes se toleraban o normalizaban", quien: "Jesús, P13" },
    ],
  },
  {
    clave: "o6",
    corto: "Objetivo 6",
    titulo: "Apropiación y circulación de significados",
    preguntas: "Preguntas 14 y 15",
    dimension: "Pragmática y temporal",
    titular:
      "La conversación ocurrió en espacios cercanos: familia, amigas y universidad. Las prácticas digitales casi no aparecieron.",
    filas: [
      { aspecto: "Conversación y apropiación", resumen: "La película se vio con la mamá o el papá, se organizó una salida con amigas y se comentó en la universidad. Es la parte que más apareció." },
      { aspecto: "Resignificación", resumen: "Después de ver las producciones, algunos participantes cuestionaron lo que se ha normalizado, notaron prejuicios propios y vieron cómo los estereotipos se repiten y se reemplazan." },
      { aspecto: "Dimensión temporal", resumen: "La serie quedó como recuerdo de infancia, nostalgia y risa. La película dejó una experiencia posterior más fuerte." },
      { aspecto: "Prácticas digitales", resumen: "Casi no aparecieron. Solo hubo una mención a YouTube." },
    ],
    dato: { valor: 1, de: 8, etiqueta: "mencionó prácticas digitales, y solo de pasada (YouTube)" },
    citas: [
      { texto: "ninguna mujer debería tener que justificar su felicidad", quien: "Camila, P15" },
      { texto: "a veces tenemos prejuicios que ni siquiera notamos", quien: "Pamela, P15" },
      { texto: "es como un círculo vicioso", quien: "Almendra, P15" },
    ],
  },
];

export default function Hallazgos() {
  const [activo, setActivo] = useState(0);
  const t = tabs[activo];

  return (
    <section id="hallazgos" className="relative bg-claro pt-28 pb-32 px-6 sm:px-8">
      <SectionDivider fill="#ffffff" position="top" />

      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Resultados por objetivo"
          title="Lo que dijo el grupo, objetivo por objetivo"
          subtitle="Los fragmentos son textuales. Los resultados corresponden a las representaciones percibidas por el grupo y no a un análisis audiovisual independiente."
        />

        <div className="grid lg:grid-cols-[250px_1fr] gap-8 lg:gap-10">
          <Reveal direction="left" className="min-w-0">
            <ul className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {tabs.map((x, i) => (
                <li key={x.clave} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => setActivo(i)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-300 ${
                      activo === i
                        ? "bg-marino text-white border-marino shadow-lg shadow-marino/20 lg:translate-x-1"
                        : "bg-white text-marino/70 border-marino/10 hover:border-acento/40 hover:text-marino"
                    }`}
                  >
                    <span className={`block text-[11px] uppercase tracking-wide font-semibold ${activo === i ? "text-acento" : "text-acento/80"}`}>
                      {x.corto}
                    </span>
                    <span className="block text-sm font-medium mt-0.5 whitespace-nowrap lg:whitespace-normal leading-snug">
                      {x.titulo}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="min-h-[520px] min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.clave}
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs mb-3">
                  <span className="uppercase tracking-wide text-acento font-semibold">{t.preguntas}</span>
                  <span className="text-marino/40">·</span>
                  <span className="text-marino/60">Dimensión: {t.dimension}</span>
                </div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-marino mb-4 text-balance">
                  {t.titular}
                </h3>

                {t.chips && (
                  <ul className="flex flex-wrap gap-2 mb-6">
                    {t.chips.map((c) => (
                      <li
                        key={c}
                        className="text-xs sm:text-sm px-3 py-1.5 rounded-full bg-white border border-marino/10 text-marino hover:bg-acento hover:text-white hover:border-acento transition-colors duration-300"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                )}

                {t.dato && (
                  <div className="bg-marino rounded-2xl p-5 mb-6">
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <span className="text-sm text-white/85">{t.dato.etiqueta}</span>
                      <span className="font-serif text-white font-semibold shrink-0">
                        {t.dato.valor}/{t.dato.de}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        key={t.clave + "bar"}
                        className="h-full rounded-full bg-gradient-to-r from-acento to-white/70"
                        initial={{ width: 0 }}
                        animate={{ width: `${(t.dato.valor / t.dato.de) * 100}%` }}
                        transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
                      />
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {t.filas.map((f) => (
                    <GlowCard
                      key={f.aspecto}
                      className="bg-white rounded-xl p-5 border border-marino/5 hover:border-acento/30 hover:-translate-y-0.5 hover:shadow-md hover:shadow-acento/10"
                    >
                      <p className="text-xs uppercase tracking-wide text-acento font-semibold mb-1.5">{f.aspecto}</p>
                      <p className="text-sm text-marino/85 leading-relaxed">{f.resumen}</p>
                    </GlowCard>
                  ))}
                </div>

                <div className="space-y-3">
                  {t.citas.map((c) => (
                    <figure
                      key={c.quien + c.texto}
                      className="relative bg-white rounded-xl p-5 pl-8 border-l-4 border-acento shadow-sm"
                    >
                      <span
                        className="absolute left-2 top-1 font-serif text-4xl text-acento/30 leading-none select-none"
                        aria-hidden="true"
                      >
                        &ldquo;
                      </span>
                      <blockquote className="font-serif text-marino leading-relaxed">
                        {c.texto}
                      </blockquote>
                      <figcaption className="mt-2 text-xs text-acento font-semibold">
                        — ({c.quien})
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <SectionDivider fill="#0e2a47" />
    </section>
  );
}
