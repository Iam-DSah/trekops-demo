// Sample data for the demo. Nothing here is real: names, numbers and contact details are made up.
// Rates follow common 2026 trekking costs but are only examples.

export type Cur = "USD" | "NPR";

export const agency = {
  name: "Himal Path Treks",
  place: "Thamel, Kathmandu",
  user: "Sita Gurung",
  role: "Operations",
};

export const TODAY = "Monday, 14 December 2026";
export const FX = 140; // sample rate: Rs per US$

/* ---------- Inquiries ---------- */

export type Source = "Website" | "Gmail" | "WhatsApp" | "TourRadar" | "Referral";
export type Stage = "New" | "Quoted" | "Negotiating" | "Won" | "Lost";
export const STAGES: Stage[] = ["New", "Quoted", "Negotiating", "Won", "Lost"];
export const SOURCES: Source[] = ["Website", "Gmail", "WhatsApp", "TourRadar", "Referral"];

export interface Inquiry {
  id: string;
  name: string;
  country: string;
  trip: string;
  days: number;
  pax: number;
  when: string;
  source: Source;
  stage: Stage;
  age: string;
  note: string;
  value: number; // estimated or quoted, US$
  urgent?: boolean;
  message: string[];
}

export const inquiries: Inquiry[] = [
  {
    id: "emma",
    name: "Emma Clarke",
    country: "United Kingdom",
    trip: "Everest Base Camp",
    days: 14,
    pax: 2,
    when: "12–25 Mar 2027",
    source: "Website",
    stage: "New",
    age: "9 h",
    note: "Waiting 9 h for a reply",
    value: 3600,
    urgent: true,
    message: [
      "Hi! My partner and I would like to trek to Everest Base Camp in mid-March 2027.",
      "We hike a lot at home but have never been above 3,000 m. Could you send an itinerary and a price for two, including the Lukla flights?",
      "Rooms with a private bathroom would be lovely where possible. Thanks, Emma",
    ],
  },
  {
    id: "lukas",
    name: "Lukas Weber",
    country: "Germany",
    trip: "Annapurna Circuit",
    days: 16,
    pax: 4,
    when: "Early Apr 2027",
    source: "Gmail",
    stage: "New",
    age: "3 h",
    note: "Group of 4, flexible dates",
    value: 6400,
    message: [
      "Hello, we are four friends planning the Annapurna Circuit in early April.",
      "Is Thorong La usually open then? Please send a 16-day plan with a porter for every two people.",
    ],
  },
  {
    id: "priya",
    name: "Priya Mehta",
    country: "India",
    trip: "Chitwan safari and Pokhara",
    days: 6,
    pax: 2,
    when: "20–25 Feb 2027",
    source: "WhatsApp",
    stage: "New",
    age: "40 min",
    note: "Honeymoon, wants a jungle lodge",
    value: 1100,
    message: [
      "Namaste! We just got married and want 6 days in Chitwan and Pokhara in late February.",
      "Can you suggest a nice jungle lodge and a lakeside hotel? Budget is flexible.",
    ],
  },
  {
    id: "sophie",
    name: "Sophie Martin",
    country: "France",
    trip: "Manaslu Circuit",
    days: 15,
    pax: 6,
    when: "3–17 Apr 2027",
    source: "Gmail",
    stage: "Quoted",
    age: "2 d",
    note: "Quote sent · $1,890 per person",
    value: 11340,
    message: [
      "Bonjour, we are a group of six with trekking experience in the Alps.",
      "We would like the Manaslu Circuit in April with a cultural day in Kathmandu.",
    ],
  },
  {
    id: "daniel",
    name: "Daniel Kim",
    country: "South Korea",
    trip: "Langtang Valley",
    days: 9,
    pax: 1,
    when: "Mar 2027",
    source: "TourRadar",
    stage: "Quoted",
    age: "1 d",
    note: "Quote sent · $890",
    value: 890,
    message: ["Booking request via TourRadar: Langtang Valley, 9 days, 1 traveller, March 2027."],
  },
  {
    id: "olivia",
    name: "Olivia Brown",
    country: "Australia",
    trip: "Mardi Himal",
    days: 7,
    pax: 3,
    when: "8–14 Feb 2027",
    source: "Website",
    stage: "Negotiating",
    age: "4 d",
    note: "Asked for 10% off",
    value: 2460,
    message: [
      "Thanks for the quote! Another agency offered us a bit less.",
      "Could you do 10% off if we pay 50% now?",
    ],
  },
  {
    id: "noah",
    name: "Noah Jansen",
    country: "Netherlands",
    trip: "Gokyo Lakes and EBC",
    days: 16,
    pax: 2,
    when: "Apr 2027",
    source: "Referral",
    stage: "Negotiating",
    age: "3 d",
    note: "Wants an extra rest day in Gokyo",
    value: 4100,
    message: [
      "Our friends trekked with you last spring and loved it.",
      "Could you add a rest day in Gokyo and send the updated price?",
    ],
  },
  {
    id: "hannah",
    name: "Hannah Lee",
    country: "United States",
    trip: "Annapurna Base Camp",
    days: 10,
    pax: 2,
    when: "14–23 Mar 2027",
    source: "WhatsApp",
    stage: "Won",
    age: "6 d",
    note: "Deposit paid",
    value: 2180,
    message: ["Deposit sent! So excited. Do we need to bring our own sleeping bags?"],
  },
  {
    id: "tom",
    name: "Tom Ricci",
    country: "Italy",
    trip: "Upper Mustang",
    days: 12,
    pax: 2,
    when: "May 2027",
    source: "TourRadar",
    stage: "Lost",
    age: "8 d",
    note: "Chose a cheaper agency",
    value: 5200,
    message: ["Thank you, but we decided to go with another operator."],
  },
];

