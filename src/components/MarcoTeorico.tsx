"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import GlowCard from "./GlowCard";
import SectionDivider from "./SectionDivider";

const entradas = [
  {
    autor: "Stuart Hall",
    anio: "1980",
    tema: "Codificación / decodificación",
    texto:
      "El significado de un mensaje mediático no es fijo: se construye en la tensión entre el código con el que fue codificado y los códigos con los que cada audiencia lo decodifica. De ahí que un mismo personaje pueda generar lecturas hegemónicas, negociadas u oposicionales según quién lo mire.",
  },
  {
    autor: "Jesús Martín-Barbero",
    anio: "1987",
    tema: "De los medios a las mediaciones",
    texto:
      "Lo decisivo no es el mensaje en sí mismo, sino los lugares desde donde el público le da sentido: la familia, el barrio, el género, la generación. La recepción ocurre en esas mediaciones, no solo frente a la pantalla.",
  },
  {
    autor: "Carl Gustav Jung",
    anio: "1964",
    tema: "Teoría de los arquetipos",
    texto:
      "Los arquetipos son imágenes, símbolos y patrones universales del inconsciente colectivo. Se repiten en mitos, relatos y representaciones sociales, y por eso permiten reconocer figuras como la madre, la heroína, la doncella o la anciana sabia.",
  },
  {
    autor: "Garrido y Zaptsi",
    anio: "2021",
    tema: "Taxonomía neoarquetípica",
    texto:
      "Agrupan los arquetipos televisivos en cinco familias: la conocedora, la cuidadora, la luchadora, la conflictiva y la mujer común. Advierten que algunas series amplían esos modelos y desafían los estereotipos al mostrar mujeres más diversas.",
  },
  {
    autor: "Casetti y Di Chio · Barthes",
    anio: "1991 · 1977",
    tema: "Recursos audiovisuales y significado",
    texto:
      "Los recursos de una producción se combinan como códigos para contar una historia, y ninguno está puesto al azar. Todo signo tiene un significado denotativo, lo que se ve tal cual, y uno connotativo, los valores culturales que se le pegan.",
  },
  {
    autor: "Alarcón-Llontop et al.",
    anio: "2025",
    tema: "Antecedente peruano",
    texto:
      "Estudian la presencia de mujeres en las series de ficción peruanas de 2023, publicado en Comunicación y Medios. Es el antecedente más cercano al caso de estudio: según la tesis, muestra una mezcla de estereotipos tradicionales y nuevos roles.",
  },
  {
    autor: "En esta tesis",
    anio: "",
    tema: "Cómo se aplican los marcos",
    texto:
      "Estos marcos permiten leer el focus group no como una simple medición de gustos, sino como el lugar donde ocho jóvenes negocian, rechazan y se apropian de los arquetipos femeninos según su propia experiencia de género, clase y generación.",
  },
];

const variables = [
  {
    nombre: "Recepción del discurso mediático",
    rol: "Concepto central",
    dims: [
      "Semiótico-discursiva",
      "Interpretativa",
      "Afectiva y valorativa",
      "Sociocultural",
      "Pragmática",
      "Temporal",
    ],
  },
  {
    nombre: "Arquetipos femeninos",
    rol: "Fenómeno que recibe la audiencia",
    dims: [
      "Mitológico-culturales",
      "Mediáticos tradicionales",
      "Taxonomía neoarquetípica",
      "Construcción simbólica",
      "Función narrativa",
      "Representación de género",
      "Desarrollo narrativo",
    ],
  },
];

export default function MarcoTeorico() {
  const [activo, setActivo] = useState(0);
  const actual = entradas[activo];

  return (
    <section id="marco-teorico" className="relative bg-marino pt-20 pb-32 px-6 sm:px-8 overflow-hidden">
      <div
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-acento/10 blur-3xl animate-float-slow"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-acento font-semibold mb-3 text-center">
            Marco teórico
          </p>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white mb-3 text-center">
            Los lentes para leer la recepción
          </h2>
          <p className="text-center text-sm text-white/50 mb-14 max-w-xl mx-auto">
            Una perspectiva de recepción activa: el sentido se construye entre el mensaje y quien lo recibe.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-[270px_1fr] gap-8 md:gap-12 mb-20">
          <Reveal direction="left" className="min-w-0">
            <ul className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              {entradas.map((e, i) => (
                <li key={e.autor} className="shrink-0 md:shrink">
                  <button
                    type="button"
                    onClick={() => setActivo(i)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 border-l-2 ${
                      activo === i
                        ? "border-acento bg-white/10 text-white translate-x-1"
                        : "border-white/10 text-white/50 hover:text-white/80 hover:border-white/30 hover:bg-white/[0.03]"
                    }`}
                  >
                    <span className="block text-sm font-semibold whitespace-nowrap md:whitespace-normal">
                      {e.autor} {e.anio && `(${e.anio})`}
                    </span>
                    <span className="block text-xs text-white/40 mt-0.5 whitespace-nowrap md:whitespace-normal">
                      {e.tema}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="min-w-0">
            <div className="relative min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activo}
                  initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    className="block w-10 h-[3px] bg-gradient-to-r from-acento to-white/60 rounded-full mb-5"
                    aria-hidden="true"
                  />
                  <p className="font-serif text-xl sm:text-2xl text-white leading-snug text-balance mb-6">
                    {actual.texto}
                  </p>
                  <p className="text-sm text-acento font-semibold">
                    — {actual.autor}
                    {actual.anio && ` (${actual.anio})`}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-acento font-semibold mb-2 text-center">
            Mapa de variables
          </p>
          <h3 className="font-serif font-semibold text-xl text-white mb-10 text-center">
            Dos variables, trece dimensiones de análisis
          </h3>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {variables.map((v, i) => (
            <Reveal key={v.nombre} direction={i === 0 ? "left" : "right"} delay={i * 0.1}>
              <GlowCard
                tone="dark"
                className="bg-white/[0.04] border border-white/10 hover:border-acento/50 rounded-2xl p-6 h-full"
              >
                <p className="text-xs uppercase tracking-wide text-acento font-semibold mb-1">{v.rol}</p>
                <h4 className="font-serif font-semibold text-lg text-white mb-5">{v.nombre}</h4>
                <ul className="flex flex-wrap gap-2">
                  {v.dims.map((d, k) => (
                    <motion.li
                      key={d}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + k * 0.06, duration: 0.4 }}
                      whileHover={{ y: -2, backgroundColor: "rgba(62,107,153,0.55)" }}
                      className="text-xs sm:text-sm px-3 py-1.5 rounded-full bg-white/10 text-white/90 border border-white/10 cursor-default"
                    >
                      <span className="text-acento font-semibold mr-1.5">{k + 1}</span>
                      {d}
                    </motion.li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>

      <SectionDivider fill="#ffffff" />
    </section>
  );
}
