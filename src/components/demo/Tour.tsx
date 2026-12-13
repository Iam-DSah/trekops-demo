"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui";
import { useDemo, type Demo, type View } from "./store";

interface Step {
  view: View;
  target: string;
  title: string;
  body: string;
  enter?: (d: Demo) => void;
}

const steps: Step[] = [
  {
    view: "demo",
    target: "kpis",
    title: "Your agency's day at a glance",
    body: "New inquiries, money due this week, groups on the trail and how the season's margin is tracking.",
    enter: (d) => d.setOpenInquiry(null),
  },
  {
    view: "inquiries",
    target: "board",
    title: "Every inquiry on one board",
    body: "Website forms, Gmail, WhatsApp and TourRadar messages land here, sorted by stage, so nobody waits unnoticed.",
    enter: (d) => d.setOpenInquiry(null),
  },
  {
    view: "inquiries",
    target: "drawer",
    title: "Open an inquiry",
    body: "Emma wants Everest Base Camp for two in March. Her messages, dates and group size are in one place.",
    enter: (d) => d.setOpenInquiry("emma"),
  },
  {
    view: "quote",
    target: "itinerary",
    title: "Draft the itinerary in seconds",
    body: "TrekOps starts from your own Everest template and Emma's requests. You read and edit it before anything is sent.",
    enter: (d) => {
      d.setOpenInquiry(null);
      if (!d.drafted && !d.drafting) d.draft();
    },
  },
  {
    view: "quote",
    target: "costs",
    title: "Price it from your own rates",
    body: "Permits, flights, guide and porter days, teahouses and hotel nights come from your rate sheet. Move the margin and the price updates.",
    enter: (d) => d.setSendOpen(false),
  },
  {
    view: "quote",
    target: "send-modal",
    title: "Send it with a deposit link",
    body: "Emma can pay the deposit by card. Clients in Nepal can pay with eSewa, Khalti or Fonepay.",
    enter: (d) => d.setSendOpen(true),
  },
  {
    view: "bookings",
    target: "checklist",
    title: "Deposit in, checklist started",
    body: "When Emma pays, her booking is created with everything to arrange before 12 March: permits, flights, hotel and crew.",
    enter: (d) => {
      if (!d.quoteSent) d.sendQuote();
      else d.setSendOpen(false);
      d.payDeposit();
    },
  },
  {
    view: "costing",
    target: "margins",
    title: "See each trip's real profit",
    body: "Budget against actual, trip by trip. The Manaslu landslide cost Rs 2.4 lakh more than planned, and it shows as soon as the bills are in.",
    enter: (d) => d.setSelectedTrip("MC-1124"),
  },
  {
    view: "crew",
    target: "settle",
    title: "Settle crew pay in rupees",
    body: "Trek days × daily rate, minus the advance, paid by eSewa, bank or cash, with a record for every guide and porter.",
    enter: (d) => d.setSettleId("hari"),
  },
  {
    view: "invoices",
    target: "invoice",
    title: "Invoices without retyping",
    body: "Payments are already recorded, so invoices and the export for your accountant are ready.",
    enter: (d) => d.setSettleId(null),
  },
];