/* ---------- Quote: Everest Base Camp, 14 days ---------- */

export interface Day {
  day: number;
  title: string;
  detail: string;
}

export const ebcItinerary: Day[] = [
  { day: 1, title: "Arrive in Kathmandu (1,400 m)", detail: "Airport pickup, hotel in Thamel, trip briefing." },
  { day: 2, title: "Fly to Lukla (2,860 m), trek to Phakding (2,610 m)", detail: "Early flight, 3–4 hours on the trail." },
  { day: 3, title: "Trek to Namche Bazaar (3,440 m)", detail: "Suspension bridges and a first view of Everest." },
  { day: 4, title: "Rest day in Namche", detail: "Acclimatisation hike towards Syangboche." },
  { day: 5, title: "Trek to Tengboche (3,860 m)", detail: "Monastery visit in the afternoon." },
  { day: 6, title: "Trek to Dingboche (4,410 m)", detail: "Into the Imja valley." },
  { day: 7, title: "Rest day in Dingboche", detail: "Short hike above the village to acclimatise." },
  { day: 8, title: "Trek to Lobuche (4,940 m)", detail: "Past the memorials at Thukla." },
  { day: 9, title: "Gorak Shep (5,164 m) and Everest Base Camp (5,364 m)", detail: "Long day, back to Gorak Shep to sleep." },
  { day: 10, title: "Kala Patthar (5,545 m), down to Pheriche (4,371 m)", detail: "Sunrise view of Everest." },
  { day: 11, title: "Trek to Namche Bazaar (3,440 m)", detail: "Easier walking, thicker air." },
  { day: 12, title: "Trek to Lukla (2,860 m)", detail: "Farewell dinner with the crew." },
  { day: 13, title: "Fly to Kathmandu", detail: "Free afternoon." },
  { day: 14, title: "Departure", detail: "Airport drop." },
];

export interface CostLine {
  id: string;
  group: "Permits" | "Flights" | "Crew" | "Stay" | "Other";
  label: string;
  qty: number;
  unit: string;
  rate: number;
  cur: Cur;
}

