"use client";

import { useState } from "react";
import { ArrowRight, Banknote, Check, CreditCard, Pencil, QrCode, Send, Sparkles } from "lucide-react";
import * as D from "@/lib/data";
import { rs, usd } from "@/lib/format";
import { Badge, Button, Card, Modal, cx } from "@/components/ui";
import { useDemo } from "../store";

const groups: D.CostLine["group"][] = ["Permits", "Flights", "Crew", "Stay", "Other"];
const plural = (n: number, unit: string) => (n === 1 ? unit : unit === "person" ? "people" : `${unit}s`);

export default function Quote() {
  const d = useDemo();
  const [editing, setEditing] = useState(false);
  const emma = d.inquiries.find((q) => q.id === "emma");
  const paid = emma?.stage === "Won";
  const q = d.quote;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <button onClick={() => d.go("inquiries")} className="text-sm text-muted hover:text-ink">
            Inquiries / Emma Clarke
          </button>
          <h1 className="text-[34px] font-bold">Quote for Emma Clarke</h1>
          <p className="text-muted">Everest Base Camp · 2 people · 12–25 Mar 2027 · private bathrooms requested</p>
        </div>
        <Badge tone={paid ? "ok" : d.quoteSent ? "info" : "neutral"} className="text-sm">
          {paid ? "Deposit paid" : d.quoteSent ? "Sent, waiting for deposit" : "Draft"}
        </Badge>
      </header>

      {d.quoteSent && (
        <Card className="flex flex-wrap items-center gap-3 border-ok/40 bg-ok/8 p-4">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ok text-white">
            <Check size={18} />
          </span>
          <p className="min-w-0 flex-1 text-[15px]">
            {paid
              ? "Emma paid the deposit. Her booking and trip checklist are ready."
              : "Quote sent. When Emma pays the deposit, TrekOps creates the booking and starts the trip checklist."}
          </p>
          {paid ? (
            <Button size="sm" onClick={() => d.go("bookings")}>
              Open booking EB-1212 <ArrowRight size={15} />
            </Button>
          ) : (
            <Button size="sm" variant="outline" onClick={d.payDeposit}>
              Simulate Emma paying the deposit
            </Button>
          )}
        </Card>
      )}

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <Card data-tour="itinerary" className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">Itinerary · 14 days</h2>
            <div className="flex gap-2">
              {d.drafted && (
                <Button size="sm" variant="outline" onClick={() => setEditing((e) => !e)}>
                  <Pencil size={15} /> {editing ? "Done" : "Edit"}
                </Button>
              )}
              {d.drafting && (
                <Badge tone="accent" className="h-9 px-3 text-sm">
                  <Sparkles size={15} /> Drafting…
                </Badge>
              )}
            </div>
          </div>

          {d.shown === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-line p-6 text-center">
              <Sparkles className="mx-auto text-accent" />
              <p className="mt-2 font-semibold">Start from your Everest Base Camp template</p>
              <p className="mx-auto max-w-sm text-sm text-muted">
                TrekOps reads Emma&apos;s messages and adjusts your usual 14-day plan. You check every line before it goes out.
              </p>
              <Button variant="accent" className="mt-4" onClick={d.draft}>
                <Sparkles size={17} /> Draft with AI
              </Button>
            </div>
          ) : (
            <>
              <ol className="mt-4 space-y-1">
                {d.itinerary.slice(0, d.shown).map((day, n) => (
                  <li key={day.day} className="rise grid grid-cols-[52px_minmax(0,1fr)] gap-3 rounded-lg px-2 py-2 hover:bg-panel">
                    <span className="pt-0.5 text-sm font-semibold text-accent">Day {day.day}</span>
                    {editing ? (
                      <div className="space-y-1">
                        <input
                          id={`day-${day.day}-title`}
                          value={day.title}
                          onChange={(e) => d.setItinerary((it) => it.map((x, i) => (i === n ? { ...x, title: e.target.value } : x)))}
                          className="w-full rounded-md border border-line bg-bg px-2 py-1 text-base font-semibold"
                        />
                        <input
                          id={`day-${day.day}-detail`}
                          value={day.detail}
                          onChange={(e) => d.setItinerary((it) => it.map((x, i) => (i === n ? { ...x, detail: e.target.value } : x)))}
                          className="w-full rounded-md border border-line bg-bg px-2 py-1 text-base text-muted"
                        />
                      </div>
                    ) : (
                      <div>
                        <div className="font-semibold">{day.title}</div>
                        {day.detail && <div className="text-sm text-muted">{day.detail}</div>}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
              {d.drafted && (
                <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-sm">
                  <Sparkles size={14} className="mr-1 inline text-accent" />
                  Drafted from your &ldquo;EBC 14 days&rdquo; template. Kept both rest days for first-timers at altitude and booked rooms with private
                  bathrooms where teahouses have them.
                </p>
              )}
            </>
          )}
        </Card>

        <Card data-tour="costs" className="p-5 lg:sticky lg:top-20">
          <h2 className="text-xl font-bold">Costs and price</h2>
          <div className="mt-3 space-y-3">
            {groups.map((g) => (
              <div key={g}>
                <div className="text-[13px] font-semibold text-muted">{g}</div>
                {D.ebcCosts
                  .filter((l) => l.group === g)
                  .map((l) => (
                    <div key={l.id} className="flex items-baseline justify-between gap-3 border-b border-line/70 py-1.5 text-sm">
                      <div className="min-w-0">
                        <div>{l.label}</div>
                        <div className="text-[13px] text-muted">
                          {l.qty} {plural(l.qty, l.unit)} × {l.cur === "USD" ? usd(l.rate) : rs(l.rate)}
                        </div>
                      </div>
                      <span className="shrink-0 font-medium">{rs(D.lineNpr(l))}</span>
                    </div>
                  ))}
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between font-semibold">
            <span>Total cost</span>
            <span>{rs(q.cost)}</span>
          </div>

          <label htmlFor="margin" className="mt-5 flex items-center justify-between text-sm font-semibold">
            <span>Margin</span>
            <span className="text-accent">{d.margin}%</span>
          </label>
          <input
            id="margin"
            type="range"
            min={10}
            max={35}
            value={d.margin}
            onChange={(e) => d.setMargin(Number(e.target.value))}
            className="mt-2 h-11 w-full accent-[var(--accent)]"
          />

          <div className="mt-2 rounded-xl bg-slate p-4 text-slate-ink">
            <div className="text-sm opacity-80">Price per person</div>
            <div className="font-display text-[40px] font-bold leading-none">{usd(q.perPerson)}</div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              <span className="opacity-80">Group total</span>
              <span className="text-right font-semibold">
                {usd(q.total)} · {rs(q.total * D.FX)}
              </span>
              <span className="opacity-80">Profit</span>
              <span className="text-right font-semibold">{rs(q.profit)}</span>
              <span className="opacity-80">Deposit (20%)</span>
              <span className="text-right font-semibold">{usd(q.deposit)}</span>
            </div>
          </div>
          <p className="mt-2 text-[13px] text-muted">Sample rates, including $1 = Rs {D.FX}. Each agency sets its own.</p>

          <Button data-tour="send" variant="accent" className="mt-4 w-full" disabled={!d.drafted} onClick={() => d.setSendOpen(true)}>
            <Send size={17} /> {d.quoteSent ? "Resend quote" : "Send quote"}
          </Button>
          {!d.drafted && <p className="mt-2 text-center text-[13px] text-muted">Draft the itinerary first.</p>}
        </Card>
      </div>

      <SendModal />
    </div>
  );
}

function SendModal() {
  const d = useDemo();
  const [channel, setChannel] = useState<"Email" | "WhatsApp">("Email");
  const q = d.quote;
  const options = [
    { icon: CreditCard, title: "Card, Apple Pay or Google Pay", sub: "Payment link through Khalti and Stripe, for clients abroad", chosen: true },
    { icon: QrCode, title: "eSewa, Khalti or Fonepay QR", sub: "For clients paying from Nepal", chosen: false },
    { icon: Banknote, title: "Bank transfer", sub: "SWIFT details printed on the invoice", chosen: false },
  ];
  return (
    <Modal
      open={d.sendOpen}
      onClose={() => d.setSendOpen(false)}
      title="Send quote to Emma"
      tour="send-modal"
      footer={
        <>
          <Button variant="outline" onClick={() => d.setSendOpen(false)}>
            Cancel
          </Button>
          <Button variant="accent" onClick={d.sendQuote}>
            <Send size={17} /> Send by {channel.toLowerCase()}
          </Button>
        </>
      }
    >
      <div className="flex gap-2">
        {(["Email", "WhatsApp"] as const).map((c) => (
          <button
            key={c}
            onClick={() => setChannel(c)}
            className={cx("h-10 rounded-lg border px-4 text-sm font-semibold", channel === c ? "border-ink bg-ink text-bg" : "border-line")}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-panel p-4 text-[15px]">
        <p>Hi Emma,</p>
        <p className="mt-2">
          Thank you for your message. Here is your 14-day Everest Base Camp plan for two, 12–25 March 2027, with Lukla flights, permits, an
          English-speaking guide, a porter, teahouses and three nights in Kathmandu.
        </p>
        <p className="mt-2 font-semibold">
          {usd(q.perPerson)} per person · {usd(q.total)} for two. A 20% deposit of {usd(q.deposit)} confirms your dates.
        </p>
        <p className="mt-2">Namaste, Sita · Himal Path Treks</p>
      </div>
      <h4 className="mt-5 font-semibold">Deposit link</h4>
      <div className="mt-2 space-y-2">
        {options.map((o) => (
          <div key={o.title} className={cx("flex items-center gap-3 rounded-lg border p-3", o.chosen ? "border-accent bg-accent-soft" : "border-line")}>
            <o.icon size={20} className={o.chosen ? "text-accent" : "text-muted"} />
            <div className="min-w-0 flex-1">
              <div className="font-semibold">{o.title}</div>
              <div className="text-sm text-muted">{o.sub}</div>
            </div>
            {o.chosen && <Badge tone="accent">Suggested</Badge>}
          </div>
        ))}
      </div>
    </Modal>
  );
}
