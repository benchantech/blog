"use client";

import { type MouseEvent, type ReactNode, useEffect, useRef } from "react";
import styles from "./client.module.css";

const STEP = "[data-step]";

/**
 * Shows one triage step at a time. The steps are server-rendered children, and
 * each one is a real section with an id and real `#id` links between them.
 *
 * WITHOUT SCRIPT IT STILL WORKS. The stylesheet picks the step with `:target`,
 * so the links alone move a visitor through. This component takes over once it
 * has mounted (`data-ready`), which adds focus on the new heading, and the
 * right step after the browser's Back button from another page.
 *
 * WHY IT CALLS `history.pushState` RATHER THAN LETTING THE LINK RUN. A native
 * `#id` navigation leaves a history entry with no Next.js state, and the App
 * Router ignores Back onto such an entry: the address changes and the page does
 * not. Next patches `pushState` to carry its own state, so going through it
 * keeps every entry restorable.
 */
export function TriageSteps({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tree = root.current;
    if (!tree) return;
    const steps = [...tree.querySelectorAll<HTMLElement>(STEP)];
    const byId = new Map(steps.map((step) => [step.id, step]));

    const show = (id: string, moved: boolean) => {
      const hit = byId.get(id);
      // A link to something below the steps leaves the open step as it is.
      if (!hit && id !== "") return;
      const open = hit ?? steps[0];
      for (const step of steps) step.toggleAttribute("data-open", step === open);
      if (!moved) return;
      tree.scrollIntoView();
      open.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    };

    const current = () => {
      try {
        return decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return "";
      }
    };

    show("", false);
    show(current(), false);
    tree.setAttribute("data-ready", "");

    const onMove = () => show(current(), true);
    // The header's own link to `/` changes the address without either event.
    const onHomeLink = (event: globalThis.MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.getAttribute("href") === "/") show("", false);
    };
    window.addEventListener("popstate", onMove);
    window.addEventListener("hashchange", onMove);
    document.addEventListener("click", onHomeLink);
    return () => {
      window.removeEventListener("popstate", onMove);
      window.removeEventListener("hashchange", onMove);
      document.removeEventListener("click", onHomeLink);
    };
  }, []);

  const onStep = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    const href = link?.getAttribute("href") ?? "";
    if (!href.startsWith("#")) return;
    event.preventDefault();
    window.history.pushState(null, "", href);
    // `pushState` fires no event of its own, so the step is told directly.
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  return (
    <div className={styles.tree} ref={root} onClick={onStep}>
      {children}
    </div>
  );
}
