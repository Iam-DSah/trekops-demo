"use client";

import { Copy, FileSpreadsheet } from "lucide-react";
import * as D from "@/lib/data";
import { money } from "@/lib/format";
import { Badge, Button, Card, Logo, cx, type Tone } from "@/components/ui";
import { useDemo } from "../store";

const tone: Record<D.Invoice["status"], Tone> = { Paid: "ok", "Part paid": "warn", Overdue: "bad" };

export default function Invoices() {
  const d = useDemo();
  const inv = D.invoices.find((x) => x.no === d.selectedInvoice) ?? D.invoices[0];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Invoice ${inv.no} for ${inv.client}: ${money(inv.total - inv.paid, inv.cur)} due`);
      d.toast("Invoice summary copied");
    } catch {
      d.toast("Copy isn't available here");
    }
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[34px] font-bold">Invoices</h1>
          <p className="text-muted">Made from bookings and payments you have already recorded.</p>
        </div>
        <Button variant="outline" onClick={() => d.toast("In the full app this exports the month to Excel for your accountant")}>
          <FileSpreadsheet size={17} /> Export for accountant
        </Button>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
        <Card className="divide-y divide-line overflow-hidden">
          {D.invoices.map((x) => (
            <button
              key={x.no}
              onClick={() => d.setSelectedInvoice(x.no)}
              className={cx("block w-full px-4 py-3 text-left hover:bg-panel", x.no === inv.no && "bg-accent-soft")}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">{x.client}</span>
                <Badge tone={tone[x.status]}>{x.status}</Badge>
              </div>
              <div className="text-sm text-muted">
                {x.no} · {money(x.total, x.cur)}
              </div>
            </button>
          ))}
        </Card>

        <Card data-tour="invoice" className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
            <div>
              <Logo className="text-[20px]" mark={24} />
              <div className="mt-2 text-sm text-muted">
                {D.agency.name} Pvt. Ltd. · {D.agency.place}
                <br />
                PAN 123 456 789
              </div>
            </div>
            <div className="text-right">
              <div className="font-display text-[26px] font-bold">Invoice</div>
              <div className="text-sm text-muted">
                {inv.no} · {inv.date}
                <br />
                Booking {inv.booking}
              </div>
            </div>
          </div>
          <div className="mt-4 text-sm">
            <div className="text-muted">Bill to</div>
            <div className="text-base font-semibold">{inv.client}</div>
          </div>
          <div className="scroll-x mt-4">
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-muted">
                  <th className="py-2 font-medium">Item</th>
                  <th className="py-2 text-right font-medium">Qty</th>
                  <th className="py-2 text-right font-medium">Rate</th>
                  <th className="py-2 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line/70">
                  <td className="py-2">{inv.trip}</td>
                  <td className="py-2 text-right">{inv.pax}</td>
                  <td className="py-2 text-right">{money(inv.perPerson, inv.cur)}</td>
                  <td className="py-2 text-right font-semibold">{money(inv.total, inv.cur)}</td>
                </tr>
                {inv.payments.map((p) => (
                  <tr key={p.date + p.amount} className="border-b border-line/70 text-muted">
                    <td className="py-2" colSpan={3}>
                      Paid {p.date} · {p.method}
                    </td>
                    <td className="py-2 text-right">−{money(p.amount, inv.cur)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-semibold">Balance due</span>
            <span className={cx("font-display text-[30px] font-bold", inv.total > inv.paid ? "text-ink" : "text-ok")}>
              {money(inv.total - inv.paid, inv.cur)}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="outline" onClick={copy}>
              <Copy size={16} /> Copy summary
            </Button>
          </div>
          <p className="mt-4 text-[13px] text-muted">Sample invoice; agency details and PAN are placeholders.</p>
        </Card>
      </div>
    </div>
  );
}
