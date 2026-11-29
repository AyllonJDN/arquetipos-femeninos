type SectionDividerProps = {
  fill: string;
  flip?: boolean;
  /** "bottom" (por defecto) cierra la sección; "top" abre la sección con el color de la anterior. */
  position?: "bottom" | "top";
};

/**
 * Borde ondulado entre secciones, pintado con el color de la sección
 * vecina. Reemplaza el corte diagonal por una curva suave para que el
 * paso de una sección a otra se sienta continuo y no brusco.
 */
export default function SectionDivider({
  fill,
  flip = false,
  position = "bottom",
}: SectionDividerProps) {
  const isTop = position === "top";
  return (
    <div
      className={`absolute left-0 right-0 h-12 sm:h-20 pointer-events-none ${
        isTop ? "top-0 rotate-180" : "bottom-0"
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="w-full h-full block"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <path
          d="M0,100 L0,62 C180,18 360,8 560,34 C780,64 980,82 1180,52 C1290,36 1380,30 1440,38 L1440,100 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
