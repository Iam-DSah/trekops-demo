"use client";

import { Check, MapPin } from "lucide-react";
import * as D from "@/lib/data";
import { money } from "@/lib/format";
import { Avatar, Badge, Card, cx, type Tone } from "@/components/ui";
import { useDemo } from "../store";

const stageTone: Record<D.BStage, Tone> = {
  "Deposit paid": "accent",
  Permits: "warn",
  "Crew assigned": "info",
  Ready: "ok",
  "On trail": "info",
  Completed: "neutral",
};

export default function Bookings() {
  const d = useDemo();
  const b = d.bookings.find((x) => x.id === d.selectedBooking) ?? d.bookings[0];
  const done = b.checks.filter((c) => c.done).length;

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[34px] font-bold">Bookings</h1>
        <div className="scroll-x mt-3 flex gap-2 pb-1">
          {D.BSTAGES.map((s) => (
            <span key={s} className="flex h-9 shrink-0 items-center gap-2 rounded-full border border-line bg-bg px-3 text-sm">
              {s} <strong>{d.bookings.filter((x) => x.stage === s).length}</strong>
            </span>
          ))}
        </div>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <Card className="divide-y divide-line overflow-hidden">
          {d.bookings.map((x) => (
            <button
              key={x.id}
              onClick={() => d.setSelectedBooking(x.id)}
              className={cx("block w-full px-4 py-3 text-left hover:bg-panel", x.id === b.id && "bg-accent-soft")}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">{x.client}</span>
                <Badge tone={stageTone[x.stage]}>{x.stage}</Badge>
              </div>
              <div className="text-sm text-muted">
                {x.id} · {x.trip} × {x.pax}
              </div>
              <div className="text-sm text-muted">{x.progress ?? x.dates}</div>
            </button>
          ))}
        </Card>

        <Card className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-sm text-muted">{b.id}</div>
              <h2 className="text-[28px] font-bold">
                {b.trip} · {b.client}
              </h2>
              <p className="text-muted">
                {b.dates} · {b.pax} {b.pax === 1 ? "trekker" : "trekkers"}
              </p>
              {b.progress && (
                <p className="mt-1 flex items-center gap-1 text-sm font-medium text-info">
                  <MapPin size={15} /> {b.progress}
                </p>
              )}
            </div>
            <Badge tone={stageTone[b.stage]} className="text-sm">
              {b.stage}
            </Badge>
          </div>

          <div className="mt-4 rounded-xl bg-panel p-4">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <span>
                Paid <strong>{money(b.paid, b.cur)}</strong> of {money(b.total, b.cur)}
              </span>
              <span className={b.paid < b.total ? "font-semibold text-warn" : "font-semibold text-ok"}>
                {b.paid < b.total ? `Balance ${money(b.total - b.paid, b.cur)}` : "Paid in full"}
              </span>
            </div>
            <div className="mt-2 h-2.5 rounded-full bg-line">
              <div className="h-2.5 rounded-full bg-ok" style={{ width: `${(b.paid / b.total) * 100}%` }} />
            </div>
          </div>

          <div data-tour="checklist" className="mt-5">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xl font-bold">Trip checklist</h3>
              <span className="text-sm text-muted">
                {done} of {b.checks.length} done
              </span>
            </div>
            <ul className="mt-2 space-y-1">
              {b.checks.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => d.toggleCheck(b.id, c.id)}
                    aria-pressed={c.done}
                    className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-panel"
                  >
                    <span
                      className={cx(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-md border",
                        c.done ? "border-ok bg-ok text-white" : "border-line bg-bg",
                      )}
                    >
                      {c.done && <Check size={15} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={cx("block font-semibold", c.done && "text-muted line-through")}>{c.label}</span>
                      <span className="block text-sm text-muted">{c.detail}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[{ name: b.guide, role: "Guide" }, ...b.porters.map((p) => ({ name: p, role: "Porter" }))].map((p) => (
              <div key={p.name} className="flex items-center gap-3 rounded-lg border border-line p-3">
                <Avatar name={p.name} />
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-muted">{p.role}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
