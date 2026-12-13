"use client";

import { TriangleAlert } from "lucide-react";
import * as D from "@/lib/data";
import { lakh, pct, rs } from "@/lib/format";
import { Card, SampleNote, Stat, cx } from "@/components/ui";
import { useDemo } from "../store";

const TARGET = 20;
const SCALE = 30; // bar width = margin / 30%

export default function Costing() {
  const d = useDemo();
  const rev = D.trips.reduce((s, t) => s + t.revenue, 0);
  const act = D.trips.reduce((s, t) => s + t.actual, 0);
  const overTrips = D.trips.filter((t) => t.actual > t.budget * 1.05);
  const overBy = overTrips.reduce((s, t) => s + (t.actual - t.budget), 0);
  const t = D.trips.find((x) => x.id === d.selectedTrip) ?? D.trips[0];

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[34px] font-bold">Trip costing</h1>
        <p className="text-muted">Autumn 2026 · {D.trips.length} completed trips · budget against actual</p>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Revenue" value={lakh(rev)} />
        <Stat label="Actual cost" value={lakh(act)} />
        <Stat label="Margin" value={pct(((rev - act) / rev) * 100)} sub={`Target ${TARGET}%`} tone="bad" />
        <Stat label="Over budget" value={`${overTrips.length} trips`} sub={`${lakh(overBy)} more than planned`} tone="bad" />
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Card data-tour="margins" className="p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">Margin by trip</h2>
            <span className="text-sm text-muted">Line marks the {TARGET}% target</span>
          </div>
          <div className="mt-4 space-y-1">
            {D.trips.map((x) => {
              const m = D.margin(x);
              const bad = m < TARGET - 5;
              return (
                <button
                  key={x.id}
                  onClick={() => d.setSelectedTrip(x.id)}
                  className={cx("block w-full rounded-lg px-2 py-2 text-left hover:bg-panel", x.id === t.id && "bg-panel ring-1 ring-line")}
                >
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="font-semibold">
                      {x.trip} <span className="font-normal text-muted">× {x.pax}</span>
                    </span>
                    <span className={cx("font-semibold", bad ? "text-bad" : "text-ink")}>{pct(m)}</span>
                  </div>
                  <div className="relative mt-1.5 h-3 rounded-full bg-panel">
                    <div
                      className={cx("h-3 rounded-full", bad ? "bg-bad" : "bg-ink/75")}
                      style={{ width: `${Math.min(100, (m / SCALE) * 100)}%` }}
                    />
                    <span className="absolute -top-1 bottom-[-4px] w-0.5 bg-accent" style={{ left: `${(TARGET / SCALE) * 100}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
          <SampleNote className="mt-3" />
        </Card>

        <Card className="p-5">
          <div className="text-sm text-muted">
            {t.id} · {t.dates}
          </div>
          <h2 className="text-[28px] font-bold">
            {t.trip} × {t.pax}
          </h2>
          <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
            {[
              ["Revenue", rs(t.revenue)],
              ["Budget", rs(t.budget)],
              ["Actual", rs(t.actual)],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-panel p-3">
                <div className="text-muted">{k}</div>
                <div className="font-semibold">{v}</div>
              </div>
            ))}
          </div>
          {t.flag && (
            <p className="mt-3 flex gap-2 rounded-lg bg-bad/10 p-3 text-sm text-bad">
              <TriangleAlert size={18} className="shrink-0" /> {t.flag}
            </p>
          )}
          {t.rows ? (
            <div className="scroll-x mt-4">
              <table className="w-full min-w-[460px] text-sm [&_td+td]:whitespace-nowrap [&_th]:whitespace-nowrap [&_td+td]:pl-4 [&_th+th]:pl-4">
                <thead>
                  <tr className="border-b border-line text-left text-muted">
                    <th className="py-2 font-medium">Cost</th>
                    <th className="py-2 text-right font-medium">Budget</th>
                    <th className="py-2 text-right font-medium">Actual</th>
                    <th className="py-2 text-right font-medium">Difference</th>
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((r) => {
                    const diff = r.actual - r.budget;
                    return (
                      <tr key={r.label} className="border-b border-line/70">
                        <td className="py-2 pr-2">{r.label}</td>
                        <td className="py-2 text-right">{rs(r.budget)}</td>
                        <td className="py-2 text-right">{rs(r.actual)}</td>
                        <td className={cx("py-2 text-right font-semibold", diff > 0 ? "text-bad" : "text-muted")}>
                          {diff > 0 ? `+${rs(diff)}` : "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-4 text-[15px] text-muted">
              Finished {t.actual <= t.budget ? `${rs(t.budget - t.actual)} under` : `${rs(t.actual - t.budget)} over`} budget, at a {pct(D.margin(t))} margin.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