export const ebcCosts: CostLine[] = [
  { id: "snp", group: "Permits", label: "Sagarmatha National Park permit", qty: 2, unit: "person", rate: 3000, cur: "NPR" },
  { id: "kpl", group: "Permits", label: "Khumbu Pasang Lhamu municipality permit", qty: 2, unit: "person", rate: 3000, cur: "NPR" },
  { id: "flt", group: "Flights", label: "Kathmandu–Lukla return, clients", qty: 2, unit: "person", rate: 500, cur: "USD" },
  { id: "fltg", group: "Flights", label: "Kathmandu–Lukla return, guide", qty: 1, unit: "person", rate: 22000, cur: "NPR" },
  { id: "guide", group: "Crew", label: "Guide", qty: 12, unit: "day", rate: 3500, cur: "NPR" },
  { id: "porter", group: "Crew", label: "Porter", qty: 11, unit: "day", rate: 2500, cur: "NPR" },
  { id: "crew", group: "Crew", label: "Crew meals and beds", qty: 21, unit: "night", rate: 1200, cur: "NPR" },
  { id: "tea", group: "Stay", label: "Teahouse rooms and meals", qty: 22, unit: "person-night", rate: 4200, cur: "NPR" },
  { id: "hotel", group: "Stay", label: "Kathmandu hotel, twin room", qty: 3, unit: "night", rate: 7000, cur: "NPR" },
  { id: "transfer", group: "Other", label: "Airport transfers", qty: 4, unit: "trip", rate: 2000, cur: "NPR" },
  { id: "ins", group: "Other", label: "Crew insurance and gear", qty: 1, unit: "group", rate: 6000, cur: "NPR" },
  { id: "office", group: "Other", label: "Permit runs and office costs", qty: 1, unit: "group", rate: 5000, cur: "NPR" },
];

export const lineNpr = (l: CostLine) => l.qty * l.rate * (l.cur === "USD" ? FX : 1);

export function priceQuote(costs: CostLine[], pax: number, margin: number) {
  const cost = costs.reduce((s, l) => s + lineNpr(l), 0);
  const perPerson = Math.round(cost / (1 - margin / 100) / FX / pax / 10) * 10;
  const total = perPerson * pax;
  const profit = total * FX - cost;
  return { cost, perPerson, total, profit, realMargin: (profit / (total * FX)) * 100, deposit: Math.round(total * 0.2) };
}

/* ---------- Bookings ---------- */

export type BStage = "Deposit paid" | "Permits" | "Crew assigned" | "Ready" | "On trail" | "Completed";
export const BSTAGES: BStage[] = ["Deposit paid", "Permits", "Crew assigned", "Ready", "On trail"];

export interface Check {
  id: string;
  label: string;
  detail: string;
  done: boolean;
}

export interface Booking {
  id: string;
  client: string;
  pax: number;
  trip: string;
  dates: string;
  guide: string;
  porters: string[];
  stage: BStage;
  total: number;
  paid: number;
  cur: Cur;
  progress?: string;
  checks: Check[];
}

const checks = (done: string[], extra: Partial<Record<string, string>> = {}): Check[] =>
  [
    { id: "deposit", label: "Deposit received", detail: extra.deposit ?? "20% by card" },
    { id: "docs", label: "Passports and insurance", detail: extra.docs ?? "Copies from every trekker" },
    { id: "permits", label: "Permits", detail: extra.permits ?? "Bought before departure" },
    { id: "flights", label: "Domestic flights", detail: extra.flights ?? "Tickets for clients and guide" },
    { id: "hotel", label: "Kathmandu hotel", detail: extra.hotel ?? "Arrival and return nights" },
    { id: "crew", label: "Guide and porters", detail: extra.crew ?? "Assigned and briefed" },
    { id: "balance", label: "Balance collected", detail: extra.balance ?? "Due on arrival" },
  ].map((c) => ({ ...c, done: done.includes(c.id) }));

