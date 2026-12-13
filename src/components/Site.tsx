"use client";

// One page, two views: the story (default) and the clickable demo.
// The demo's screens live in the URL hash (#inquiries, #quote, …) so each one can be linked to.
import { useCallback, useEffect, useState } from "react";
import Story from "./story/Story";
import DemoApp from "./demo/DemoApp";
import { VIEWS, type View } from "./demo/store";

function readHash(): { view: View | null; tour: boolean } {
  const h = window.location.hash.slice(1);
  if (h === "tour") return { view: "demo", tour: true };
  return { view: (VIEWS as string[]).includes(h) ? (h as View) : null, tour: false };
}

export default function Site() {
  const [view, setView] = useState<View | null>(null);
  const [tour, setTour] = useState(false);

  useEffect(() => {
    let last: View | null = null;
    const sync = () => {
      const r = readHash();
      if (r.view && !last) window.scrollTo(0, 0);
      if (!r.view && last) {
        const id = window.location.hash.slice(1);
        requestAnimationFrame(() => {
          const el = id ? document.getElementById(id) : null;
          if (el) el.scrollIntoView();
          else window.scrollTo(0, 0);
        });
      }
      last = r.view;
      setView(r.view);
      setTour(r.tour);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const go = useCallback((v: View) => {
    if (window.location.hash !== `#${v}`) window.location.hash = v;
  }, []);

  return view ? <DemoApp view={view} go={go} autoTour={tour} /> : <Story />;
}
