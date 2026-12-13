import {
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarCheck,
  Check,
  Coins,
  FileSpreadsheet,
  FileText,
  Inbox,
  Mail,
  MessageCircle,
  Mountain,
  Play,
  Receipt,
  Smartphone,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import * as D from "@/lib/data";
import { usd } from "@/lib/format";
import { site } from "@/lib/site";
import { Avatar, Badge, Logo } from "@/components/ui";
import HeroArt from "./HeroArt";
import { BookingMock, CostingMock, CrewMock, InquiryMock, InvoiceMock, QuoteMock } from "./FlowMocks";

const btn = "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-[16px] font-semibold transition hover:opacity-90";

export default function Story() {
  return (
    <div className="bg-bg">
      <Hero />
      <Pains />
      <Flow />
      <Nepal />
      <Pilot />
      <Footer />
    </div>
  );
}

function Hero() {
  const q = D.priceQuote(D.ebcCosts, 2, 20);
  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--sky-top) 0%, var(--sky-low) 72%, var(--sky-low) 100%)" }}
    >
      <nav className="relative z-20 mx-auto flex max-w-[1240px] items-center gap-6 px-4 py-4 sm:px-6">
        <Logo />
        <div className="ml-auto hidden items-center gap-6 text-[15px] font-medium md:flex">
          <a href="#why" className="hover:underline">
            Why
          </a>
          <a href="#how" className="hover:underline">
            How it works
          </a>
          <a href="#nepal" className="hover:underline">
            Made for Nepal
          </a>
          <a href="#pilot" className="hover:underline">
            Pilot
          </a>
        </div>
        <a href="#demo" className={`${btn} ml-auto h-10 bg-ink px-4 text-[15px] text-bg md:ml-0`}>
          Open the demo
        </a>
      </nav>

      <div className="relative z-10 mx-auto grid max-w-[1240px] gap-8 px-4 pb-[230px] pt-6 sm:px-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:pb-[150px] md:pt-12">
        <div className="max-w-[600px]">
          <h1 className="text-[40px] font-bold sm:text-[52px]">Inquiries, quotes, bookings, trip costs and crew pay in one place</h1>
          <p className="mt-5 max-w-[60ch] text-[17px]">
            TrekOps is office software for trekking and tour agencies in Nepal. Reply to inquiries faster, price every trip from your own rates, see
            each trip&apos;s real profit and settle guides and porters in rupees.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#tour" className={`${btn} bg-accent text-accent-ink`}>
              <Play size={18} /> Take the 2-minute tour
            </a>
            <a href="#demo" className={`${btn} border border-ink/25 bg-bg/70 text-ink`}>
              Explore the demo
            </a>
          </div>
          <p className="mt-3 text-[13px] opacity-80">Early demo with sample data</p>
        </div>

        <div className="md:pt-24">
          <div className="ml-auto w-full max-w-[430px] rounded-2xl border border-line bg-bg p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <Logo className="text-[18px]" mark={22} />
              <span className="text-[13px] text-muted">Today · 14 Dec</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                ["New inquiries", "3"],
                ["Due this week", "$1,820"],
                ["On the trail", "2 groups"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-panel p-2">
                  <div className="text-[13px] leading-4 text-muted">{k}</div>
                  <div className="mt-1 font-display text-[20px] font-bold leading-none">{v}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-xl border border-accent p-3">
              <div className="flex items-center gap-2">
                <Avatar name="Emma Clarke" size={30} />
                <div className="min-w-0">
                  <div className="font-semibold">Emma Clarke</div>
                  <div className="truncate text-[13px] text-muted">Everest Base Camp × 2 · 12–25 Mar</div>
                </div>
                <Badge tone="accent" className="ml-auto">
                  Waiting 9 h
                </Badge>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3 text-sm">
                <span>
                  Quote drafted: <strong>{usd(q.perPerson)}</strong> per person
                </span>
                <span className="rounded-md bg-accent px-3 py-1.5 text-[13px] font-semibold text-accent-ink">Send</span>
              </div>
            </div>
            <p className="mt-2 text-[13px] text-muted">Sample data</p>
          </div>
        </div>
      </div>

      <HeroArt className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px] w-full md:h-[62%]" />
    </section>
  );
}

