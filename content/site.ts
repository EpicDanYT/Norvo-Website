// ---------------------------------------------------------------
// EDIT THIS FILE to change any text or contact details.
// ---------------------------------------------------------------

export const site = {
  name: "Voltion",
  location: "Sydney",

  email: "daniel.ooi@voltion.com.au",
  phoneDisplay: "0484 776 050",
  phoneE164: "+61484776050",
  instagram: "https://www.instagram.com/voltionhq/",
  whatsapp: "https://wa.me/61484776050?text=Hi%20Daniel%2C%20I%20would%20like%20to%20ask%20about%20a%20website.",

  // Optional: paste a Web3Forms access key (free, 2 min at web3forms.com)
  // to make the contact form send real emails. Leave "" and the form
  // falls back to opening the visitor's own email app instead.
  formAccessKey: "25c78fb1-2737-4273-ba3c-ca2cb24fac7c",

  url: "https://www.voltion.com.au",

  headline: "Your customers are looking for you online",
  subhead: "Voltion builds websites for local businesses in Australia. Show people your menu, prices and hours, and make it easy to call, book or order.",
} as const;

export const promises = [
  {
    title: "Compatibility",
    body: "You get pages that fit phone, tablet and desktop screens. Customers can tap to call you, read your services and find your hours and location.",
  },
  {
    title: "Searchability",
    body: "Voltion writes a title and description for each page using your services and suburb. You also get help to set up your Google Business Profile so customers can find you on Maps.",
  },
  {
    title: "Communication",
    body: "Your contact form sends each message to your business email. Voltion tests it with you before the site goes live.",
  },
  {
    title: "Ownership",
    body: "Voltion will guide you through setting up and connecting your domain and publishing your website. You pay for your own domain and hosting, and you keep the website and its accounts.",
  },
];

export const steps = [
  {
    title: "Send an enquiry",
    body: "Describe your business and what you need the website to do. Send any logos, photos or brand files you want Voltion to use.",
  },
  {
    title: "A free 15 minute call",
    body: "We talk through your goals, pages and design. You get a quote on the same call, at no charge.",
  },
  {
    title: "Voltion builds the website",
    body: "The first version is usually ready within two to three weeks. Larger sites with more pages or features can take longer.",
  },
  {
    title: "A second call to review it",
    body: "Voltion shows you the website on a second call and we list your changes. You get three rounds in total, and you can send the second and third lists by message.",
  },
  {
    title: "Launch and handover",
    body: "Voltion helps you set up your domain, publishes the site and hands it over. You own the website and its accounts.",
  },
];

export const packages = [
  { name: "One page", price: "From A$500", body: "This suits a business that needs customers to find and contact it. One page holds your key details and ways to get in touch." },
  { name: "Up to five pages", price: "From A$900", body: "This gives you room for services, photos and a price list or menu. You can also include an enquiry form." },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/projects/", label: "Projects" },
  { href: "/contact/", label: "Contact" },
] as const;

export const about = {
  heading: "Hi, I'm Daniel\u00a0Ooi",
  intro: [
    "I run Voltion in Sydney. I design and build websites for local businesses, so customers can find you, see what you offer and get in touch.",
    "I came to Australia from Malaysia to study commerce, and I have a background in business analysis. That is why I start with how your business works and what your customers need, then design the website around it.",
    "The idea for Voltion came when I tried to book a table at a local restaurant. It had no website, no menu online and no easy way to reach it. I started Voltion so local businesses don't lose customers that way.",
    "When you work with me, I take your call, build your website and hand it over to you at launch.",
  ],
  belief: "Unclear messaging and poor presentation stop visitors from buying, even when the product or service is great.",
  why: "Through my work as a business analyst, I have also seen how quickly small businesses lose potential clients when their websites are outdated or confusing. I built Voltion to give local businesses fast, modern websites that are set up for Google, explain what you offer and make it easy to book or enquire.",
  story: {
    figure: "44%",
    body: "Nearly half of Australian small businesses do not have a website, according to auDA research.",
    source: "auDA, Digital Lives of Australians, 2026.",
  },
  stat: {
    figure: "72%",
    body: "Almost three in four Australian consumers say they will only buy online from a business that has a website. A website matters most if you want customers to order or pay online.",
    source: "auDA, Why .au?, 2026.",
  },
  points: [
    {
      title: "One point of contact",
      body: "The same person takes your call, builds your site and hands it over at launch. You can raise questions directly.",
    },
    {
      title: "Built around your business",
      body: "Voltion starts with what your business needs and what your customers look for. Those details guide the pages, layout and wording.",
    },
    {
      title: "Three rounds of changes",
      body: "You get three rounds of changes before launch. Send your changes as one list each round, and Voltion will update the design. Your site goes live once you approve it.",
    },
  ],
};