export const bookings: Booking[] = [
  {
    id: "AB-1207",
    client: "Hannah Lee",
    pax: 2,
    trip: "Annapurna Base Camp",
    dates: "14–23 Mar 2027",
    guide: "Sunita Magar",
    porters: ["Bishnu Pun"],
    stage: "Permits",
    total: 2180,
    paid: 436,
    cur: "USD",
    checks: checks(["deposit", "docs", "crew"], {
      permits: "ACAP permit for 2 trekkers",
      flights: "Kathmandu–Pokhara, 14 Mar",
    }),
  },
  {
    id: "MH-1201",
    client: "Olivia Brown",
    pax: 3,
    trip: "Mardi Himal",
    dates: "8–14 Feb 2027",
    guide: "Bikash Gurung",
    porters: ["Kiran Gurung"],
    stage: "Crew assigned",
    total: 2460,
    paid: 1230,
    cur: "USD",
    checks: checks(["deposit", "docs", "permits", "crew"], { deposit: "50% by bank transfer", flights: "Tourist bus to Pokhara" }),
  },
  {
    id: "PH-1188",
    client: "Garcia family",
    pax: 5,
    trip: "Poon Hill",
    dates: "26–30 Dec 2026",
    guide: "Ramesh Rai",
    porters: ["Suman Thapa", "Anil Pun"],
    stage: "Ready",
    total: 2950,
    paid: 2950,
    cur: "USD",
    checks: checks(["deposit", "docs", "permits", "flights", "crew", "balance"], {
      hotel: "Hotel in Thamel, supplier unpaid",
      balance: "Paid in full by card",
    }),
  },
  {
    id: "CS-1186",
    client: "Aastha Shrestha",
    pax: 2,
    trip: "Chitwan safari",
    dates: "20–23 Dec 2026",
    guide: "Kumar Thapa",
    porters: [],
    stage: "Ready",
    total: 84000,
    paid: 84000,
    cur: "NPR",
    checks: checks(["deposit", "docs", "permits", "flights", "hotel", "crew", "balance"], {
      deposit: "Paid by Fonepay QR",
      permits: "Park entry booked",
      flights: "Tourist bus, 20 Dec",
      hotel: "Jungle lodge, 3 nights",
      balance: "Paid in full by Fonepay",
    }),
  },
  {
    id: "EB-1179",
    client: "Jack Wilson",
    pax: 2,
    trip: "Everest Base Camp",
    dates: "5–18 Dec 2026",
    guide: "Mingma Sherpa",
    porters: ["Kami Sherpa"],
    stage: "On trail",
    total: 3480,
    paid: 3480,
    cur: "USD",
    progress: "Day 10 of 14 · Pheriche",
    checks: checks(["deposit", "docs", "permits", "flights", "hotel", "crew", "balance"]),
  },
  {
    id: "LT-1176",
    client: "Mei Tanaka",
    pax: 1,
    trip: "Langtang Valley",
    dates: "9–17 Dec 2026",
    guide: "Lakpa Tamang",
    porters: [],
    stage: "On trail",
    total: 890,
    paid: 250,
    cur: "USD",
    progress: "Day 6 of 9 · Kyanjin Gompa",
    checks: checks(["deposit", "docs", "permits", "flights", "hotel", "crew"], { flights: "Jeep to Syabrubesi", balance: "Card link sent, due 17 Dec" }),
  },
  {
    id: "PH-1172",
    client: "Brooks family",
    pax: 4,
    trip: "Poon Hill",
    dates: "9–13 Dec 2026",
    guide: "Hari Gurung",
    porters: ["Santosh Rai"],
    stage: "Completed",
    total: 2360,
    paid: 1180,
    cur: "USD",
    checks: checks(["deposit", "docs", "permits", "flights", "hotel", "crew"], { balance: "Overdue since 11 Dec" }),
  },
];

