// Small, static previews of each demo screen, used on the story page.
import { Check, Globe, Mail, MessageCircle } from "lucide-react";
import * as D from "@/lib/data";
import { pct, rs, usd } from "@/lib/format";
import { Avatar, cx } from "@/components/ui";

const frame = "rounded-xl border border-line bg-bg p-3 text-[13px] leading-5 shadow-sm";

export function InquiryMock() {
  const rows = [
    { name: "Emma Clarke", trip: "Everest Base Camp × 2", icon: Globe, src: "Website", age: "9 h", hot: true },
    { name: "Lukas Weber", trip: "Annapurna Circuit × 4", icon: Mail, src: "Gmail", age: "3 h", hot: false },
    { name: "Priya Mehta", trip: "Chitwan and Pokhara × 2", icon: MessageCircle, src: "WhatsApp", age: "40 min", hot: false },
  ];
  return (
    <div className={cx(frame, "space-y-2")}>
      {rows.map((r) => (
        <div key={r.name} className={cx("flex items-center gap-2 rounded-lg border p-2", r.hot ? "border-accent" : "border-line")}>
          <Avatar name={r.name} size={26} />
          <div className="min-w-0 flex-1">
            <div className="truncate font-semibold">{r.name}</div>
            <div className="truncate text-muted">{r.trip}</div>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-muted">
            <r.icon size={13} /> {r.age}
          </span>
        </div>
      ))}
    </div>
  );
}

export function QuoteMock() {
  const q = D.priceQuote(D.ebcCosts, 2, 20);
  return (
    <div className={cx(frame, "grid grid-cols-[minmax(0,1fr)_auto] gap-3")}>
      <ol className="space-y-1">
        {D.ebcItinerary.slice(1, 5).map((d) => (
          <li key={d.day} className="truncate">
            <span className="font-semibold text-accent">Day {d.day}</span> {d.title}
          </li>
        ))}
        <li className="text-muted">+ 10 more days</li>
      </ol>
      <div className="rounded-lg bg-slate px-3 py-2 text-slate-ink">
        <div className="opacity-80">Per person</div>
        <div className="font-display text-[22px] font-bold leading-6">{usd(q.perPerson)}</div>
        <div className="opacity-80">20% margin</div>
      </div>
    </div>
  );
}

export function BookingMock() {
  const items = [
    ["Deposit received", true],
    ["Passports and insurance", true],
    ["Permits", false],
    ["Lukla flights", false],
    ["Guide and porter", true],
  ] as const;
  return (
    <ul className={cx(frame, "space-y-1.5")}>
      {items.map(([label, done]) => (
        <li key={label} className="flex items-center gap-2">
          <span className={cx("grid h-5 w-5 place-items-center rounded border", done ? "border-ok bg-ok text-white" : "border-line")}>
            {done && <Check size={13} />}
          </span>
          <span className={done ? "text-muted line-through" : "font-semibold"}>{label}</span>
        </li>
      ))}
    </ul>
  );
}

export function CostingMock() {
  const rows = D.trips.filter((t) => ["EB-1131", "AC-1128", "MC-1124", "PH-1104"].includes(t.id));
  return (
    <div className={cx(frame, "space-y-2")}>
      {rows.map((t) => {
        const m = D.margin(t);
        const bad = m < 15;
        return (
          <div key={t.id}>
            <div className="flex justify-between">
              <span className="font-semibold">{t.trip}</span>
              <span className={bad ? "font-semibold text-bad" : "text-muted"}>{pct(m)}</span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-panel">
              <div className={cx("h-2 rounded-full", bad ? "bg-bad" : "bg-ink/70")} style={{ width: `${(m / 30) * 100}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function InvoiceMock() {
  const inv = D.invoices[0];
  return (
    <div className={frame}>
      <div className="flex justify-between font-semibold">
        <span>{inv.no}</span>
        <span>{inv.client}</span>
      </div>
      <div className="mt-2 flex justify-between border-t border-line pt-2">
        <span className="truncate">{inv.trip}</span>
        <span>{usd(inv.total)}</span>
      </div>
      <div className="flex justify-between text-muted">
        <span>Deposit, card</span>
        <span>−{usd(inv.paid)}</span>
      </div>
      <div className="mt-1 flex justify-between border-t border-line pt-2 font-semibold">
        <span>Balance due</span>
        <span>{usd(inv.total - inv.paid)}</span>
      </div>
    </div>
  );
}

export function CrewMock() {
  const c = D.crew[0];
  return (
    <div className={frame}>
      <div className="flex items-center gap-2">
        <Avatar name={c.name} size={26} />
        <div>
          <div className="font-semibold">{c.name}</div>
          <div className="text-muted">Guide · {c.trip}</div>
        </div>
      </div>
      <div className="mt-2 flex justify-between border-t border-line pt-2">
        <span>
          {c.days} days × {rs(c.rate)}
        </span>
        <span>{rs(c.days * c.rate)}</span>
      </div>
      <div className="flex justify-between text-muted">
        <span>Advance</span>
        <span>−{rs(c.advance)}</span>
      </div>
      <div className="mt-1 flex justify-between border-t border-line pt-2 font-semibold">
        <span>Pay by eSewa</span>
        <span>{rs(D.payable(c))}</span>
      </div>
    </div>
  );
}