export const faq = [
  {
    q: "How much does a website cost?",
    a: "A one-page site starts from A$500, and a site of up to five pages starts from A$900. You agree a fixed quote on the free call before any work starts. You pay domain and hosting costs directly to the providers.",
  },
  {
    q: "How long does a project take?",
    a: "The first version is usually ready within two to three weeks of the first call. Larger or more complex sites can take longer, and Voltion confirms the timing once the scope is clear.",
  },
  {
    q: "What if I don't like the design?",
    a: "You get three rounds of changes before launch. List what you want changed on the review call, and send later lists by message.",
  },
  {
    q: "Do I need to know what I want already?",
    a: "A rough idea of your business and your goals is enough to start. Voltion asks questions on the call and turns your answers into a design.",
  },
  {
    q: "What happens after launch?",
    a: "You receive the website and its accounts. The Voltion fee is a one-off charge, and you pay domain and hosting costs directly to the providers.",
  },
];

export const advantages = [
  {
    title: "Credibility",
    body: "auDA found that 56% of Australian small businesses have a website, up from 49% a year earlier. A website helps you present your services alongside competitors who already have one.",
  },
  {
    title: "Trust",
    body: "Customers often look up a business before they get in touch. Your site can answer common questions about services, hours and location.",
  },
  {
    title: "Visibility",
    body: "A well-built website gives Google clear information about your business. Search rankings still depend on competition and other factors.",
  },
];

// Real client websites (shown above the demos on the Projects page)
export const clientWork = [
  {
    name: "Itek Itek",
    headline: "Itek Itek had no website. Now it has one in three languages.",
    summary: "This halal roast duck restaurant in Kuala Lumpur started from nothing online. Voltion planned, designed and built its first website.",
    points: [
      "Customers read the menu in English, Malay or Chinese",
      "An online ordering link on every screen size",
      "Corporate bento orders arrive through WhatsApp",
    ],
    kind: "Halal roast duck restaurant, KL Gateway Mall, Kuala Lumpur",
    body: "Voltion built this website for a JAKIM-certified halal roast duck restaurant in English, Malay and Chinese. Customers can read the menu, order online, arrange corporate bento orders through WhatsApp and find opening hours and directions.",
    tags: ["Restaurant", "3 languages", "Online ordering link", "WhatsApp orders"],
    feedback: "The Itek Itek team says the website is user friendly and interactive, and that it clearly tells the story of Itek Itek.",
    href: "https://www.itekitek.com",
    desktop: "/work/itek-itek-desktop.webp",
    mobile: "/work/itek-itek-mobile.webp",
    full: "/work/itek-itek-full.webp",
    glow: "#879681",
  },
];

export const work = [
  {
    name: "Brownview Landscaping",
    kind: "Landscape design & construction, Sydney",
    body: "This six-page demo helps a landscaping business collect quote requests. It includes a filterable project gallery, before-and-after sliders and a form that sends budget and timing details to the business.",
    tags: ["Trades", "6 pages", "Quote form", "Before/after gallery"],
    href: "https://brownview-demo.vercel.app",
    desktop: "/work/brownview-desktop.webp",
    mobile: "/work/brownview-mobile.webp",
    full: "/work/brownview-full.webp",
    glow: "#BC984E",
  },
  {
    name: "Ironbark Studio",
    kind: "Reformer Pilates & strength studio, Marrickville",
    body: "This five-page demo presents a small studio with capped classes, six-week training blocks and a two-week trial. It describes six class types and sends enquiries to the studio through Web3Forms.",
    tags: ["Boutique fitness", "5 pages", "Enquiry form", "Trial offer"],
    href: "https://ironbark-studio-demo.vercel.app",
    desktop: "/work/ironbark-desktop.webp",
    mobile: "/work/ironbark-mobile.webp",
    full: "/work/ironbark-full.webp",
    glow: "#C3C6BF",
  },
  {
    name: "Salon Mara",
    kind: "Boutique hair studio, Newtown",
    body: "This five-page demo suits a one-chair salon and includes a price list, photo gallery and booking enquiry form. The form sends each request to the salon through Web3Forms.",
    tags: ["Personal services", "5 pages", "Enquiry form", "Price list"],
    href: "https://salon-mara-demo.vercel.app",
    desktop: "/work/salon-mara-desktop.webp",
    mobile: "/work/salon-mara-mobile.webp",
    full: "/work/salon-mara-full.webp",
    glow: "#ECE6D9",
  },
];