export const newEbcBooking = (total: number, deposit: number): Booking => ({
  id: "EB-1212",
  client: "Emma Clarke",
  pax: 2,
  trip: "Everest Base Camp",
  dates: "12–25 Mar 2027",
  guide: "Pasang Sherpa",
  porters: ["Dawa Tamang"],
  stage: "Deposit paid",
  total,
  paid: deposit,
  cur: "USD",
  checks: checks(["deposit"], {
    deposit: "20% by card through the payment link",
    docs: "1 of 2 passports received",
    permits: "Sagarmatha NP and Khumbu municipality",
    flights: "Lukla 13 Mar, back 24 Mar: request seats",
    hotel: "Thamel, 12 and 24 Mar",
    crew: "Pasang Sherpa (guide), Dawa Tamang (porter)",
    balance: `Due 12 Mar`,
  }),
});

export const departures = [
  { date: "16 Dec", trip: "Mardi Himal", pax: 2, guide: "Bikash Gurung", status: "Ready" },
  { date: "18 Dec", trip: "Everest View trek", pax: 2, guide: "Nima Sherpa", status: "Flights on hold" },
  { date: "20 Dec", trip: "Chitwan safari", pax: 2, guide: "Kumar Thapa", status: "Ready" },
  { date: "26 Dec", trip: "Poon Hill", pax: 5, guide: "Ramesh Rai", status: "Hotel unpaid" },
];

/* ---------- Trip costing: autumn 2026 ---------- */

export interface CostRow {
  label: string;
  budget: number;
  actual: number;
}

export interface Trip {
  id: string;
  trip: string;
  pax: number;
  dates: string;
  revenue: number;
  budget: number;
  actual: number;
  flag?: string;
  rows?: CostRow[];
}

export const trips: Trip[] = [
  { id: "EB-1131", trip: "Everest Base Camp", pax: 2, dates: "3–16 Oct", revenue: 490000, budget: 386000, actual: 393500 },
  { id: "AC-1128", trip: "Annapurna Circuit", pax: 4, dates: "8–23 Oct", revenue: 812000, budget: 610000, actual: 602400 },
  {
    id: "MC-1124",
    trip: "Manaslu Circuit",
    pax: 6,
    dates: "12–26 Oct",
    revenue: 1596000,
    budget: 1270000,
    actual: 1512000,
    flag: "Landslide near Machha Khola: jeep rebooked, one extra night, one extra porter",
    rows: [
      { label: "Permits (restricted area, MCAP, ACAP)", budget: 324000, actual: 324000 },
      { label: "Jeep, Kathmandu to Machha Khola", budget: 48000, actual: 86000 },
      { label: "Guide and assistant guide", budget: 110000, actual: 122000 },
      { label: "Porters", budget: 138000, actual: 186000 },
      { label: "Teahouse rooms and meals", budget: 540000, actual: 624000 },
      { label: "Kathmandu hotel", budget: 63000, actual: 63000 },
      { label: "Transport out and extras", budget: 47000, actual: 107000 },
    ],
  },
  { id: "LT-1120", trip: "Langtang Valley", pax: 1, dates: "14–22 Oct", revenue: 126000, budget: 96000, actual: 94500 },
  { id: "MH-1117", trip: "Mardi Himal", pax: 3, dates: "20–26 Oct", revenue: 252000, budget: 190000, actual: 188200 },
  { id: "CS-1112", trip: "Chitwan safari", pax: 4, dates: "2–5 Nov", revenue: 216000, budget: 162000, actual: 166800 },
  {
    id: "UM-1109",
    trip: "Upper Mustang",
    pax: 2,
    dates: "5–16 Nov",
    revenue: 658000,
    budget: 505000,
    actual: 603000,
    flag: "Road closure added two days: jeep, permit days and crew",
    rows: [
      { label: "Restricted area permit and ACAP", budget: 168000, actual: 196000 },
      { label: "Jeep, Pokhara to Lo Manthang and back", budget: 95000, actual: 128000 },
      { label: "Guide and porter", budget: 72000, actual: 86000 },
      { label: "Lodges and meals", budget: 128000, actual: 148000 },
      { label: "Flights and hotels", budget: 42000, actual: 45000 },
    ],
  },
  { id: "PH-1104", trip: "Poon Hill", pax: 5, dates: "10–14 Nov", revenue: 315000, budget: 240000, actual: 243500 },
];

