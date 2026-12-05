// Ruta: src/hooks/usePageMeta.ts
import { useEffect } from "react";

const ORIGIN = "https://emergestrategicadvisors.com"; // TODO: confirm domain

type Options = {
  description?: string;
  /** Route path such as "/privacy". Sets canonical and og:url. */
  path?: string;
};

// Points an existing head element attribute at a new value; returns the undo.
function setAttr(selector: string, attr: string, value: string): () => void {
  const el = document.head.querySelector(selector);
  if (!el) return () => {};
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return () => {
    if (previous !== null) el.setAttribute(attr, previous);
  };
}

// Sets title, description, canonical/og:url and optional noindex for a
// sub-page, and restores the previous values when the page unmounts.
export function usePageMeta(title: string, noindex = false, options: Options = {}) {
  const { description, path } = options;
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const undo: Array<() => void> = [];

    undo.push(setAttr('meta[property="og:title"]', "content", title));
    undo.push(setAttr('meta[name="twitter:title"]', "content", title));
    if (description) {
      undo.push(setAttr('meta[name="description"]', "content", description));
      undo.push(setAttr('meta[property="og:description"]', "content", description));
      undo.push(setAttr('meta[name="twitter:description"]', "content", description));
    }
    if (path) {
      const url = ORIGIN + path;
      undo.push(setAttr('link[rel="canonical"]', "href", url));
      undo.push(setAttr('meta[property="og:url"]', "content", url));
    }

    let meta: HTMLMetaElement | null = null;
    if (noindex) {
      meta = document.createElement("meta");
      meta.name = "robots";
      meta.content = "noindex";
      document.head.appendChild(meta);
    }
    return () => {
      document.title = previousTitle;
      undo.forEach((fn) => fn());
      meta?.remove();
    };
  }, [title, noindex, description, path]);
}