const pains: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Inbox,
    title: "Inquiries scattered across inboxes and chats",
    text: "Replies go out late, follow-ups get missed, and the agency that answers first gets the booking.",
  },
  { icon: FileText, title: "Every quote rebuilt from an old email", text: "Itinerary, permits, flights and crew costs typed again for each client." },
  {
    icon: TrendingUp,
    title: "Profit known only after the trip, if at all",
    text: "A landslide, an extra night or a missed permit fee eats the margin without anyone noticing.",
  },
  { icon: BookOpen, title: "Guide advances and porter pay in a notebook", text: "Days, rates and advances worked out by hand at the end of every trek." },
  { icon: FileSpreadsheet, title: "Month-end retyping for the accountant", text: "Payments, invoices and supplier bills copied into Excel or Tally again." },
];

const tools: { icon: LucideIcon; label: string; rot: string }[] = [
  { icon: Mail, label: "Gmail", rot: "-rotate-3" },
  { icon: MessageCircle, label: "WhatsApp", rot: "rotate-2" },
  { icon: FileSpreadsheet, label: "Excel", rot: "-rotate-1" },
  { icon: BookOpen, label: "Notebook", rot: "rotate-3" },
  { icon: Calculator, label: "Calculator", rot: "-rotate-2" },
];

function Pains() {
  return (
    <section id="why" className="mx-auto grid max-w-[1240px] gap-10 px-4 py-16 sm:px-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-24">
      <div>
        <h2 className="text-[34px] font-bold sm:text-[44px]">Most agencies run the office on Gmail, WhatsApp, Excel and a notebook</h2>
        <p className="mt-4 max-w-[52ch] text-[17px] text-muted">It works until peak season. Then this is where the week goes.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {tools.map((t) => (
            <span key={t.label} className={`inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-4 py-3 font-semibold ${t.rot}`}>
              <t.icon size={20} className="text-accent" /> {t.label}
            </span>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {pains.map((p) => (
          <li key={p.title} className="flex gap-4 py-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
              <p.icon size={20} />
            </span>
            <div>
              <h3 className="text-[22px] font-bold">{p.title}</h3>
              <p className="mt-1 text-[16px] text-muted">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const steps: { icon: LucideIcon; title: string; text: string; href: string; Mock: ComponentType }[] = [
  {
    icon: Inbox,
    title: "Inquiry",
    text: "Messages from your website, Gmail, WhatsApp and booking sites land on one board. Anyone waiting too long is flagged.",
    href: "#inquiries",
    Mock: InquiryMock,
  },
  {
    icon: FileText,
    title: "Quote",
    text: "Draft the itinerary from your own templates, price it from your rate sheet and send it with a deposit link.",
    href: "#quote",
    Mock: QuoteMock,
  },
  {
    icon: CalendarCheck,
    title: "Booking",
    text: "When the deposit lands, the booking opens with a checklist: permits, flights, hotels, guide and porters.",
    href: "#bookings",
    Mock: BookingMock,
  },
  {
    icon: TrendingUp,
    title: "Trip costing",
    text: "Costs are logged against each trip as you pay them, so you see real profit trip by trip.",
    href: "#costing",
    Mock: CostingMock,
  },
  {
    icon: Receipt,
    title: "Invoice",
    text: "Invoices come from what is already recorded, and your accountant gets a clean export.",
    href: "#invoices",
    Mock: InvoiceMock,
  },
  {
    icon: Users,
    title: "Crew pay",
    text: "Trek days × daily rate, minus advances. Pay by bank, eSewa or cash and keep a payslip for each person.",
    href: "#crew",
    Mock: CrewMock,
  },
];

function Flow() {
  return (
    <section id="how" className="bg-panel">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 md:py-24">
        <h2 className="max-w-[20ch] text-[34px] font-bold sm:text-[44px]">From first message to final payslip</h2>
        <p className="mt-4 max-w-[60ch] text-[17px] text-muted">
          Six steps every booking goes through, in one place. Each card opens that screen in the demo.
        </p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <a href={s.href} className="group flex h-full flex-col rounded-2xl bg-bg p-5 ring-1 ring-line transition hover:ring-ink/40">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate text-slate-ink">
                    <s.icon size={19} />
                  </span>
                  <h3 className="text-[24px] font-bold">{s.title}</h3>
                  {i < steps.length - 1 && <ArrowRight size={18} className="ml-auto text-muted" aria-hidden />}
                </div>
                <p className="mt-3 text-[16px] text-muted">{s.text}</p>
                <div className="mt-4 flex-1">
                  <s.Mock />
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[15px] font-semibold text-accent group-hover:underline">
                  Try it in the demo <ArrowRight size={15} />
                </span>
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[13px] text-muted">Previews use sample data.</p>
      </div>
    </section>
  );
}

const nepal: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Coins, title: "Rupees and dollars side by side", text: "Quote in dollars, pay crew and suppliers in rupees, with figures written the way you write them: Rs 3,24,500." },
  {
    icon: Wallet,
    title: "Deposits the way clients pay",
    text: "Card payment links for clients abroad through Khalti and Stripe; eSewa, Khalti and Fonepay QR for clients in Nepal.",
  },
  {
    icon: Mountain,
    title: "Permits by region",
    text: "Checklists for Sagarmatha, Annapurna and Langtang, and restricted areas such as Manaslu and Upper Mustang.",
  },
  { icon: Users, title: "Crew pay with advances", text: "Trek days × daily rate, minus advances, paid by bank, eSewa or cash, with a record for every guide and porter." },
  { icon: Smartphone, title: "Works on a phone", text: "Check a booking or settle a porter from Lukla, Pokhara or the office." },
  { icon: FileText, title: "Your rates, your style", text: "Itineraries and quotes drafted from your own trips and price list. You check them before anything is sent." },
];

const methods = ["Card link", "eSewa", "Khalti", "Fonepay QR", "Bank transfer", "Cash"];

function Nepal() {
  return (
    <section id="nepal" className="bg-slate text-slate-ink">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 md:py-24">
        <h2 className="max-w-[22ch] text-[34px] font-bold sm:text-[44px]">Built around how agencies in Nepal work</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {methods.map((m) => (
            <span key={m} className="rounded-full border border-white/25 px-3 py-1 text-[15px]">
              {m}
            </span>
          ))}
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {nepal.map((n) => (
            <div key={n.title}>
              <n.icon size={26} className="text-[#ff8a95]" />
              <h3 className="mt-3 text-[24px] font-bold">{n.title}</h3>
              <p className="mt-2 text-[16px] opacity-80">{n.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pilot() {
  const cols = [
    {
      title: "You get",
      items: ["Free use during the pilot", "Your trips, rates and crew set up for you", "A direct line to the people building it", "A say in what gets built next"],
    },
    { title: "We ask", items: ["Run real bookings through TrekOps", "Thirty minutes of feedback every two weeks", "Honest answers about what doesn't work"] },
    { title: "After the pilot", items: ["One flat monthly fee in rupees", "No commission on your bookings", "Your data exported whenever you want it"] },
  ];
  return (
    <section id="pilot" className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 md:py-24">
      <h2 className="max-w-[24ch] text-[34px] font-bold sm:text-[44px]">Join the founding-agency pilot</h2>
      <p className="mt-4 max-w-[60ch] text-[17px] text-muted">
        We&apos;re looking for {site.pilot.agencies} agencies to use TrekOps on real trips through the {site.pilot.season} season.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {cols.map((c, i) => (
          <div key={c.title} className={i === 2 ? "rounded-2xl bg-accent p-6 text-accent-ink" : "rounded-2xl bg-panel p-6"}>
            <h3 className="text-[24px] font-bold">{c.title}</h3>
            <ul className="mt-4 space-y-3">
              {c.items.map((it) => (
                <li key={it} className="flex gap-2 text-[16px]">
                  <Check size={19} className="mt-0.5 shrink-0" /> {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-line p-6 md:flex-row md:items-center">
        <div className="flex-1">
          <h3 className="text-[26px] font-bold">Talk to us</h3>
          <p className="mt-1 text-[16px] text-muted">
            WhatsApp {site.contact.whatsapp} · {site.contact.email}
          </p>
          {site.contact.isSample && <p className="mt-1 text-[13px] text-muted">Sample contact details</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          {!site.contact.isSample && (
            <a href={site.contact.whatsappLink} className={`${btn} bg-ink text-bg`}>
              <MessageCircle size={18} /> Message on WhatsApp
            </a>
          )}
          <a href="#tour" className={`${btn} bg-accent text-accent-ink`}>
            <Play size={18} /> Take the tour
          </a>
          <a href="#demo" className={`${btn} border border-line text-ink`}>
            Explore the demo
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate text-slate-ink">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-8 gap-y-3 px-4 py-8 sm:px-6">
        <Logo className="text-slate-ink" />
        <p className="text-[15px] opacity-80">{site.team}</p>
        <p className="text-[13px] opacity-70 md:ml-auto">Early demo with sample data · © 2026 TrekOps</p>
      </div>
    </footer>
  );
}
