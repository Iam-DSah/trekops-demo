"use client";

import { useState, type ComponentType } from "react";
import { ArrowLeft, CalendarCheck, FileText, Inbox, LayoutDashboard, Play, Receipt, TrendingUp, Users, Wallet, type LucideIcon } from "lucide-react";
import { agency } from "@/lib/data";
import { Avatar, Badge, Button, Logo, cx } from "@/components/ui";
import { DemoProvider, useDemo, type View } from "./store";
import Tour from "./Tour";
import Dashboard from "./screens/Dashboard";
import Inquiries from "./screens/Inquiries";
import Quote from "./screens/Quote";
import Bookings from "./screens/Bookings";
import Costing from "./screens/Costing";
import Payments from "./screens/Payments";
import Crew from "./screens/Crew";
import Invoices from "./screens/Invoices";

const nav: { v: View; label: string; icon: LucideIcon }[] = [
  { v: "demo", label: "Today", icon: LayoutDashboard },
  { v: "inquiries", label: "Inquiries", icon: Inbox },
  { v: "quote", label: "Quotes", icon: FileText },
  { v: "bookings", label: "Bookings", icon: CalendarCheck },
  { v: "costing", label: "Trip costing", icon: TrendingUp },
  { v: "payments", label: "Payments", icon: Wallet },
  { v: "crew", label: "Crew pay", icon: Users },
  { v: "invoices", label: "Invoices", icon: Receipt },
];

const screens: Record<View, ComponentType> = {
  demo: Dashboard,
  inquiries: Inquiries,
  quote: Quote,
  bookings: Bookings,
  costing: Costing,
  payments: Payments,
  crew: Crew,
  invoices: Invoices,
};

export default function DemoApp({ view, go, autoTour }: { view: View; go: (v: View) => void; autoTour: boolean }) {
  return (
    <DemoProvider view={view} go={go}>
      <Shell autoTour={autoTour} />
    </DemoProvider>
  );
}

function Shell({ autoTour }: { autoTour: boolean }) {
  const d = useDemo();
  const [step, setStep] = useState<number | null>(autoTour ? 0 : null);
  // Start the tour again whenever the page is opened at #tour.
  const [prevAuto, setPrevAuto] = useState(autoTour);
  if (autoTour !== prevAuto) {
    setPrevAuto(autoTour);
    if (autoTour) setStep(0);
  }
  const Screen = screens[d.view];
  const newCount = d.inquiries.filter((q) => q.stage === "New").length;

  const link = (n: (typeof nav)[number], compact = false) => (
    <a
      key={n.v}
      href={`#${n.v}`}
      aria-current={d.view === n.v ? "page" : undefined}
      className={cx(
        "flex shrink-0 items-center gap-3 rounded-lg font-medium",
        compact ? "h-10 px-3 text-sm" : "h-11 px-3",
        d.view === n.v ? "bg-accent-soft text-accent" : "text-ink hover:bg-panel",
      )}
    >
      <n.icon size={compact ? 16 : 18} />
      {n.label}
      {n.v === "inquiries" && newCount > 0 && (
        <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[12px] font-bold text-accent-ink">{newCount}</span>
      )}
    </a>
  );

  return (
    <div className="min-h-dvh bg-panel">
      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="flex h-14 items-center gap-3 px-4">
          <a href="#top" aria-label="TrekOps home">
            <Logo />
          </a>
          <span className="hidden font-semibold text-muted md:block">{agency.name}</span>
          <span className="hidden sm:block">
            <Badge tone="accent">Demo · sample data</Badge>
          </span>
          <div className="ml-auto flex items-center gap-2">
            <Button size="sm" variant="accent" onClick={() => setStep(0)}>
              <Play size={15} /> Guided tour
            </Button>
            <a href="#top" className="hidden h-9 items-center gap-1 rounded-lg px-3 text-sm font-semibold hover:bg-panel md:inline-flex">
              <ArrowLeft size={15} /> Back to site
            </a>
          </div>
        </div>
        <nav aria-label="Demo screens" className="scroll-x flex gap-1 px-2 pb-2 lg:hidden">
          {nav.map((n) => link(n, true))}
        </nav>
      </header>

      <div className="flex">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 flex-col border-r border-line bg-bg p-3 lg:flex">
          <nav aria-label="Demo screens" className="space-y-1">
            {nav.map((n) => link(n))}
          </nav>
          <div className="mt-auto flex items-center gap-3 rounded-lg p-2">
            <Avatar name={agency.user} />
            <div className="min-w-0">
              <div className="truncate font-semibold">{agency.user}</div>
              <div className="text-sm text-muted">{agency.role}</div>
            </div>
          </div>
        </aside>
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1200px]">
            <Screen />
          </div>
        </main>
      </div>

      <div className="pointer-events-none fixed inset-x-3 top-[116px] z-[70] flex flex-col items-center gap-2 lg:top-[72px]">
        {d.toasts.map((t) => (
          <div key={t.id} role="status" className="rise pointer-events-auto max-w-sm rounded-xl bg-ink px-4 py-3 text-[15px] text-bg shadow-xl">
            {t.text}
          </div>
        ))}
      </div>

      <Tour step={step} setStep={setStep} />
    </div>
  );
}