export const margin = (t: { revenue: number; actual: number }) => ((t.revenue - t.actual) / t.revenue) * 100;

/* ---------- Payments ---------- */

export type Method = "Card link" | "Bank transfer" | "eSewa" | "Khalti" | "Fonepay QR" | "Cash";
export type PayStatus = "Received" | "Pending" | "Overdue" | "Paid" | "Due";

export interface Payment {
  id: string;
  who: string;
  what: string;
  amount: number;
  cur: Cur;
  method: Method;
  status: PayStatus;
  date: string;
}

export const moneyIn: Payment[] = [
  { id: "p1", who: "Brooks family", what: "PH-1172 balance", amount: 1180, cur: "USD", method: "Bank transfer", status: "Overdue", date: "Due 11 Dec" },
  { id: "p2", who: "Mei Tanaka", what: "LT-1176 balance", amount: 640, cur: "USD", method: "Card link", status: "Pending", date: "Due 17 Dec" },
  { id: "p3", who: "Garcia family", what: "PH-1188 balance", amount: 2360, cur: "USD", method: "Card link", status: "Received", date: "11 Dec" },
  { id: "p4", who: "Olivia Brown", what: "MH-1201 50% deposit", amount: 1230, cur: "USD", method: "Bank transfer", status: "Received", date: "10 Dec" },
  { id: "p5", who: "Aastha Shrestha", what: "CS-1186 full payment", amount: 84000, cur: "NPR", method: "Fonepay QR", status: "Received", date: "9 Dec" },
  { id: "p6", who: "Hannah Lee", what: "AB-1207 deposit", amount: 436, cur: "USD", method: "Card link", status: "Received", date: "8 Dec" },
  { id: "p7", who: "Nabin Karki", what: "Day hike, Shivapuri", amount: 9000, cur: "NPR", method: "eSewa", status: "Received", date: "6 Dec" },
  { id: "p8", who: "Jack Wilson", what: "EB-1179 balance", amount: 2784, cur: "USD", method: "Cash", status: "Received", date: "5 Dec" },
];

export const moneyOut: Payment[] = [
  { id: "o1", who: "Hotel in Thamel", what: "PH-1188, 2 rooms × 2 nights", amount: 28000, cur: "NPR", method: "Bank transfer", status: "Due", date: "Due 26 Dec" },
  { id: "o2", who: "Lodge in Ghorepani", what: "PH-1172 rooms and meals", amount: 22500, cur: "NPR", method: "Khalti", status: "Due", date: "Due 15 Dec" },
  { id: "o3", who: "Domestic airline", what: "EB-1179 Lukla flights, 2 + guide", amount: 162000, cur: "NPR", method: "Bank transfer", status: "Paid", date: "2 Dec" },
  { id: "o4", who: "Jeep operator", what: "LT-1176 Kathmandu–Syabrubesi", amount: 18000, cur: "NPR", method: "eSewa", status: "Paid", date: "9 Dec" },
  { id: "o5", who: "Mingma Sherpa", what: "Advance, EB-1179", amount: 15000, cur: "NPR", method: "Cash", status: "Paid", date: "4 Dec" },
];

/* ---------- Crew ---------- */

export type CrewStatus = "On trail" | "Due to settle" | "Paid" | "Assigned";

export interface Crew {
  id: string;
  name: string;
  role: "Guide" | "Porter";
  trip: string;
  days: number;
  rate: number;
  advance: number;
  status: CrewStatus;
}

