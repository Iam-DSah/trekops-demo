"use client";

import { useState } from "react";
import { Banknote, CreditCard, Landmark, QrCode, Smartphone, Wallet, type LucideIcon } from "lucide-react";
import * as D from "@/lib/data";
import { money, usd } from "@/lib/format";
import { Badge, Button, Card, SampleNote, cx, type Tone } from "@/components/ui";
import { useDemo } from "../store";

const methodIcon: Record<D.Method, LucideIcon> = {
  "Card link": CreditCard,
  "Bank transfer": Landmark,
  eSewa: Smartphone,
  Khalti: Wallet,
  "Fonepay QR": QrCode,
  Cash: Banknote,
};

const statusTone: Record<D.PayStatus, Tone> = { Received: "ok", Paid: "ok", Pending: "warn", Due: "warn", Overdue: "bad" };

export default function Payments() {
  const d = useDemo();
  const [tab, setTab] = useState<"in" | "out">("in");
  const rows = tab === "in" ? d.moneyIn : D.moneyOut;
  const received = d.moneyIn.filter((p) => p.status === "Received");
  const byMethod = (Object.keys(methodIcon) as D.Method[])
    .map((m) => {
      const list = received.filter((p) => p.method === m);
      return { m, count: list.length, usd: list.reduce((s, p) => s + (p.cur === "USD" ? p.amount : p.amount / D.FX), 0) };
    })
    .filter((x) => x.count);
  const maxUsd = Math.max(...byMethod.map((x) => x.usd), 1);

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[34px] font-bold">Payments</h1>
          <p className="text-muted">Client deposits and balances in, supplier bills and crew advances out.</p>
        </div>
        <div className="flex rounded-lg border border-line bg-bg p-1">
          {(["in", "out"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cx("h-9 rounded-md px-4 text-sm font-semibold", tab === t ? "bg-ink text-bg" : "text-ink")}
            >
              Money {t}
            </button>
          ))}
        </div>
      </header>

      {tab === "in" && (
        <Card className="p-5">
          <h2 className="text-xl font-bold">Received this month, by method</h2>
          <div className="mt-3 space-y-2">
            {byMethod.map((x) => {
              const Icon = methodIcon[x.m];
              return (
                <div key={x.m} className="grid grid-cols-[150px_minmax(0,1fr)_80px] items-center gap-3 text-sm">
                  <span className="flex items-center gap-2 font-medium">
                    <Icon size={16} className="text-muted" /> {x.m}
                  </span>
                  <div className="h-3 rounded-full bg-panel">
                    <div className="h-3 rounded-full bg-ink/75" style={{ width: `${Math.max(4, (x.usd / maxUsd) * 100)}%` }} />
                  </div>
                  <span className="text-right font-semibold">{usd(x.usd)}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[13px] text-muted">Rupee payments shown in dollars at the sample rate of Rs {D.FX}.</p>
        </Card>
      )}

      <Card className="divide-y divide-line">
        {rows.map((p) => {
          const Icon = methodIcon[p.method];
          const open = p.status === "Pending" || p.status === "Overdue" || p.status === "Due";
          return (
            <div
              key={p.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 px-4 py-3 xl:grid-cols-[minmax(0,1fr)_150px_120px_92px_96px_84px]"
            >
              <div className="col-span-2 xl:col-span-1">
                <div className="font-semibold">{p.who}</div>
                <div className="text-sm text-muted">{p.what}</div>
              </div>
              <span className="flex items-center gap-2 text-sm text-muted">
                <Icon size={16} /> {p.method}
              </span>
              <span className="whitespace-nowrap text-right font-display text-xl font-bold">{money(p.amount, p.cur)}</span>
              <span className="text-sm text-muted">{p.date}</span>
              <span className="justify-self-end xl:justify-self-start">
                <Badge tone={statusTone[p.status]}>{p.status}</Badge>
              </span>
              {open ? (
                <div className="col-span-2 xl:col-span-1 xl:justify-self-end">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => (tab === "in" ? d.remind(p.id) : d.toast(`Payment to ${p.who} recorded`))}
                  >
                    {tab === "in" ? "Remind" : "Pay"}
                  </Button>
                </div>
              ) : (
                <span className="hidden xl:block" />
              )}
            </div>
          );
        })}
      </Card>
      <SampleNote>Sample payments</SampleNote>
    </div>
  );
}