export default function Tour({ step, setStep }: { step: number | null; setStep: (n: number | null) => void }) {
  const d = useDemo();
  const dRef = useRef(d);
  useLayoutEffect(() => {
    dRef.current = d;
  });
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [vw, setVw] = useState(1200);
  const [vh, setVh] = useState(800);
  const pop = useRef<HTMLDivElement>(null);
  const [popH, setPopH] = useState(220);
  const s = step != null && step < steps.length ? steps[step] : null;
  const finished = step === steps.length;

  // Enter a step: switch screen and run its action.
  useEffect(() => {
    if (!s) return;
    const demo = dRef.current;
    if (demo.view !== s.view) demo.go(s.view);
    s.enter?.(demo);
  }, [s]);

  // Follow the target element while the tour is open.
  useEffect(() => {
    if (!s) return;
    let raf = 0;
    let scrolled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
      const el = document.querySelector<HTMLElement>(`[data-tour="${s.target}"]`);
      if (el) {
        if (!scrolled) {
          el.scrollIntoView({ block: "center", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
          scrolled = true;
        }
        const r = el.getBoundingClientRect();
        setRect((p) => (p && p.top === r.top && p.left === r.left && p.width === r.width && p.height === r.height ? p : r));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [s]);

  useLayoutEffect(() => {
    const el = pop.current;
    if (!el) return;
    const sizeObserver = new ResizeObserver(() => setPopH(el.offsetHeight));
    sizeObserver.observe(el);
    return () => sizeObserver.disconnect();
  }, [step]);

  useEffect(() => {
    if (step == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStep(null);
      if (e.key === "ArrowRight" && step < steps.length) setStep(step + 1);
      if (e.key === "ArrowLeft" && step > 0) setStep(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, setStep]);

  if (step == null) return null;

  if (finished) {
    return (
      <div className="fixed inset-0 z-[60] grid place-items-center bg-slate/60 p-4">
        <div role="dialog" aria-label="Tour finished" className="rise w-full max-w-md rounded-2xl bg-bg p-6 shadow-2xl">
          <h3 className="text-[28px] font-bold">That&apos;s TrekOps</h3>
          <p className="mt-2 text-muted">
            From Emma&apos;s first message to her booking, with costs, crew pay and invoices kept in the same place. Everything here is sample data:
            click around freely.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="accent" onClick={() => setStep(null)}>
              Explore on my own
            </Button>
            <a href="#pilot" className="inline-flex h-11 items-center rounded-lg border border-line px-4 font-semibold hover:bg-panel">
              About the pilot
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Place the card below, above, left or right of the highlighted area; dock it in a corner if nothing fits.
  const pad = 8;
  const gap = pad + 12;
  const W = 340;
  const clampTop = (t: number) => Math.min(Math.max(12, t), vh - popH - 12);
  const clampLeft = (l: number) => Math.min(Math.max(12, l), vw - W - 12);
  let style: CSSProperties = { right: 16, bottom: 16, width: W };
  if (vw < 640) style = { left: 12, right: 12, bottom: 12 };
  else if (rect) {
    if (rect.bottom + gap + popH < vh - 12) style = { top: rect.bottom + gap, left: clampLeft(rect.left), width: W };
    else if (rect.top - gap - popH > 12) style = { top: rect.top - gap - popH, left: clampLeft(rect.left), width: W };
    else if (rect.left - gap - W > 12) style = { top: clampTop(rect.top), left: rect.left - gap - W, width: W };
    else if (rect.right + gap + W < vw - 12) style = { top: clampTop(rect.top), left: rect.right + gap, width: W };
  }

  return (
    <div className="fixed inset-0 z-[60]" aria-live="polite">
      <div className="absolute inset-0" />
      {rect ? (
        <div
          className="pointer-events-none absolute rounded-xl ring-2 ring-accent transition-all duration-200"
          style={{
            top: rect.top - pad,
            left: rect.left - pad,
            width: rect.width + pad * 2,
            height: rect.height + pad * 2,
            boxShadow: "0 0 0 9999px rgba(8, 13, 18, 0.55)",
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-[rgba(8,13,18,0.55)]" />
      )}
      <div ref={pop} role="dialog" aria-label={s?.title} className="rise absolute rounded-2xl border border-line bg-bg p-5 shadow-2xl" style={style}>
        <div className="flex items-start justify-between gap-3">
          <span className="text-sm font-semibold text-accent">
            {step + 1} of {steps.length}
          </span>
          <button aria-label="End tour" onClick={() => setStep(null)} className="-mr-2 -mt-2 grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-panel">
            <X size={18} />
          </button>
        </div>
        <h3 className="mt-1 text-[22px] font-bold">{s?.title}</h3>
        <p className="mt-1 text-[15px] text-muted">{s?.body}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <Button variant="ghost" size="sm" disabled={step === 0} onClick={() => setStep(step - 1)}>
            <ArrowLeft size={15} /> Back
          </Button>
          <Button variant="accent" onClick={() => setStep(step + 1)}>
            {step === steps.length - 1 ? "Finish" : "Next"} <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
