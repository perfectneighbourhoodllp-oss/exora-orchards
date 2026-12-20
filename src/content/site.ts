/**
 * Single source of truth for brand facts, claims and contact details.
 * Every number shown on the site is read from here, so legal / pricing
 * changes are made in one place.
 */

export const site = {
  name: "Exora Orchards",
  shortName: "Exora",
  tagline: "Own it. Grow it. Live it.",
  description:
    "Own registered pomegranate farmland at Penukonda on NH-44. Land in your name, a fully managed Bhagwa orchard, a 70:30 harvest share and an eco-village stay.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.exoraorchards.com").replace(/\/$/, ""),
  locale: "en_IN",
  company: "Perfect Neighbourhood LLP",
  sisterProject: { name: "Exora Farms", detail: "managed date-palm project at Palasamudram, AP, 100% sold out" },

  contact: {
    phone: "+919379627377",
    phoneDisplay: "+91 93796 27377",
    whatsapp: "919379627377",
    email: "hello@exoraorchards.com", // TODO: confirm mailbox
    address: {
      street: "3A Srinidhi Envoy, 4th Cross, Banaswadi",
      city: "Bengaluru",
      region: "Karnataka",
      postalCode: "560043",
      country: "IN",
    },
    hours: "Mon–Sun, 9:30 am – 7:00 pm",
  },

  farm: {
    acres: 100,
    location: "Penukonda, Sri Sathya Sai district, Andhra Pradesh",
    // Site pin shared by the team (Google Maps).
    geo: { lat: 14.010147, lng: 77.503516 },
    mapsUrl: "https://maps.app.goo.gl/CUh4R9T878qgKVem6",
    crop: "Bhagwa pomegranate",
    plantsPerAcre: 300,
    firstHarvestYear: 2,
    fullBearingYear: 4,
    orchardLifeYears: 15,
    lockInYears: 5,
    profitShare: { owner: 70, operator: 30 },
  },

  /**
   * Headline claims. Keep them as projections, never "assured" or "dividend":
   * see Business Plan §9.2 (SEBI Act §11AA).
   */
  claims: {
    incomeRange: "10–15%",
    incomeLabel: "Projected annual farm income from Year 3",
    // 1.53 L base-case owner income ÷ all-in price → 15% at ₹10.2 L, 10% at ₹15.3 L
    founderCredential: "IIM-alumnus leadership",
    pomegranateExperienceYears: 15,
  },

  microbiologist: {
    name: "Mr S A Jelan",
    initials: "SJ",
    photo: "/images/team/sa-jelan.jpg",
    title: "Microbiologist · Soil & plant health",
    bio: "15 years working only on pomegranate farming, across Andhra Pradesh, Karnataka, Telangana, Gujarat and Rajasthan. Previously with Aries Agro Ltd and Coromandel International Ltd.",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/@pomofarming" },
      { label: "Instagram", href: "https://www.instagram.com/pomo_farming" },
    ],
  },

  team: [
    {
      initials: "SP",
      photo: "/images/team/sunil-pandey.jpg",
      name: "Sunil Pandey",
      role: "Co-Founder & CEO, Perfect Neighbourhood LLP",
      bio: "MBA. 12+ years in real estate. Leads land aggregation, due diligence and legal title.",
      links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/sunil-kumar-pandey-66751621/" }],
    },
    {
      initials: "AC",
      photo: "/images/team/arun-chaturvedi.jpg",
      name: "Arun Chaturvedi",
      role: "Chief Business Officer",
      bio: "IIM Mumbai alumnus and CEO of SoftPro India. 15+ years in business development. Owns commercial strategy and buyer tie-ups.",
      links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/chaturvediarun/" }],
    },
    {
      initials: "S",
      photo: "/images/team/sridhar.jpg",
      name: "Sridhar",
      role: "Farming Operations",
      bio: "10+ years in land development and pomegranate farming. Runs day-to-day work on the orchard.",
      links: [] as readonly { label: string; href: string }[],
    },
  ],

  /** Shared owner amenities. TODO: confirm phasing, usage terms and land-use conversion for the amenity parcel. */
  amenityGrid: [
    { icon: "arch", title: "Entrance arch" },
    { icon: "shield", title: "Security" },
    { icon: "club", title: "Club house" },
    { icon: "cottage", title: "Cottages" },
    { icon: "pool", title: "Swimming pool" },
    { icon: "biopool", title: "Bio pool" },
    { icon: "cup", title: "Cafeteria" },
    { icon: "play", title: "Children's play area" },
    { icon: "cricket", title: "Cricket turf & nets" },
    { icon: "volley", title: "Sand volleyball" },
    { icon: "dice", title: "Village board games" },
    { icon: "lotus", title: "Meditation area" },
    { icon: "palette", title: "Nature crafts" },
    { icon: "target", title: "Archery" },
    { icon: "fire", title: "Bonfire pit" },
    { icon: "tent", title: "Camping" },
  ],
  amenities: [
    {
      group: "Inside the eco-village",
      items: [
        { icon: "cottage", title: "Farm stays", body: "Stilt houses and cottages among the trees." },
        { icon: "cup", title: "Farm café", body: "Farm-fresh food and a place to unwind after a day outdoors." },
        { icon: "biopool", title: "Ponds and greens", body: "Water, shade and open lawns across the estate." },
        { icon: "milk", title: "Farm dairy", body: "Fresh milk from our own dairy. Feed and care for the cows with our team." },
        { icon: "learn", title: "Hands-on farm days", body: "Plant, prune and pick your own fruit with our team." },
        { icon: "play", title: "Kids' experiences", body: "A real farm school for children, away from screens." },
      ],
    },
  ],

  media: {
    heroVideo: "/media/hero-1080.mp4",
    heroVideoMobile: "/media/hero-vertical.mp4",
    poster: "/images/hero-poster.jpg",
    // Generated footage, not the Penukonda site. Caption removed at the owner's request; set text here to show it again.
    videoCaption: "" as string,
    uploadDate: "2026-11-22",
  },

  social: {
    instagram: "",
    youtube: "",
    facebook: "",
    linkedin: "",
  },
} as const;

export const nav = [
  { href: "/pomegranate", label: "Why pomegranate" },
  { href: "/location", label: "Location" },
  { href: "/faq", label: "FAQs" },
  { href: "/about", label: "About" },
] as const;

/** Shown in the mobile menu and footer, not the desktop header. */
export const navMore = [{ href: "/blog", label: "Blog" }] as const;

export const telHref = `tel:${site.contact.phone}`;
export const waHref = (text = "Hi, I'd like to know more about Exora Orchards.") =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;
