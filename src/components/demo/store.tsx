"use client";

// In-memory state for the clickable demo. Swap these useState calls for API calls when you add a backend.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as D from "@/lib/data";
import { rs, usd } from "@/lib/format";

export type View = "demo" | "inquiries" | "quote" | "bookings" | "costing" | "payments" | "crew" | "invoices";
export const VIEWS: View[] = ["demo", "inquiries", "quote", "bookings", "costing", "payments", "crew", "invoices"];

export interface Toast {
  id: number;
  text: string;
}

function useDemoState(view: View, go: (v: View) => void) {
  const [inquiries, setInquiries] = useState(D.inquiries);
  const [bookings, setBookings] = useState(D.bookings);
  const [moneyIn, setMoneyIn] = useState(D.moneyIn);
  const [crew, setCrew] = useState(D.crew);

  const [openInquiry, setOpenInquiry] = useState<string | null>(null);
  const [itinerary, setItinerary] = useState<D.Day[]>(D.ebcItinerary);
  const [shown, setShown] = useState(0); // itinerary lines drafted so far
  const [margin, setMargin] = useState(20);
  const [sendOpen, setSendOpen] = useState(false);
  const [quoteSent, setQuoteSent] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState("AB-1207");
  const [selectedTrip, setSelectedTrip] = useState("MC-1124");
  const [settleId, setSettleId] = useState<string | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState("INV-0148");
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toastId = useRef(0);
  const toast = useCallback((text: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);

  const quote = useMemo(() => D.priceQuote(D.ebcCosts, 2, margin), [margin]);
  const drafted = shown >= itinerary.length;
  const drafting = shown > 0 && !drafted;

  const timer = useRef<number | null>(null);
  const draft = useCallback(() => {
    if (timer.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(D.ebcItinerary.length);
      return;
    }
    setShown(1);
    timer.current = window.setInterval(() => {
      setShown((n) => {
        if (n + 1 >= D.ebcItinerary.length && timer.current) {
          window.clearInterval(timer.current);
          timer.current = null;
        }
        return Math.min(n + 1, D.ebcItinerary.length);
      });
    }, 110);
  }, []);
  useEffect(() => () => void (timer.current && window.clearInterval(timer.current)), []);

  const sendQuote = useCallback(() => {
    setQuoteSent(true);
    setSendOpen(false);
    setInquiries((list) =>
      list.map((q) =>
        q.id === "emma" && (q.stage === "New" || q.stage === "Quoted")
          ? { ...q, stage: "Quoted", age: "now", urgent: false, note: `Quote sent · ${usd(quote.perPerson)} per person`, value: quote.total }
          : q,
      ),
    );
    toast("Quote sent to Emma Clarke by email, with a deposit link");
  }, [quote, toast]);

  const payDeposit = useCallback(() => {
    setInquiries((list) => list.map((q) => (q.id === "emma" ? { ...q, stage: "Won", note: "Deposit paid", urgent: false, value: quote.total } : q)));
    setBookings((list) => (list.some((b) => b.id === "EB-1212") ? list : [D.newEbcBooking(quote.total, quote.deposit), ...list]));
    setMoneyIn((list) =>
      list.some((p) => p.id === "emma-dep")
        ? list
        : [
            { id: "emma-dep", who: "Emma Clarke", what: "EB-1212 deposit", amount: quote.deposit, cur: "USD", method: "Card link", status: "Received", date: "14 Dec" },
            ...list,
          ],
    );
    setSelectedBooking("EB-1212");
    toast(`Emma paid the ${usd(quote.deposit)} deposit by card. Booking EB-1212 created.`);
  }, [quote, toast]);

  const toggleCheck = useCallback((bookingId: string, checkId: string) => {
    setBookings((list) =>
      list.map((b) => (b.id === bookingId ? { ...b, checks: b.checks.map((c) => (c.id === checkId ? { ...c, done: !c.done } : c)) } : b)),
    );
  }, []);

  const settle = useCallback(
    (id: string, method: string) => {
      const c = crew.find((x) => x.id === id);
      setCrew((list) => list.map((x) => (x.id === id ? { ...x, status: "Paid" } : x)));
      setSettleId(null);
      if (c) toast(`${rs(D.payable(c))} paid to ${c.name} by ${method}`);
    },
    [crew, toast],
  );

  const remind = useCallback(
    (id: string) => {
      const p = moneyIn.find((x) => x.id === id);
      if (p) toast(`Reminder sent to ${p.who} on WhatsApp`);
    },
    [moneyIn, toast],
  );

  return {
    view,
    go,
    inquiries,
    bookings,
    moneyIn,
    crew,
    openInquiry,
    setOpenInquiry,
    itinerary,
    setItinerary,
    shown,
    drafted,
    drafting,
    draft,
    margin,
    setMargin,
    quote,
    sendOpen,
    setSendOpen,
    quoteSent,
    sendQuote,
    payDeposit,
    selectedBooking,
    setSelectedBooking,
    toggleCheck,
    selectedTrip,
    setSelectedTrip,
    settleId,
    setSettleId,
    settle,
    selectedInvoice,
    setSelectedInvoice,
    remind,
    toasts,
    toast,
  };
}

export type Demo = ReturnType<typeof useDemoState>;
const Ctx = createContext<Demo | null>(null);

export function DemoProvider({ view, go, children }: { view: View; go: (v: View) => void; children: ReactNode }) {
  const value = useDemoState(view, go);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDemo must be used inside DemoProvider");
  return v;
}
