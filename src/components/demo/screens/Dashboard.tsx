"use client";

import { ArrowRight, Hotel, Inbox, Users, Wallet, type LucideIcon } from "lucide-react";
import * as D from "@/lib/data";
import { lakh, pct, usd } from "@/lib/format";
import { Badge, Button, Card, SampleNote, Stat } from "@/components/ui";
import { useDemo } from "../store";

interface Item {
  icon: LucideIcon;
  text: string;
  sub: string;
  action: string;
  onClick: () => void;
}

export default function Dashboard() {
  const d = useDemo();
  const fresh = d.inquiries.filter((q) => q.stage === "New");
  const out = d.inquiries.filter((q) => q.stage === "Quoted" || q.stage === "Negotiating");
  const due = d.moneyIn.filter((p) => p.status === "Pending" || p.status === "Overdue");
  const dueUsd = due.filter((p) => p.cur === "USD").reduce((s, p) => s + p.amount, 0);
  const overdue = due.filter((p) => p.status === "Overdue").length;
  const onTrail = d.bookings.filter((b) => b.stage === "On trail");
  const rev = D.trips.reduce((s, t) => s + t.revenue, 0);
  const act = D.trips.reduce((s, t) => s + t.actual, 0);
  const over = D.trips.filter((t) => t.actual > t.budget * 1.05).length;
  const emma = d.inquiries.find((q) => q.id === "emma");
  const crewDue = d.crew.filter((c) => c.status === "Due to settle");

  const attention: Item[] = [];
  if (emma?.stage === "New")
    attention.push({
      icon: Inbox,
      text: "Reply to Emma Clarke",
      sub: "Everest Base Camp for 2 · waiting 9 h",
      action: "Open",
      onClick: () => {
        d.setOpenInquiry("emma");
        d.go("inquiries");
      },
    });
  attention.push({ icon: Wallet, text: "Brooks family balance is overdue", sub: "$1,180 for Poon Hill · due 11 Dec", action: "Remind", onClick: () => d.remind("p1") });
  if (crewDue.length)
    attention.push({
      icon: Users,
      text: "Settle pay for the Poon Hill crew",
      sub: crewDue.map((c) => c.name).join(" and "),
      action: "Settle",
      onClick: () => d.go("crew"),
    });
  attention.push({ icon: Hotel, text: "Hotel unpaid for the Garcia family", sub: "Rs 28,000 · group arrives 26 Dec", action: "Pay", onClick: () => d.go("payments") });

  const pipeline = (["New", "Quoted", "Negotiating", "Won"] as const).map((s) => {
    const list = d.inquiries.filter((q) => q.stage === s);
    return { stage: s, count: list.length, value: list.reduce((n, q) => n + q.value, 0) };
  });
  const maxValue = Math.max(...pipeline.map((p) => p.value), 1);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-muted">{D.TODAY}</p>
          <h1 className="text-[34px] font-bold">Good morning, Sita</h1>
        </div>
        <Button variant="outline" onClick={() => d.go("inquiries")}>
          Inquiries <ArrowRight size={16} />
        </Button>
      </header>

      <div data-tour="kpis" className="grid grid-cols-2 gap-3 lg:grid-cols-5 [&>*:last-child]:col-span-2 lg:[&>*:last-child]:col-span-1">
        <Stat label="New inquiries" value={fresh.length} sub={fresh.length ? "Oldest waiting 9 h" : "All answered"} tone={fresh.length ? "warn" : "ok"} />
        <Stat label="Quotes out" value={out.length} sub={`${usd(out.reduce((s, q) => s + q.value, 0))} in play`} />
        <Stat label="Due this week" value={usd(dueUsd)} sub={overdue ? `${overdue} overdue` : "Nothing overdue"} tone={overdue ? "bad" : "ok"} />
        <Stat label="On the trail" value={onTrail.length} sub={`${onTrail.reduce((s, b) => s + b.pax, 0)} trekkers out now`} />
        <Stat label="Autumn margin" value={pct(((rev - act) / rev) * 100)} sub={`${over} trips over budget`} tone="bad" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <Card className="p-5">
          <h2 className="text-xl font-bold">Needs attention</h2>
          <ul className="mt-3 divide-y divide-line">
            {attention.map((a) => (
              <li key={a.text} className="flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                  <a.icon size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{a.text}</div>
                  <div className="truncate text-sm text-muted">{a.sub}</div>
                </div>
                <Button size="sm" variant="outline" onClick={a.onClick}>
                  {a.action}
                </Button>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <h2 className="text-xl font-bold">Departures, next 14 days</h2>
          <ul className="mt-3 divide-y divide-line">
            {D.departures.map((x) => (
              <li key={x.date + x.trip} className="flex items-center gap-3 py-3">
                <div className="w-12 shrink-0 text-center">
                  <div className="font-display text-[22px] font-bold leading-none">{x.date.split(" ")[0]}</div>
                  <div className="text-[13px] text-muted">{x.date.split(" ")[1]}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">
                    {x.trip} <span className="font-normal text-muted">× {x.pax}</span>
                  </div>
                  <div className="truncate text-sm text-muted">Guide: {x.guide}</div>
                </div>
                <Badge tone={x.status === "Ready" ? "ok" : "warn"}>{x.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold">Sales pipeline</h2>
          <span className="text-sm text-muted">Autumn revenue so far: {lakh(rev)}</span>
        </div>
        <div className="mt-4 space-y-3">
          {pipeline.map((p) => (
            <div key={p.stage} className="grid grid-cols-[96px_minmax(0,1fr)_88px] items-center gap-3 text-sm">
              <span className="font-medium">
                {p.stage} <span className="text-muted">({p.count})</span>
              </span>
              <div className="h-3 rounded-full bg-panel">
                <div
                  className={p.stage === "Won" ? "h-3 rounded-full bg-ok" : "h-3 rounded-full bg-ink/70"}
                  style={{ width: `${Math.max(4, (p.value / maxValue) * 100)}%` }}
                />
              </div>
              <span className="text-right font-semibold">{usd(p.value)}</span>
            </div>
          ))}
        </div>
        <SampleNote className="mt-4" />
      </Card>
    </div>
  );
}
