"use client";

import { useState } from "react";
import { Compass, Globe, Mail, MessageCircle, Search, Sparkles, Users, X, type LucideIcon } from "lucide-react";
import * as D from "@/lib/data";
import { usd } from "@/lib/format";
import { Avatar, Badge, Button, cx, type Tone } from "@/components/ui";
import { useDemo } from "../store";

export const sourceIcon: Record<D.Source, LucideIcon> = {
  Website: Globe,
  Gmail: Mail,
  WhatsApp: MessageCircle,
  TourRadar: Compass,
  Referral: Users,
};

const stageTone: Record<D.Stage, Tone> = { New: "accent", Quoted: "info", Negotiating: "warn", Won: "ok", Lost: "neutral" };

export default function Inquiries() {
  const d = useDemo();
  const [source, setSource] = useState<D.Source | "All">("All");
  const [q, setQ] = useState("");
  const list = d.inquiries.filter(
    (i) => (source === "All" || i.source === source) && (i.name + i.trip + i.country).toLowerCase().includes(q.toLowerCase()),
  );
  const open = d.inquiries.find((i) => i.id === d.openInquiry) ?? null;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[34px] font-bold">Inquiries</h1>
          <p className="text-muted">Every message from your website, inboxes and booking sites, sorted by stage.</p>
        </div>
        <label className="flex h-11 w-full items-center gap-2 rounded-lg border border-line bg-bg px-3 sm:w-72">
          <Search size={18} className="text-muted" />
          <input
            id="inquiry-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, trek or country"
            className="w-full bg-transparent text-base outline-none placeholder:text-muted"
          />
        </label>
      </header>

      <div className="scroll-x -mx-1 flex gap-2 px-1 pb-1">
        {(["All", ...D.SOURCES] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSource(s)}
            className={cx(
              "h-9 shrink-0 rounded-full border px-3 text-sm font-medium",
              source === s ? "border-ink bg-ink text-bg" : "border-line bg-bg text-ink hover:bg-panel",
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <div data-tour="board" className="scroll-x snap-x snap-mandatory pb-3">
        <div className="grid auto-cols-[minmax(250px,1fr)] grid-flow-col gap-3">
          {D.STAGES.map((stage) => {
            const items = list.filter((i) => i.stage === stage);
            return (
              <section key={stage} className="snap-start rounded-xl bg-bg/60 p-2 ring-1 ring-line">
                <div className="flex items-center justify-between px-2 py-1.5">
                  <span className="font-semibold">
                    {stage} <span className="text-muted">{items.length}</span>
                  </span>
                  <span className="text-sm text-muted">{usd(items.reduce((s, i) => s + i.value, 0))}</span>
                </div>
                <div className="space-y-2">
                  {items.map((i) => {
                    const Icon = sourceIcon[i.source];
                    return (
                      <button
                        key={i.id}
                        data-tour={i.id === "emma" ? "card-emma" : undefined}
                        onClick={() => d.setOpenInquiry(i.id)}
                        className={cx(
                          "w-full rounded-lg border bg-bg p-3 text-left transition hover:border-ink/40",
                          i.urgent ? "border-accent" : "border-line",
                          d.openInquiry === i.id && "ring-2 ring-accent",
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <Avatar name={i.name} size={28} />
                          <span className="truncate font-semibold">{i.name}</span>
                          <span className="ml-auto shrink-0 text-[13px] text-muted">{i.age}</span>
                        </div>
                        <div className="mt-2 text-[15px] font-medium">{i.trip}</div>
                        <div className="text-sm text-muted">
                          {i.pax} {i.pax === 1 ? "person" : "people"} · {i.when}
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <Badge>
                            <Icon size={13} /> {i.source}
                          </Badge>
                          {i.urgent ? <Badge tone="accent">{i.note}</Badge> : <span className="text-[13px] text-muted">{i.note}</span>}
                        </div>
                      </button>
                    );
                  })}
                  {!items.length && <p className="px-2 py-6 text-center text-sm text-muted">Nothing here</p>}
                </div>
              </section>
            );
          })}
        </div>
      </div>
      <p className="text-[13px] text-muted">Sample inquiries</p>

      {open && <Drawer inquiry={open} onClose={() => d.setOpenInquiry(null)} tone={stageTone[open.stage]} />}
    </div>
  );
}

function Drawer({ inquiry: i, onClose, tone }: { inquiry: D.Inquiry; onClose: () => void; tone: Tone }) {
  const d = useDemo();
  const Icon = sourceIcon[i.source];
  const canQuote = i.id === "emma";
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate/50" onMouseDown={onClose}>
      <aside
        data-tour="drawer"
        role="dialog"
        aria-label={`Inquiry from ${i.name}`}
        onMouseDown={(e) => e.stopPropagation()}
        className="rise flex h-full w-full flex-col border-l border-line bg-bg shadow-2xl sm:max-w-[460px]"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Avatar name={i.name} size={40} />
          <div className="min-w-0 flex-1">
            <div className="truncate text-lg font-bold">{i.name}</div>
            <div className="text-sm text-muted">{i.country}</div>
          </div>
          <button aria-label="Close" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-panel">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          <dl className="grid grid-cols-2 gap-3 text-sm">
            {[
              ["Trek", i.trip],
              ["Dates", i.when],
              ["Group", `${i.pax} ${i.pax === 1 ? "person" : "people"}`],
              ["Length", `${i.days} days`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-panel p-3">
                <dt className="text-muted">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={tone}>{i.stage}</Badge>
            <Badge>
              <Icon size={13} /> via {i.source}
            </Badge>
            <span className="text-sm text-muted">{i.age === "now" ? "just now" : `${i.age} ago`}</span>
          </div>
          <div className="space-y-2">
            <h3 className="text-base font-bold">Messages</h3>
            {i.message.map((m, n) => (
              <p key={n} className="rounded-xl rounded-tl-sm bg-panel px-4 py-3 text-[15px]">
                {m}
              </p>
            ))}
          </div>
        </div>
        <div className="space-y-2 border-t border-line px-5 py-4">
          {canQuote ? (
            <Button
              variant="accent"
              className="w-full"
              onClick={() => {
                onClose();
                d.go("quote");
              }}
            >
              <Sparkles size={17} /> {i.stage === "New" ? "Draft quote with AI" : "Open quote"}
            </Button>
          ) : (
            <p className="text-sm text-muted">In this demo, Emma Clarke&apos;s inquiry has a full quote to try.</p>
          )}
          <Button variant="outline" className="w-full" onClick={() => d.toast(`Reply saved to ${i.name}'s inquiry and sent via ${i.source === "WhatsApp" ? "WhatsApp" : "email"}`)}>
            Reply via {i.source === "WhatsApp" ? "WhatsApp" : "email"}
          </Button>
        </div>
      </aside>
    </div>
  );
}
