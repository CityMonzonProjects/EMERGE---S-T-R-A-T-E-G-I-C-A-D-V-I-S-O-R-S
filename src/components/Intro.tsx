import { useState, useEffect } from "react";
import { m } from "framer-motion";

const SESSION_KEY = "emerge.intro.shown";

const wipeTrans = { duration: 1.0, ease: [0.55, 0, 0.45, 1] } as const;

export default function Intro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem(SESSION_KEY);
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    // Entries complete ~0.9s · hold · exit 1.0s → total ~5.0s
    const t = setTimeout(() => setExiting(true), 4000);
    return () => clearTimeout(t);
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* Overlay — wipes left-to-right via clip-path */}
      <m.div
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={exiting ? { clipPath: "inset(0% 0% 0% 100%)" } : undefined}
        transition={exiting ? wipeTrans : undefined}
        onAnimationComplete={() => {
          if (exiting) {
            sessionStorage.setItem(SESSION_KEY, "1");
            setVisible(false);
          }
        }}
        className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-950"
      >
        <div className="flex flex-col items-center">
          {/* Accent line + wordmark on the same row */}
          <div className="flex items-center gap-[14px]">
            <m.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              style={{ originY: "top" }}
              className="h-[34px] w-0.5 bg-cyan-500"
            />
            <m.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="font-display text-4xl font-light tracking-[0.17em] text-white"
            >
              Emerge
            </m.p>
          </div>

          {/* Tagline */}
          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
            className="mt-2 font-sans text-[9px] uppercase tracking-[0.45em] text-silver-500"
            style={{ marginRight: "-0.45em" }}
          >
            Strategic Advisors
          </m.p>

          {/* Decorative line */}
          <m.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
            style={{ originX: "left" }}
            className="mt-8 h-px w-48 bg-cyan-500/30"
          />
        </div>
      </m.div>

      {/* Cyan edge line — runs left→right at the wipe boundary */}
      {exiting && (
        <m.div
          initial={{ x: 0 }}
          animate={{ x: "100vw" }}
          transition={wipeTrans}
          className="fixed left-0 top-0 z-[201] h-full w-px bg-cyan-500/60"
        />
      )}
    </>
  );
}
