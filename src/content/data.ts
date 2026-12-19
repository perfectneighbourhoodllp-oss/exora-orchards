/** Planning figures from the Exora Orchards business plan (Sept 2026). */

export type ScenarioKey = "conservative" | "base" | "upside";

export const scenarios: Record<
  ScenarioKey,
  { label: string; yieldT: number; price: number; sales: number; costs: number; reserve: number; owner: number; operator: number }
> = {
  conservative: { label: "Conservative", yieldT: 4, price: 60, sales: 2.4, costs: 1.69, reserve: 0.12, owner: 0.41, operator: 0.18 },
  base: { label: "Base case", yieldT: 6, price: 70, sales: 4.2, costs: 1.81, reserve: 0.21, owner: 1.53, operator: 0.65 },
  upside: { label: "Upside", yieldT: 8, price: 85, sales: 6.8, costs: 1.93, reserve: 0.34, owner: 3.17, operator: 1.36 },
};

/** Per-acre cost model: ₹1.45 L fixed + ₹6/kg harvest, grading, packing, freight; 5% reserve; 70% to owner. */
export const model = { fixedCost: 145000, variablePerKg: 6, reservePct: 0.05, ownerShare: 0.7 };

export function ownerIncomePerAcre(yieldT: number, pricePerKg: number) {
  const kg = yieldT * 1000;
  const sales = kg * pricePerKg;
  const costs = model.fixedCost + kg * model.variablePerKg;
  const reserve = sales * model.reservePct;
  const profit = sales - costs - reserve;
  return { sales, costs, reserve, profit, owner: Math.max(0, profit * model.ownerShare) };
}

export const baseRamp = [
  { year: "Year 1", income: 0, note: "Canopy building · no crop taken" },
  { year: "Year 2", income: 0.22, note: "First light harvest" },
  { year: "Year 3", income: 0.93, note: "Ramp-up" },
  { year: "Year 4+", income: 1.53, note: "Full bearing" },
];

export const yieldOnPrice = [
  { price: 12, conservative: 3.4, base: 12.7, upside: 26.4 },
  { price: 15, conservative: 2.8, base: 10.2, upside: 21.1 },
  { price: 18, conservative: 2.3, base: 8.5, upside: 17.6 },
  { price: 20, conservative: 2.1, base: 7.6, upside: 15.9 },
];

export const journey = [
  { tag: "Y0", title: "Prepare & plant", body: "Survey, soil and water tests, fencing, farm ponds, drip lines and certified tissue-culture planting." },
  { tag: "Y1", title: "Build the tree", body: "Training and pruning. Early flowers are removed so each plant builds a strong frame and roots." },
  { tag: "Y2", title: "First harvest", body: "The orchard's first harvest comes in, and profit sharing begins." },
  { tag: "Y3", title: "Ramp-up", body: "The harvest grows each season as the canopy fills out." },
  { tag: "Y4+", title: "Full bearing", body: "The orchard reaches full bearing and fruits every year, for 15 years or more." },
];

export const process = [
  { title: "Land & plantation", body: "Land developed by Thaliance Farms, then certified disease-free tissue-culture Bhagwa saplings on raised beds at 4.5 m × 3 m." },
  { title: "Cultivation", body: "Drip fertigation, mulching, lined farm ponds and borewells with recharge." },
  { title: "Protection", body: "ICAR-based orchard-health calendar against blight and wilt; fruit bagging against borer and sunburn." },
  { title: "Grading", body: "Fruit sorted and graded by size and quality at the on-farm packhouse." },
  { title: "Sales", body: "Exporters, modern retail, quick commerce, city fruit markets and processors." },
];

export const grades = [
  { grade: "A", share: 35, title: "Export & premium retail", body: "250 g and above, clean skin. Exporters, modern retail and quick-commerce platforms." },
  { grade: "B", share: 40, title: "City fruit markets", body: "Good eating fruit with minor marks. Bengaluru, Hyderabad and Chennai wholesale and retail chains." },
  { grade: "C", share: 25, title: "Processing", body: "Small or marked fruit for arils, juice and anardana, so nothing is wasted." },
];

export const distances = [
  { place: "NH-44 Bengaluru–Hyderabad highway", value: "On corridor" },
  { place: "Kia India plant", value: "~25 km" },
  { place: "Hindupur", value: "~30 km" },
  { place: "Puttaparthi", value: "~49 km" },
  { place: "Anantapur", value: "~85 km" },
  { place: "Kempegowda International Airport", value: "~120 km" },
  { place: "Hebbal, Bengaluru", value: "~145 km" },
];

