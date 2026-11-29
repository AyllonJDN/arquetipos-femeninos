"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const referencias: string[] = [
  "Alarcón-Llontop, L.-R., Antón-Chávez, A., & Clavijo-Correa, J. (2025). Presencia de mujeres en series de ficción televisiva peruanas (2023): Desafíos narrativos de la representación femenina. Comunicación y Medios, 34(51), 149–161. https://doi.org/10.5354/0719-1529.2025.76182",
  "Ang, I. (1985). Watching Dallas: Soap opera and the melodramatic imagination. Methuen.",
  "Barthes, R. (1964). Éléments de sémiologie. Communications, 4, 91–135.",
  "Barthes, R. (1977). Image, music, text (S. Heath, Trad.). Fontana Press.",
  "Bartoletti, R. (2026). Archetypal images and the media imaginary: Potentials and limitations of superheroic Great Mothers. Italian Sociological Review, 16(15S), 333–349. https://doi.org/10.13136/isr.v16i15S.1111",
  "Beauvoir, S. de. (1949). Le deuxième sexe. Gallimard.",
  "Beauvoir, S. de. (2011). El segundo sexo. Cátedra. (Obra original publicada en 1949)",
  "Berger, J. (2000). Modos de ver. Gustavo Gili. (Obra original publicada en 1972)",
  "Bobaru, N. (2025). Subversive heroines. Redefining the female hero’s journey in the selected works of Kathy Acker, Angela Carter, and Margaret Atwood. Analele Universității „Ovidius” Constanța. Seria Filologie, 36(1), 34–51. https://www.ceeol.com/search/article-detail?id=1355879",
  "Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. Qualitative Research in Psychology, 3(2), 77–101. https://doi.org/10.1191/1478088706qp063oa",
  "Butler, J. (2007). El género en disputa: El feminismo y la subversión de la identidad. Paidós. (Obra original publicada en 1990)",
  "Casetti, F., & Di Chio, F. (1991). Cómo analizar un film. Paidós.",
  "Cuenca Orellana, N. (2022). El arco de transformación de Daphne en Bridgerton (Chris Van Dusen, 2020): De princesa prefeminista a heroína postfeminista. Revista de Investigaciones Feministas, 13(1), 497–505. https://revistas.ucm.es/index.php/INFE/es/article/view/76725",
  "de Certeau, M. (1996). La invención de lo cotidiano: Artes de hacer (Vol. 1). Universidad Iberoamericana. (Obra original publicada en 1980)",
  "Federici, S. (2010). Calibán y la bruja: Mujeres, cuerpo y acumulación originaria. Traficantes de Sueños.",
  "Friedan, B. (2009). La mística de la feminidad. Cátedra. (Obra original publicada en 1963)",
  "García-Vega, A., & De la Fuente Prieto, J. (2022). La creación de contenidos de ficción juveniles en redes sociales: Interacción entre comunidades de fans y plataformas de TV. Icono 14, 20(1). https://doi.org/10.7195/ri14.v20i1.1764",
  "Garrido, R., & Zaptsi, A. (2021). Archetypes, Me Too, Time’s Up and the representation of diverse women on TV. Comunicar, 29(68). https://doi.org/10.3916/C68-2021-02",
  "Gómez Bellido, M., & Martínez García, Á. (2026). Mujeres y arquetipos. Análisis crítico del papel de los personajes femeninos en el cine español del primer trimestre de 2023. Oceánide, 18, 18–27. https://doi.org/10.37668/oceanide.v18i.155",
  "Gómez-Puertas, L. (Coord.), Besalú, R., Figueras-Maz, M., Arciniega-Cáceres, M., Gómez-Domínguez, P., Guerrero-Pico, M., & Oliva, M. (2023). Los referentes simbólicos de la “generación de las crisis”: Cómo interpretan la ciudadanía, el bienestar y la cultura laboral a partir de las series televisivas más consumidas por la juventud española (2008–2020). Centro Reina Sofía de Fad Juventud. https://doi.org/10.5281/zenodo.10144165",
  "Hall, S. (1980). Encoding/decoding. En S. Hall, D. Hobson, A. Lowe, & P. Willis (Eds.), Culture, media, language (pp. 128–138). Hutchinson.",
  "Hall, S. (1997). Representation: Cultural representations and signifying practices. Sage Publications.",
  "Hernández-Sampieri, R., & Mendoza Torres, C. P. (2018). Metodología de la investigación: Las rutas cuantitativa, cualitativa y mixta. McGraw-Hill Education.",
  "Jenkins, H. (2008). Convergence culture: La cultura de la convergencia de los medios de comunicación. Paidós.",
  "Jermyn, D. (2026). ‘The Hulk is the only menopausal role model in the history of TV and film’: Re-visioning the ‘messiness’ of menopause and Bridget Christie’s The Change. European Journal of Cultural Studies. https://doi.org/10.1177/13675494261432714",
  "Jung, C. G. (1964). El hombre y sus símbolos. Paidós.",
  "Jung, C. G. (2002). Los arquetipos y lo inconsciente colectivo. Trotta. (Obra original publicada en 1934)",
  "Lippmann, W. (1922). Public opinion. Harcourt, Brace and Company.",
  "Livingstone, S. (1998). Making sense of television: The psychology of audience interpretation (2.ª ed.). Routledge.",
  "Maguiña-Ballón, A., & Chávez-Somoza, A. R. (2024). La percepción de los comportamientos tóxicos influidos por las expectativas románticas de la ficción. Revista Contacto, 4(2), 17–35. https://doi.org/10.48204/contacto.v4n2.6667",
  "Martín-Barbero, J. (1987). De los medios a las mediaciones: Comunicación, cultura y hegemonía. Editorial Gustavo Gili.",
  "Mittell, J. (2015). Complex TV: The poetics of contemporary television storytelling. New York University Press.",
  "Morales Pino, L. A. (2022). Feminidades ideales, deseos reales: Blanca Sol (1888) de Mercedes Cabello de Carbonera y La muñeca (1895), de Carmela Eulate Sanjurjo… Estudios Filológicos, 70, 45–68.",
  "Morejón-Llamas, N. (2025). Sororidad e interseccionalidad de género en la ficción estadounidense: The Bold Type como caso de estudio. Doxa Comunicación, 41, 285–305. https://doi.org/10.31921/doxacom.n41a2217",
  "Morgan, D. L. (1997). Focus groups as qualitative research (2nd ed.). SAGE Publications. https://doi.org/10.4135/9781412984287",
  "Morley, D. (1996). Televisión, audiencias y estudios culturales. Amorrortu.",
  "Mulvey, L. (1975). Visual pleasure and narrative cinema. Screen, 16(3), 6–18.",
  "Murdock, M. (1990). The heroine’s journey. Shambhala.",
  "Okuda Benavides, M., & Gómez-Restrepo, C. (2005). Métodos en investigación cualitativa: triangulación. Revista Colombiana de Psiquiatría, 34(1), 118–124.",
  "Orozco Gómez, G. (1996). Televisión y audiencias: Un enfoque de mediación. Ediciones de la Torre.",
  "Propp, V. (2001). Morfología del cuento. Akal. (Obra original publicada en 1928)",
  "Shaikh, N. P., & Ghalian, S. (2025). ‘Angry Young Women’: Evolving forms of female resistance in contemporary Bollywood cinema. Intersections: Gender and Sexuality in Asia and the Pacific, 52.",
  "Tuchman, G. (1978). The symbolic annihilation of women by the mass media. En G. Tuchman, A. K. Daniels, & J. Benét (Eds.), Hearth and home: Images of women in the mass media (pp. 3–38). Oxford University Press.",
  "Van Dijk, T. A. (1997). Racismo y análisis crítico de los medios. Paidós.",
  "Weber, S., Sadler, M., & Mengelkamp, C. (2025). Best version of yourself? TikToxic effects of That-Girl videos on mood, body satisfaction, dieting intentions, and self discipline. Social Sciences, 14(8), 450. https://doi.org/10.3390/socsci14080450",
  "Werman, A. (2025). The deconstruction of feminine archetypes in Mariana Silva Yrigoyen’s Interior F. Lublin Studies in Modern Languages and Literature, 49(3), 57–68.",
  "Wolf, N. (1991). El mito de la belleza. Emecé. (Obra original publicada en 1990)",
];