export const crew: Crew[] = [
  { id: "hari", name: "Hari Gurung", role: "Guide", trip: "PH-1172 · Poon Hill", days: 5, rate: 3000, advance: 5000, status: "Due to settle" },
  { id: "santosh", name: "Santosh Rai", role: "Porter", trip: "PH-1172 · Poon Hill", days: 5, rate: 2200, advance: 3000, status: "Due to settle" },
  { id: "mingma", name: "Mingma Sherpa", role: "Guide", trip: "EB-1179 · Everest Base Camp", days: 14, rate: 3500, advance: 15000, status: "On trail" },
  { id: "kami", name: "Kami Sherpa", role: "Porter", trip: "EB-1179 · Everest Base Camp", days: 12, rate: 2500, advance: 10000, status: "On trail" },
  { id: "lakpa", name: "Lakpa Tamang", role: "Guide", trip: "LT-1176 · Langtang Valley", days: 9, rate: 3200, advance: 8000, status: "On trail" },
  { id: "ramesh", name: "Ramesh Rai", role: "Guide", trip: "PH-1188 · Poon Hill, 26 Dec", days: 5, rate: 3000, advance: 0, status: "Assigned" },
  { id: "kumar", name: "Kumar Thapa", role: "Guide", trip: "CS-1186 · Chitwan safari, 20 Dec", days: 4, rate: 2800, advance: 0, status: "Assigned" },
  { id: "dipesh", name: "Dipesh Lama", role: "Guide", trip: "MH-1117 · Mardi Himal", days: 7, rate: 3000, advance: 6000, status: "Paid" },
];

export const payable = (c: Crew) => c.days * c.rate - c.advance;

/* ---------- Invoices ---------- */

export interface Invoice {
  no: string;
  client: string;
  trip: string;
  booking: string;
  date: string;
  pax: number;
  perPerson: number;
  total: number;
  paid: number;
  cur: Cur;
  status: "Paid" | "Part paid" | "Overdue";
  payments: { date: string; method: Method; amount: number }[];
}

export const invoices: Invoice[] = [
  {
    no: "INV-0148",
    client: "Hannah Lee",
    trip: "Annapurna Base Camp, 10 days",
    booking: "AB-1207",
    date: "8 Dec 2026",
    pax: 2,
    perPerson: 1090,
    total: 2180,
    paid: 436,
    cur: "USD",
    status: "Part paid",
    payments: [{ date: "8 Dec", method: "Card link", amount: 436 }],
  },
  {
    no: "INV-0147",
    client: "Olivia Brown",
    trip: "Mardi Himal, 7 days",
    booking: "MH-1201",
    date: "6 Dec 2026",
    pax: 3,
    perPerson: 820,
    total: 2460,
    paid: 1230,
    cur: "USD",
    status: "Part paid",
    payments: [{ date: "10 Dec", method: "Bank transfer", amount: 1230 }],
  },
  {
    no: "INV-0146",
    client: "Garcia family",
    trip: "Poon Hill, 5 days",
    booking: "PH-1188",
    date: "1 Dec 2026",
    pax: 5,
    perPerson: 590,
    total: 2950,
    paid: 2950,
    cur: "USD",
    status: "Paid",
    payments: [
      { date: "1 Dec", method: "Card link", amount: 590 },
      { date: "11 Dec", method: "Card link", amount: 2360 },
    ],
  },
  {
    no: "INV-0145",
    client: "Aastha Shrestha",
    trip: "Chitwan safari, 4 days",
    booking: "CS-1186",
    date: "9 Dec 2026",
    pax: 2,
    perPerson: 42000,
    total: 84000,
    paid: 84000,
    cur: "NPR",
    status: "Paid",
    payments: [{ date: "9 Dec", method: "Fonepay QR", amount: 84000 }],
  },
  {
    no: "INV-0143",
    client: "Brooks family",
    trip: "Poon Hill, 5 days",
    booking: "PH-1172",
    date: "25 Nov 2026",
    pax: 4,
    perPerson: 590,
    total: 2360,
    paid: 1180,
    cur: "USD",
    status: "Overdue",
    payments: [{ date: "25 Nov", method: "Bank transfer", amount: 1180 }],
  },
];