/** Verified public developments around Penukonda (checked December 2026). */
export const developments = [
  { status: "Approved Nov 2026", title: "Kia India second plant", body: "A ₹19,000 crore expansion at Penukonda adding capacity for about 2 lakh cars a year, with around 12,000 jobs including suppliers." },
  { status: "Under development", title: "BEL defence complex, Palasamudram", body: "Bharat Electronics' Defence Systems Integration Complex on over 900 acres, for building and testing missile systems, radars and defence electronics." },
  { status: "Open since 2024", title: "NACIN academy, Palasamudram", body: "The Government of India's national training academy for customs, GST and narcotics officers, on a 500-acre campus." },
  { status: "Planned", title: "SS Hub co-working centre", body: "India's first government-led co-working hub, planned beside NH-44 at Palasamudram to keep skilled young people working close to home." },
  { status: "Under construction", title: "Bengaluru–Vijayawada corridor (NH-544G)", body: "A six-lane, access-controlled expressway set to cut about 100 km and 3–4 hours from the Bengaluru–Vijayawada drive. Completion is targeted for 2027." },
  { status: "Ongoing", title: "AMRUT 2.0 water supply", body: "A ₹100.69 crore central–state project building drinking-water infrastructure for Penukonda town, due by March 2028." },
  { status: "Opened Dec 2026", title: "Berger Paints, Hindupur", body: "A new paint manufacturing facility in Sri Sathya Sai district, set up with an investment of ₹176 crore." },
  { status: "Dec 2026", title: "₹3,233 crore of new projects", body: "Projects launched across Anantapur and Sri Sathya Sai districts, including Ganeko Three Energy, Pace Digitek, Sky Retreats and Space Fields, expected to create about 2,000 jobs." },
];

export const risks = [
  {
    risk: "Bacterial blight & wilt",
    means: "The most serious pomegranate diseases in India. A bad outbreak can take most of a season's crop.",
    manage: "Certified disease-free saplings, wide spacing, Bahar timing planned around rainfall and blight risk, tree wrapping protection cover, strict spray and sanitation schedule, with soil and plant health led by our microbiologist.",
  },
  {
    risk: "Water",
    means: "Penukonda is a low-rainfall area and borewells can weaken.",
    manage: "Hydro-geological survey before purchase, drip and mulch, lined farm ponds, borewell recharge, block-wise water budget.",
  },
  {
    risk: "Price swings",
    means: "Mandi prices can halve in a glut.",
    manage: "Grade-wise selling, forward buyer tie-ups, harvest timed away from the Maharashtra peak.",
  },
  {
    risk: "Heat & untimely rain",
    means: "Sunburn and fruit cracking reduce grade.",
    manage: "Fruit bagging, crop covers, steady irrigation, weather-based crop insurance where notified.",
  },
  {
    risk: "Operator risk",
    means: "Your income depends on how well the farm is run.",
    manage: "Quarterly reports, audited farm accounts, open site visits, crop reserve fund, and the title always stays with you.",
  },
];

export const climate = [
  "Semi-arid: roughly 550–600 mm rain a year and a long dry season",
  "Red sandy loam soils that drain fast, keeping roots healthy",
  "Low humidity most of the year keeps disease pressure down",
  "Overnight trucking to Bengaluru, Hyderabad and Chennai markets",
  "Land values supported by NH-44 and the Kia industrial cluster",
];

/* ---------- Market & export figures (sourced; see `marketSources`) ---------- */

export const marketStats = [
  { value: "2.82 million MT", label: "India's pomegranate harvest in 2024–25, the largest in the world (Source: NRCP)", note: "NRCP" },
  { value: "USD 69.08 M", label: "Exported in FY 2023–24 (72,011 t), up 18% on the year before", note: "APEDA / PIB" },
  { value: "+21%", label: "Export value growth, Apr 2024–Jan 2025 vs the same period a year earlier", note: "APEDA" },
  { value: "<3%", label: "Share of India's crop that is exported today. Quality fruit is the bottleneck", note: "Derived" },
];

export const exportGrowth = [
  { year: "FY 2022–23", usd: 58.4, tonnes: "62,280 t" },
  { year: "FY 2023–24", usd: 69.08, tonnes: "72,011 t" },
  { year: "FY 2024–25*", usd: 70, tonnes: "75,000 t+", projected: true },
];

export const exportMilestones = [
  { when: "2023", title: "USA opens to Indian pomegranates", body: "Market access granted after years of negotiation; air trials follow." },
  { when: "Feb 2024", title: "Australia work plan signed", body: "SOPs agreed; first air shipment lands in July 2024." },
  { when: "Jan 2025", title: "First sea shipment reaches Sydney", body: "Sea freight cuts cost per kilo versus air, opening volume trade." },
  { when: "Mar 2025", title: "First sea shipment reaches the US", body: "About 14 t of Bhagwa arrives on the East Coast within five weeks." },
];

export const exportDestinations = ["UAE", "Netherlands", "Saudi Arabia", "Bangladesh", "Nepal", "Sri Lanka", "Thailand", "Oman", "Bahrain", "USA", "Australia"];

