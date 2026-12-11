// Ruta: src/components/Hero.tsx
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { m, useScroll, useTransform } from "framer-motion";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);
  return matches;
}
import { PARTS, SECTIONS } from "../data/workbook";
import Eyebrow from "./Eyebrow";
import Glyph from "./icons/Glyph";
import Icon from "./icons/Icon";
import type { IconName } from "./icons/names";
import { EASE } from "./motion";

const disciplines: { icon: IconName; label: string }[] = [
  { icon: "diagnosis", label: "Strategic Diagnosis" },
  { icon: "growth", label: "Growth Planning" },
  { icon: "operations", label: "Operational Optimization" },
];

const SLIDES = [
  { name: "executive",  alt: "Business executive in a dark suit, fastening his jacket" },
  { name: "boardroom",  alt: "" },
  { name: "advisory",   alt: "" },
] as const;

function Line({ children, delay, className = "" }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.3em] -mb-[0.3em]">
      <m.span
        className={`block ${className}`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </m.span>
    </span>
  );
}


export default function Hero() {
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Timer-based carousel: starts when section enters viewport, pauses when it
  // leaves, stops at last slide (no loop), desktop only.
  useEffect(() => {
    if (isMobile) return;
    const section = sectionRef.current;
    if (!section) return;
    let timer: ReturnType<typeof setInterval> | null = null;

    const start = () => {
      if (timer !== null) return;
      timer = setInterval(() => {
        setActiveIndex((prev) => {
          if (prev >= SLIDES.length - 1) {
            clearInterval(timer!);
            timer = null;
            return prev;
          }
          return prev + 1;
        });
      }, 4000);
    };
    const stop = () => { if (timer !== null) { clearInterval(timer); timer = null; } };

    const obs = new IntersectionObserver(
      ([entry]) => { entry.isIntersecting ? start() : stop(); },
      { threshold: 0.3 },
    );
    obs.observe(section);
    return () => { obs.disconnect(); stop(); };
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative isolate overflow-hidden bg-navy-950 bg-[radial-gradient(70%_55%_at_85%_0%,rgba(0,194,255,0.10),transparent_70%)]"
    >
      {/* Column guides */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-4 px-5 sm:px-8 lg:grid-cols-12">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className={`border-l border-white/[0.035] ${i >= 4 ? "hidden lg:block" : ""} ${
                i === 3 ? "border-r lg:border-r-0" : ""
              } ${i === 11 ? "border-r" : ""}`}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        {/* Text column */}
        <div className="flex flex-col justify-center lg:col-span-7 lg:pr-6">
          <Eyebrow onDark>Strategic Advisory Firm</Eyebrow>

          <h1 className="mt-8 font-display text-[clamp(3rem,7vw,6rem)] font-normal leading-[0.9] tracking-[-0.03em] text-white">
            <Line delay={0.05}>Clear Strategy.</Line>
            <Line delay={0.18} className="italic text-cyan-400">
              Real Growth.
            </Line>
          </h1>

          <p className="mt-8 max-w-[34rem] text-[1.0625rem] leading-[1.78] text-silver-300 text-pretty">
            We turn complex business challenges into clear, measurable growth—working side by side
            with leadership teams from diagnosis through execution.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/discovery"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-cyan-500 pl-7 pr-6 text-base font-semibold text-navy-950 transition-colors hover:bg-cyan-400"
            >
              Start Your Discovery
              <span className="grid size-8 place-items-center rounded-full bg-navy-950 text-cyan-400 transition-transform group-hover:translate-x-0.5">
                <Glyph name="arrowRight" size={16} />
              </span>
            </a>
            <a
              href="#process"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-base font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5"
            >
              How We Work
            </a>
          </div>

          <p className="mt-8 flex items-center gap-3 text-sm text-silver-500">
            <Icon name="workbook" size={22} className="shrink-0 text-silver-300" />
            Every engagement begins with our Discovery Workbook.
          </p>
        </div>

        {/* Photo carousel — static on mobile, scroll-driven crossfade on desktop */}
        <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none">
          <div
            className="relative overflow-hidden rounded-sm aspect-[3/4] sm:aspect-[4/5]"
            style={{ maxHeight: isMobile ? 480 : 580 }}
          >
            {isMobile ? (
              <img
                src={`/images/${SLIDES[0].name}-1600.webp`}
                srcSet={`/images/${SLIDES[0].name}-800.webp 800w, /images/${SLIDES[0].name}-1600.webp 1600w`}
                sizes="90vw"
                alt={SLIDES[0].alt}
                width={1600}
                height={2000}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full scale-[1.08] object-cover"
              />
            ) : (
              SLIDES.map((s, i) => (
                <m.img
                  key={s.name}
                  src={`/images/${s.name}-1600.webp`}
                  srcSet={`/images/${s.name}-800.webp 800w, /images/${s.name}-1600.webp 1600w`}
                  sizes="42vw"
                  alt={s.alt}
                  width={1600}
                  height={2000}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : undefined}
                  decoding="async"
                  className={`absolute inset-0 h-full w-full scale-[1.08] object-cover transition-opacity duration-[800ms] ease-in-out ${
                    i === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ translateY: parallaxY }}
                />
              ))
            )}
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy-950/65 via-transparent to-navy-950/15" />
          </div>

          {/* Workbook card */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.95 }}
            className="absolute -right-2 bottom-6 w-56 rounded-xl border border-white/10 bg-navy-950/85 p-4 shadow-2xl shadow-black/30 backdrop-blur-md sm:-right-5 sm:bottom-10"
          >
            <div className="flex items-center gap-3">
              <Icon name="workbook" size={22} className="text-silver-300" />
              <p className="text-xs font-semibold text-white">Discovery Workbook</p>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-silver-400">
              {PARTS.length} parts · {SECTIONS.length} short steps · saves as you go
            </p>
            <div aria-hidden="true" className="mt-2.5 flex gap-1">
              {PARTS.map((p, i) => (
                <span key={p.id} className={`h-1 flex-1 rounded-full ${i < 3 ? "bg-cyan-500" : "bg-white/15"}`} />
              ))}
            </div>
          </m.div>
        </div>
      </div>

      {/* The three disciplines */}
      <div className="relative border-t border-white/[0.08]">
        <ul className="mx-auto grid max-w-7xl px-5 sm:grid-cols-3 sm:px-8">
          {disciplines.map((d, i) => (
            <li key={d.label} className={`border-white/[0.08] ${i > 0 ? "border-t sm:border-l sm:border-t-0" : ""}`}>
              <a
                href="#services"
                className={`group flex items-center gap-4 py-7 text-silver-400 transition-colors hover:text-white ${
                  i > 0 ? "sm:pl-6 lg:pl-8" : ""
                }`}
              >
                <span aria-hidden="true" className="font-display text-sm italic text-cyan-400/70">
                  0{i + 1}
                </span>
                <Icon name={d.icon} size={26} />
                <span className="text-[13px] font-medium tracking-[0.03em]">{d.label}</span>
                <Glyph
                  name="arrowRight"
                  size={15}
                  className="ml-auto opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