const URL_RE = /(https?:\/\/\S+)/;

function Linkificada({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(URL_RE).map((parte, i) =>
        URL_RE.test(parte) ? (
          <a
            key={i}
            href={parte}
            target="_blank"
            rel="noopener noreferrer"
            className="text-acento hover:underline break-all"
          >
            {parte}
          </a>
        ) : (
          <span key={i}>{parte}</span>
        ),
      )}
    </>
  );
}

export default function Referencias() {
  const [q, setQ] = useState("");

  const lista = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? referencias.filter((r) => r.toLowerCase().includes(t)) : referencias;
  }, [q]);

  return (
    <section id="referencias" className="relative bg-white pt-16 pb-20 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Bibliografía"
          title="Referencias"
          subtitle={`${referencias.length} fuentes en formato APA. Busca por autor, año o tema.`}
        />

        <Reveal>
          <label className="relative block max-w-md mx-auto mb-10">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-marino/40"
              size={18}
              aria-hidden="true"
            />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar en las referencias…"
              aria-label="Buscar en las referencias"
              className="w-full rounded-full bg-claro border border-marino/10 pl-11 pr-4 py-3 text-sm text-marino placeholder:text-marino/40 outline-none focus:border-acento focus:ring-4 focus:ring-acento/15 transition-all"
            />
          </label>
        </Reveal>

        {lista.length === 0 ? (
          <p className="text-center text-sm text-marino/50">No hay referencias que coincidan con la búsqueda.</p>
        ) : (
          <ul className="grid md:grid-cols-2 gap-x-10 gap-y-3">
            {lista.map((r) => (
              <li
                key={r}
                className="text-xs sm:text-[13px] leading-relaxed text-marino/75 pl-5 -indent-5 py-1 border-b border-marino/5"
              >
                <Linkificada texto={r} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
