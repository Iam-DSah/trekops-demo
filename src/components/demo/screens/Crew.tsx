"use client";

import { useState } from "react";
import * as D from "@/lib/data";
import { rs } from "@/lib/format";
import { Avatar, Badge, Button, Card, Modal, SampleNote, cx, type Tone } from "@/components/ui";
import { useDemo } from "../store";

const tone: Record<D.CrewStatus, Tone> = { "Due to settle": "warn", "On trail": "info", Paid: "ok", Assigned: "neutral" };
const methods = ["eSewa", "Bank transfer", "Khalti", "Cash"];

export default function Crew() {
  const d = useDemo();
  const due = d.crew.filter((c) => c.status === "Due to settle");
  const advances = d.crew.filter((c) => c.status === "On trail").reduce((s, c) => s + c.advance, 0);

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[34px] font-bold">Crew pay</h1>
        <p className="text-muted">Guides and porters: trek days, daily rates and advances, settled in rupees.</p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="p-4">
          <div className="text-sm text-muted">Due to settle now</div>
          <div className="font-display text-[28px] font-bold">{rs(due.reduce((s, c) => s + D.payable(c), 0))}</div>
          <div className="text-[13px] text-muted">{due.length ? due.map((c) => c.name).join(", ") : "Everyone is paid"}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted">Advances out with crew on the trail</div>
          <div className="font-display text-[28px] font-bold">{rs(advances)}</div>
          <div className="text-[13px] text-muted">Deducted automatically when each trip is settled</div>
        </Card>
      </div>

      <Card className="divide-y divide-line">
        {d.crew.map((c) => (
          <div
            key={c.id}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 px-4 py-3 xl:grid-cols-[minmax(0,1fr)_150px_140px_110px_116px_80px]"
          >
            <div className="col-span-2 flex items-center gap-3 xl:col-span-1">
              <Avatar name={c.name} />
              <div className="min-w-0">
                <div className="font-semibold">
                  {c.name} <span className="font-normal text-muted">· {c.role}</span>
                </div>
                <div className="truncate text-sm text-muted">{c.trip}</div>
              </div>
            </div>
            <span className="text-sm text-muted">
              {c.days} days × {rs(c.rate)}
            </span>
            <span className="whitespace-nowrap text-right font-display text-xl font-bold xl:order-1">{rs(D.payable(c))}</span>
            <span className="text-sm text-muted">Advance {c.advance ? rs(c.advance) : "none"}</span>
            <span className="justify-self-end xl:order-2 xl:justify-self-start">
              <Badge tone={tone[c.status]}>{c.status}</Badge>
            </span>
            {c.status === "Due to settle" ? (
              <div className="col-span-2 xl:order-3 xl:col-span-1 xl:justify-self-end">
                <Button size="sm" variant="accent" onClick={() => d.setSettleId(c.id)}>
                  Settle
                </Button>
              </div>
            ) : (
              <span className="hidden xl:order-3 xl:block" />
            )}
          </div>
        ))}
      </Card>
      <SampleNote>Sample crew and rates</SampleNote>

      <SettleModal />
    </div>
  );
}

function SettleModal() {
  const d = useDemo();
  const c = d.crew.find((x) => x.id === d.settleId) ?? null;
  const [method, setMethod] = useState("eSewa");
  if (!c) return null;
  const paid = c.status === "Paid";
  return (
    <Modal
      open
      onClose={() => d.setSettleId(null)}
      title={`Settle ${c.name}`}
      tour="settle"
      footer={
        <>
          <Button variant="outline" onClick={() => d.setSettleId(null)}>
            {paid ? "Close" : "Cancel"}
          </Button>
          {!paid && (
            <Button variant="accent" onClick={() => d.settle(c.id, method)}>
              Mark {rs(D.payable(c))} as paid
            </Button>
          )}
        </>
      }
    >
      <p className="text-sm text-muted">
        {c.role} · {c.trip}
      </p>
      <dl className="mt-4 space-y-2 text-[15px]">
        <div className="flex justify-between">
          <dt>
            {c.days} trek days × {rs(c.rate)}
          </dt>
          <dd className="font-semibold">{rs(c.days * c.rate)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Advance paid before the trek</dt>
          <dd className="font-semibold text-bad">−{rs(c.advance)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-2 text-lg">
          <dt className="font-semibold">To pay now</dt>
          <dd className="font-display text-[26px] font-bold">{rs(D.payable(c))}</dd>
        </div>
      </dl>
      {paid ? (
        <p className="mt-4 rounded-lg bg-ok/10 p-3 text-sm text-ok">Already paid. The payslip is saved in {c.name}&apos;s record.</p>
      ) : (
        <>
          <h4 className="mt-5 font-semibold">Pay by</h4>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {methods.map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                aria-pressed={method === m}
                className={cx("h-11 rounded-lg border text-sm font-semibold", method === m ? "border-accent bg-accent-soft text-accent" : "border-line")}
              >
                {m}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-muted">A payslip with days, rate and advance is saved to {c.name}&apos;s record.</p>
        </>
      )}
    </Modal>
  );
}