/** ₹/kg realisations from the business plan (§4.3); bar widths scale to ₹250. */
export const priceLadder = [
  { label: "Processing grade (C)", low: 25, high: 25 },
  { label: "City-market grade (B)", low: 65, high: 65 },
  { label: "Premium retail grade (A)", low: 110, high: 110 },
  { label: "Export Bhagwa, FOB", low: 180, high: 250 },
];

export const pomegranateReasons = [
  { title: "Income from Year 2", body: "Mango, coconut and date palms take four to seven years to pay. Pomegranate gives a first commercial crop in Year 2 and fruits every year for 15+ years." },
  { title: "Built for dry land", body: "It thrives in heat, low humidity and red soils: exactly Penukonda's climate. Drip cuts its water use by about 60%." },
  { title: "Premium, year-round demand", body: "A superfood in Indian kitchens, juice bars and quick-commerce apps, with arils, juice and anardana absorbing off-grade fruit." },
  { title: "A widening export door", body: "The US and Australia opened in 2023–24, and sea freight now works with ~60-day shelf life under cold chain." },
  { title: "Andhra Pradesh is a top-3 state", body: "AP grew 2.62 lakh tonnes in 2023–24, ahead of Karnataka, so traders, labour and inputs are already local." },
  { title: "Three planned harvest seasons", body: "Ambe, Mrig and Hasta Bahar crops bring fruit to market in Jun–Aug, Nov–Jan and Feb–Apr, each timed for prices, water availability and orchard health." },
];

export const marketSources = [
  { label: "Seair, citing APEDA: FY 2023–24 exports (72,011 t, USD 69.08 M) and destinations", url: "https://www.seair.co.in/blog/pomegranate-export-from-india.aspx" },
  { label: "PIB: Area and production of horticultural crops", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2012191" },
  { label: "All India Radio: first commercial sea shipment to the USA", url: "https://www.newsonair.gov.in/apeda-facilitates-first-commercial-sea-shipment-of-indian-pomegranates-to-usa/" },
  { label: "The Tribune: first sea shipments to Australia", url: "https://www.tribuneindia.com/news/business/apeda-facilitates-first-ever-sea-shipments-of-indian-pomegranates-to-australia/" },
  { label: "Agriculture Post: Apr 2024–Jan 2025 exports USD 59.76 M, +21%", url: "https://agriculturepost.com/allied-sectors/horticulture/pomegranate-export-apeda-facilitates-indias-first-commercial-trial-shipment-to-the-us-via-sea/" },
];

/* ---------- How Exora compares with other options (indicative, Sept 2026) ---------- */

export type OptionKey = "exora" | "fd" | "market" | "property";

export const compareOptions: { key: OptionKey; label: string; sub: string }[] = [
  { key: "exora", label: "Exora Orchards", sub: "Managed farmland" },
  { key: "fd", label: "Fixed deposit", sub: "Bank FD" },
  { key: "market", label: "Shares & mutual funds", sub: "Stock market" },
  { key: "property", label: "Property", sub: "Apartment or plot" },
];

export const compareRows: { label: string; values: Record<OptionKey, string>; exoraWins?: boolean }[] = [
  { label: "You own", values: { exora: "Farmland in your name", fd: "A bank deposit", market: "Shares or fund units", property: "A flat or plot" } },
  { label: "Proof of ownership", exoraWins: true, values: { exora: "Sale deed, passbook & khata in your name", fd: "Deposit receipt", market: "Demat or fund statement", property: "Sale deed" } },
  { label: "You earn from", values: { exora: "Every harvest", fd: "Interest", market: "Price rises", property: "Rent" } },
  { label: "Value can grow from", exoraWins: true, values: { exora: "Land value + harvest income", fd: "Fixed interest only", market: "Market price only", property: "Price + rent" } },
  { label: "Tax on income", exoraWins: true, values: { exora: "Tax-free*", fd: "Taxable", market: "Taxable", property: "Taxable" } },
  { label: "A real asset you can see", exoraWins: true, values: { exora: "Yes: land and ~300 trees an acre", fd: "No", market: "No", property: "Yes" } },
  { label: "Who does the work", exoraWins: true, values: { exora: "Our farm team", fd: "The bank", market: "You or a fund manager", property: "You, or tenants and upkeep" } },
  { label: "Visit and enjoy it", exoraWins: true, values: { exora: "Cottage stays, shareable with family", fd: "No", market: "No", property: "Only if you live in it" } },
];

export const compareNotes = [
  "* Qualifying agricultural income is exempt from income tax, but may affect the tax rate on your other income. Land-sale gains have separate tax rules. Confirm your position with a tax adviser.",
  "Farm income depends on the actual harvest and sales. Returns are not guaranteed; a severe year may pay nothing.",
];

export const compareSources = [
  { label: "SBI: term deposits", url: "https://sbi.co.in/web/interest-rates/deposit-rates/retail-domestic-term-deposits" },
  { label: "NSE Indices: Nifty 50 factsheet", url: "https://www.niftyindices.com/Factsheet/ind_nifty50.pdf" },
];
