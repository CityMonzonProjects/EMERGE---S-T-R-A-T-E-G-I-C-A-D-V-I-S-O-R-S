// Ruta: src/hooks/usePageMeta.ts
import { useEffect } from "react";

type PageMetaOptions = {
  noindex?: boolean;
  canonical?: string;
};

// Sets the document title, canonical URL and optionally noindex for a sub-page,
// then restores the previous values when the page unmounts.
export function usePageMeta(title: string, opts: PageMetaOptions = {}) {
  const { noindex = false, canonical } = opts;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const canonicalEl = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    const previousHref = canonicalEl?.getAttribute("href") ?? null;
    if (canonical && canonicalEl) canonicalEl.setAttribute("href", canonical);

    let robotsMeta: HTMLMetaElement | null = null;
    if (noindex) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      robotsMeta.content = "noindex, nofollow";
      document.head.appendChild(robotsMeta);
    }

    return () => {
      document.title = previousTitle;
      if (canonicalEl && previousHref !== null) canonicalEl.setAttribute("href", previousHref);
      robotsMeta?.remove();
    };
  }, [title, noindex, canonical]);
}
