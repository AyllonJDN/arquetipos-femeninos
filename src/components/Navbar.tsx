"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#objetivos", label: "Objetivos" },
  { href: "#introduccion", label: "Introducción" },
  { href: "#justificacion", label: "Justificación" },
  { href: "#marco-teorico", label: "Marco teórico" },
  { href: "#metodologia", label: "Metodología" },
  { href: "#codificacion", label: "Codificación" },
  { href: "#resultados", label: "Arquetipos" },
  { href: "#hallazgos", label: "Hallazgos" },
  { href: "#discusion", label: "Discusión" },
  { href: "#hipotesis", label: "Hipótesis" },
  { href: "#conclusiones", label: "Conclusiones" },
  { href: "#referencias", label: "Referencias" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Resalta en el menú la sección que se está viendo
  useEffect(() => {
    const els = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 text-white transition-colors duration-300 ${
        scrolled ? "bg-marino/95 backdrop-blur-sm shadow-md" : "bg-marino"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#inicio"
          className="font-serif font-semibold text-sm sm:text-base tracking-wide whitespace-nowrap mr-4"
          onClick={() => setOpen(false)}
        >
          <span className="2xl:hidden">AF</span>
          <span className="hidden 2xl:inline">Arquetipos Femeninos</span>
        </a>

        <ul className="hidden xl:flex items-center gap-3.5 text-[13px]">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative whitespace-nowrap transition-colors duration-200 hover:text-white after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:bg-acento after:transition-all after:duration-300 hover:after:w-full ${
                  active === link.href ? "text-white after:w-full" : "text-white/65 after:w-0"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="xl:hidden p-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <ul className="xl:hidden bg-marino border-t border-white/10 px-4 pb-4 flex flex-col gap-3 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block py-1 hover:text-acento transition-colors duration-150"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <motion.div
        className="absolute left-0 right-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-acento via-white/70 to-acento shadow-[0_0_12px_rgba(62,107,153,0.9)]"
        style={{ scaleX }}
      />
    </header>
  );
}