// Home page: what customers ask, and how a website answers. The phone pictures are in components/Questions.tsx.
export const questions = [
  { ask: "Are you open on Sunday?", answer: "Your hours are easy to find, so customers don't have to call to check." },
  { ask: "What's on the menu, and how much is it?", answer: "Customers can see what you offer and what it costs before they visit." },
  { ask: "Where are you?", answer: "Your address and a map are one tap away from directions." },
] as const;

// Where the sample site tool leaves a visitor's business name for the contact form
export const IDEA_KEY = "voltion-idea";

// Choices for the "try a sample site" tool on the home page
export const sampleTypes = [
  { id: "cafe", name: "Café", sample: "Corner Café", line: "Good coffee, close to home", action: "See the menu", items: ["Breakfast", "Coffee", "Catering"] },
  { id: "restaurant", name: "Restaurant", sample: "Family Kitchen", line: "Dinner is ready when you are", action: "Book a table", items: ["Menu", "Bookings", "Functions"] },
  { id: "bakery", name: "Bakery", sample: "Morning Bakehouse", line: "Baked fresh every morning", action: "Order a cake", items: ["Bread", "Pastries", "Cakes"] },
  { id: "trades", name: "Trades", sample: "Smith Plumbing", line: "Fixed properly the first time", action: "Get a quote", items: ["Repairs", "Installs", "Our work"] },
  { id: "garden", name: "Landscaping", sample: "Greenside Gardens", line: "A garden you will want to use", action: "Get a quote", items: ["Design", "Paving", "Planting"] },
  { id: "cleaning", name: "Cleaning", sample: "Bright Cleaning", line: "Come home to a clean house", action: "Book a clean", items: ["Homes", "Offices", "End of lease"] },
  { id: "mechanic", name: "Mechanic", sample: "Station Road Motors", line: "Your car, back on the road", action: "Book a service", items: ["Servicing", "Brakes", "Tyres"] },
  { id: "salon", name: "Hair salon", sample: "Studio Hair", line: "Hair that suits your week", action: "Book now", items: ["Cuts", "Colour", "Prices"] },
  { id: "beauty", name: "Beauty and spa", sample: "Stillwater Spa", line: "An hour just for you", action: "Book a visit", items: ["Facials", "Massage", "Gift cards"] },
  { id: "fitness", name: "Fitness", sample: "Local Strength", line: "Train with people who know you", action: "Book a class", items: ["Timetable", "Classes", "Coaches"] },
  { id: "clinic", name: "Health clinic", sample: "Parkside Health", line: "Care close to where you live", action: "Book a visit", items: ["Services", "Our team", "Fees"] },
  { id: "pets", name: "Pet care", sample: "Happy Paws", line: "Your pet is in good hands", action: "Book a groom", items: ["Grooming", "Daycare", "Walks"] },
  { id: "shop", name: "Shop", sample: "Little Street Store", line: "Gifts you will want to keep", action: "Shop now", items: ["New in", "Homewares", "Gifts"] },
  { id: "tutor", name: "Tutoring", sample: "Bright Minds", line: "Lessons that make sense", action: "Book a lesson", items: ["Maths", "English", "Exam help"] },
  { id: "photo", name: "Photography", sample: "Golden Hour Photos", line: "Photos that feel like you", action: "See the photos", items: ["Weddings", "Families", "Prices"] },
  { id: "accounts", name: "Accounting", sample: "Clear Books", line: "Tax time without the stress", action: "Book a call", items: ["Tax returns", "Bookkeeping", "Advice"] },
] as const;

// "One page" becomes "one-page", for links such as /contact/?package=one-page
export const packageSlug = (name: string) => name.toLowerCase().replace(/ /g, "-");
