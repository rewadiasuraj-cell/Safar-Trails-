/**
 * Per-route SEO resolution.
 *
 * Audit finding #1 was that all 32 URLs shipped the same <title>, the same
 * meta description and - worst of all - the same canonical
 * (https://safartrails.co.in/). A canonical pointing at the homepage tells
 * Google every destination and guide page *is* the homepage, which is why none
 * of them could rank for their own keyword.
 *
 * resolveRouteSeo() is the single resolver used by both runtimes:
 *   - the browser, via the <Seo> component mounted in App.tsx
 *   - the build, via scripts/prerender.ts, which writes the same tags into
 *     static HTML so crawlers never depend on JavaScript
 */

import { destinationsData } from '../../data/destinationsData';
import { EX_DELHI_PAGES, ExDelhiPageConfig } from '../../data/exDelhiPagesData';
import { guidesData } from '../../data/guidesData';
import { packagesData } from '../../data/packagesData';
import { generalFaqs } from '../../data/reviewsAndTrustData';
import { Destination, Package, TravelGuide } from '../../types';
import { DEFAULT_OG_IMAGE, absoluteUrl } from './siteConfig';
import {
  breadcrumbSchema,
  buildGraph,
  faqSchema,
  guideArticleSchema,
  itemListSchema,
  JsonLd,
  touristDestinationSchema,
  touristTripSchema,
  taxiServiceSchema,
  travelAgencySchema,
  webSiteSchema,
} from './structuredData';
import { fitDescription, fitTitle } from './textUtils';

export interface ContentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface RouteSeo {
  /** Canonical path, always with a leading slash and no trailing slash (except '/'). */
  path: string;
  title: string;
  description: string;
  canonical: string;
  keywords?: string;
  ogImage: string;
  ogType: 'website' | 'article';
  robots: string;
  /** Serialised @graph, ready to drop into a ld+json script tag. */
  jsonLd: string;
  /** The single H1 the page must render. */
  h1: string;
  /** Lead paragraph, reused as the prerendered intro. */
  intro: string;
  /** Body content emitted into the prerendered HTML so crawlers see real text. */
  sections: ContentSection[];
  faqs: { question: string; answer: string }[];
  /** Internal links emitted into the prerendered HTML for crawl paths. */
  relatedLinks: { label: string; href: string }[];
  /** Sitemap hints. */
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly';
}

const INDEX_FOLLOW = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX = 'noindex, follow';

const HOME_CRUMB = { name: 'Home', path: '/' };

function organizationGraph(extra: (JsonLd | null)[] = []): string {
  return buildGraph([travelAgencySchema(), webSiteSchema(), ...extra]);
}

/* ------------------------------------------------------------------ *
 * Static pages
 * ------------------------------------------------------------------ */

interface StaticPageSpec {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  h1: string;
  intro: string;
  sections?: ContentSection[];
  faqs?: { question: string; answer: string }[];
  extraSchema?: () => (JsonLd | null)[];
  priority: number;
  changefreq: RouteSeo['changefreq'];
  robots?: string;
  relatedLinks?: { label: string; href: string }[];
}

const topDestinationLinks = () =>
  destinationsData.map((destination) => ({
    label: `${destination.name} tour packages`,
    href: `/destinations/${destination.slug}`,
  }));

const allPackageLinks = () =>
  packagesData.map((pkg) => ({
    label: `${pkg.title} — ${pkg.durationNights}N/${pkg.durationDays}D`,
    href: `/tour-packages/${pkg.slug}`,
  }));

const allGuideLinks = () =>
  guidesData.map((guide) => ({
    label: guide.title,
    href: `/guides/${guide.slug}`,
  }));

/**
 * The links every prerendered page carries, regardless of what it is about.
 *
 * Without this the prerendered HTML has no site navigation at all - the header
 * and footer are React, so a crawler only sees them on the second, slower
 * JavaScript pass. That left the homepage, /about-us and /contact-us with zero
 * inbound internal links in the crawlable HTML, and every other page reachable
 * only through whatever its own related list happened to mention.
 *
 * Internal links are the main crawl-priority signal a site owner controls, and
 * "Discovered - currently not indexed" is what Google reports when it knows a
 * URL from the sitemap but has no reason to prioritise fetching it.
 */
const SITE_NAV_LINKS = [
  { label: 'Safar Trails home', href: '/' },
  { label: 'All India destinations', href: '/destinations' },
  { label: 'All holiday packages', href: '/packages' },
  { label: 'Winter & snow tour packages', href: '/winter-tour-packages' },
  { label: 'Kashmir tour packages from Delhi', href: '/kashmir-tour-packages-from-delhi' },
  { label: 'Manali tour packages from Delhi', href: '/manali-tour-packages-from-delhi' },
  { label: 'Auli tour packages from Delhi', href: '/auli-tour-packages-from-delhi' },
  { label: 'Chardham Yatra packages from Delhi', href: '/chardham-yatra-packages-from-delhi' },
  { label: 'Dubai tour packages from Delhi', href: '/dubai-tour-packages-from-delhi' },
  { label: 'Manali Snow & Atal Tunnel 4D/3N package', href: '/tour-packages/manali-snow-atal-tunnel-sissu-winter-package-4d3n' },
  { label: 'Kashmir Winter Snow & Gulmarg 5D/4N package', href: '/tour-packages/kashmir-winter-snow-gulmarg-holiday-5d4n' },
  { label: 'Honeymoon tour packages', href: '/honeymoon-packages' },
  { label: 'Family holiday packages', href: '/family-tour-packages' },
  { label: 'Weekend getaways from Delhi', href: '/weekend-getaways' },
  { label: 'Spiritual & yatra packages', href: '/spiritual-yatra-packages' },
  { label: 'International tour packages', href: '/international-tour-packages' },
  { label: 'Domestic & international flight booking Delhi', href: '/flight-booking' },
  { label: 'Outstation cab & taxi service Delhi', href: '/cab-service' },
  { label: 'Instant cab & tempo fare calculator', href: '/cab-fare-calculator' },
  { label: 'Tempo traveller rental Delhi', href: '/tempo-traveller' },
  { label: 'Same-day & local sightseeing tours', href: '/sightseeing-tours' },
  { label: 'Delhi to Khatu Shyam & Salasar cab guide', href: '/guides/delhi-to-khatu-shyam-ji-salasar-balaji-tour-package-cab-cost' },
  { label: 'Delhi to Kainchi Dham Neem Karoli Baba guide', href: '/guides/delhi-to-kainchi-dham-neem-karoli-baba-nainital-cab-cost' },
  { label: 'India travel guides', href: '/guides' },
  { label: 'Plan a trip with Safar AI Trip Planner', href: '/ai-planner' },
  { label: 'About Safar Trails', href: '/about-us' },
  { label: 'Contact Safar Trails', href: '/contact-us' },
];

/** Related links for a page, plus site nav, minus any link back to itself. */
function withSiteNav(
  path: string,
  links: { label: string; href: string }[],
): { label: string; href: string }[] {
  const seen = new Set([path]);
  return [...links, ...SITE_NAV_LINKS].filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

const STATIC_PAGES: StaticPageSpec[] = [
  {
    path: '/',
    title: 'Safar Trails – Custom India Tour Packages & AI Trip Planner',
    description:
      'Safar Trails (safartrails.co.in) — India\'s trusted travel agency for custom Kashmir, Manali, Rajasthan & Kerala tour packages from ₹7,500. Get a free quote!',
    keywords:
      'Safar Trails, SafarTrails, India tour packages, winter tour packages in India, snow package holidays, holiday packages India, tour and travel agency Delhi NCR, Manali snow package, Delhi Agra Jaipur tour package, Chardham Yatra package 2027, honeymoon packages India, family tour packages, weekend getaways from Delhi, Kainchi Dham cab fare, Khatu Shyam Salasar tour package, tempo traveller on rent in Delhi, Force Urbania rental Delhi, outstation cab service Delhi, Innova Crysta per km rate in Delhi, flight and train ticket booking Delhi, Kashmir Manali Rajasthan Kerala Goa packages',
    h1: 'Safar Trails — Custom India Tour Packages & AI Trip Planner',
    intro:
      'Safar Trails builds hand-planned holiday packages across India — Kashmir houseboats, Kerala backwaters, Himachal road trips, Rajasthan forts, Andaman beaches and the Chardham Yatra. Every itinerary starts from your dates, budget and travel style, is checked by a destination specialist, and comes with verified stays, trained drivers and 24x7 on-trip support. Travel with Trust.',
    sections: [
      {
        heading: 'Why travellers book with Safar Trails',
        bullets: [
          'Hand-planned itineraries — an AI first draft in minutes, refined by a destination specialist before it reaches you.',
          'Transparent pricing with inclusions and exclusions written out in full, so there are no surprises at check-in.',
          'Verified hotels, houseboats and homestays, plus trained local drivers on every route.',
          '24x7 on-trip support on WhatsApp, with an average response time under three minutes.',
          'Visa assistance, air ticketing and airport transfers arranged alongside the trip itself.',
        ],
      },
      // A "Popular travel styles" block sat here. Its counterpart section was
      // removed from the homepage, and prerendered text with nothing rendering
      // it is text only a crawler sees. The styles themselves are still marked
      // up per package, via tripType.
      {
        heading: 'Where we plan trips',
        paragraphs: [
          'Each destination below has its own guide covering the best season to travel, realistic costs, where to stay and how to get there — plus ready itineraries you can customise.',
        ],
        bullets: destinationsData.map(
          (destination) =>
            `${destination.name} (${destination.state}) — ${destination.tagline}. From ₹${destination.startingPrice.toLocaleString('en-IN')} per person, ideal for ${destination.idealDays}.`,
        ),
      },
      {
        heading: 'Complete tour, cab, tempo traveller & ticket booking services',
        bullets: [
          'Custom India & International Holiday Packages — Honeymoon, Family, Weekend Getaways & Spiritual Yatras from ₹7,499.',
          'Outstation Cab & Taxi Service from Delhi NCR — AC Sedan (₹11/km), Maruti Ertiga (₹14/km), Toyota Innova Crysta (₹18/km) & IGI Airport pickups.',
          'Tempo Traveller & Force Urbania Rental — 9, 12, 17, 20 & 26-seater AC Tempo Travellers (₹22–₹34/km) for group tours, Chardham & weddings.',
          'Flight, Train & Volvo Ticket Assistance — Domestic/international air tickets, Vande Bharat / IRCTC train planning & Delhi–Manali/Shimla Volvo bus tickets bundled with hotel + cab.',
        ],
      },
      {
        heading: 'How booking with Safar Trails works',
        bullets: [
          'Share your destination, dates, group size and budget — by form, call or WhatsApp.',
          'Receive a custom day-wise itinerary with itemised pricing, usually within 30 minutes.',
          'Revise it as many times as you need; nothing is locked until you confirm.',
          'Pay a booking advance, receive confirmed hotel and transport vouchers.',
          'Travel with a specialist reachable on WhatsApp for the whole trip.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the official website and contact number of Safar Trails India?',
        answer:
          'The official website of Safar Trails (New Delhi, India) is https://safartrails.co.in. We are a GST-registered Indian travel agency (GSTIN: 07DDIPR8156Q2ZG) located at Pillar No. 786, Dwarka Mod, New Delhi 110059, reachable 24x7 on Call & WhatsApp at +91 80766 65782.',
      },
      ...generalFaqs,
    ],
    extraSchema: () => [
      itemListSchema(
        'Popular India & International Tour Destinations',
        destinationsData.slice(0, 12).map((destination) => ({
          name: `${destination.name} Tour Packages`,
          url: `/destinations/${destination.slug}`,
        })),
      ),
    ],
    priority: 1.0,
    changefreq: 'daily',
  },
  {
    path: '/destinations',
    title: 'India & Global Tour Packages by Destination | Safar Trails',
    description:
      'Browse 23+ Safar Trails destinations from ₹7,500 — Kashmir, Kerala, Goa, Rajasthan, Himachal, Spiti, Sikkim, Dubai, Bali, Thailand & Vietnam.',
    keywords:
      'India travel destinations, Kashmir Rajasthan Himachal Kerala Goa Ladakh Spiti, international holiday destinations from India, Safar Trails destinations',
    h1: 'India & International Destinations',
    intro:
      'Every Safar Trails destination page carries practical detail: when to go, what a trip actually costs, visa & permit rules, where to stay, how to reach, and customisable packages.',
    sections: [
      {
        heading: 'Explore India & international holiday destinations',
        paragraphs: [
          'Compare season-wise weather, realistic per-person budgets, hotel tiers, and private cab or flight connectivity across 23+ hand-picked destinations.',
        ],
        bullets: destinationsData.map(
          (destination) =>
            `${destination.name} (${destination.state}) — ${destination.tagline}. Starting ₹${destination.startingPrice.toLocaleString('en-IN')}/person (${destination.idealDays}, best time: ${destination.bestTime}).`,
        ),
      },
    ],
    faqs: [
      {
        question: 'Which India destinations are best for winter snowfall in December–February?',
        answer:
          'Kashmir (Gulmarg & Pahalgam), Manali (Solang Valley & Atal Tunnel Sissu), Auli, Shimla-Kufri, and North Sikkim offer the best winter snow experiences.',
      },
      {
        question: 'Do Safar Trails destination packages include private cabs and verified stays?',
        answer:
          'Yes. Every itinerary includes verified 3★, 4★ or 5★ stays, private AC cabs or Tempo Travellers, transparent tax-inclusive pricing, and 24x7 WhatsApp support.',
      },
      {
        question: 'Can I combine two nearby destinations in one custom itinerary?',
        answer:
          'Yes — popular combinations include Shimla + Manali, Jaipur + Udaipur + Jaisalmer, Haridwar + Rishikesh + Mussoorie, and Kainchi Dham + Nainital + Jim Corbett.',
      },
    ],
    relatedLinks: topDestinationLinks(),
    extraSchema: () => [
      itemListSchema(
        'All Safar Trails Destinations',
        destinationsData.map((destination) => ({
          name: `${destination.name} Tour Packages`,
          url: `/destinations/${destination.slug}`,
        })),
      ),
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/packages',
    title: 'India Tour Packages 2027 (From ₹4,999) | Safar Trails',
    description:
      'Compare 53+ custom India & global holiday packages from ₹4,999 with private cabs, verified stays & 4.8★ Google rating. Get a custom quote on WhatsApp!',
    keywords:
      'India holiday packages, India tour packages, honeymoon packages India, family tour packages, weekend getaways from Delhi, Chardham Yatra package, Safar Trails packages',
    h1: 'India & Global Holiday Packages',
    intro:
      'Browse 53+ hand-planned holiday packages across India and abroad — Kashmir, Manali, Rajasthan, Kerala, Uttarakhand, Goa, Andaman, Dubai, Bali, Thailand and Vietnam. Day counts, hotel categories, transport and add-ons can all be adjusted to your dates.',
    sections: [
      {
        heading: 'Browse tour packages by travel theme',
        bullets: [
          'Honeymoon Packages: Kashmir houseboats, Bali villas, Kerala backwaters, Goa & Andaman beaches.',
          'Family Tour Packages: Rajasthan heritage forts, Jim Corbett safari, Himachal & Amritsar.',
          'Weekend Getaways from Delhi: Kainchi Dham, Nainital, Jim Corbett, Shimla, Mathura-Agra & Khatu Shyam.',
          'Spiritual & Yatra Packages: Chardham Yatra, Varanasi-Ayodhya, Kainchi Dham & Khatu Shyam-Salasar.',
          'International Holiday Packages: Dubai, Bali, Thailand & Vietnam with visa & airport transfer support.',
        ],
      },
      {
        heading: 'Top-selling tour package price comparison',
        bullets: packagesData.slice(0, 12).map(
          (pkg) =>
            `${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N) — Starting ₹${pkg.startingPrice.toLocaleString('en-IN')}/person (${pkg.hotelCategory}, ${pkg.season}).`,
        ),
      },
    ],
    faqs: [
      {
        question: 'Can I customise hotel category, trip duration or pickup city in any Safar Trails package?',
        answer:
          'Yes! Every package on Safar Trails is 100% customisable — you can upgrade from 3★ to 4★/5★ hotels, add extra nights, or choose Sedan, Innova Crysta or Tempo Traveller.',
      },
      {
        question: 'Are taxes, tolls and driver allowance included in package prices?',
        answer:
          'Yes, Safar Trails prices include GST and clearly list all highway tolls, parking, state entry taxes, and driver allowance in the written quote.',
      },
    ],
    relatedLinks: [
      { label: 'Honeymoon Tour Packages', href: '/honeymoon-packages' },
      { label: 'Family Holiday Packages', href: '/family-tour-packages' },
      { label: 'Weekend Getaways from Delhi', href: '/weekend-getaways' },
      { label: 'Spiritual & Yatra Packages', href: '/spiritual-yatra-packages' },
      { label: 'International Tour Packages', href: '/international-tour-packages' },
      ...allPackageLinks(),
    ],
    extraSchema: () => [
      itemListSchema(
        'All Safar Trails Holiday Packages',
        packagesData.map((pkg) => ({
          name: pkg.title,
          url: `/tour-packages/${pkg.slug}`,
        })),
      ),
    ],
    priority: 0.95,
    changefreq: 'weekly',
  },
  {
    path: '/ai-planner',
    title: 'Safar AI Trip Planner – Free India Itinerary Builder',
    description:
      'Plan your India holiday in 60 seconds with Safar AI Trip Planner. Free day-wise itineraries, real cab & hotel budgets, refined by Safar Trails experts.',
    keywords:
      'safar trip planner, safar ai trip planner, safar ai, safar ai travel website, free AI trip planner India, custom India itinerary builder, AI travel planner India, Safar Trails',
    h1: 'Safar AI Trip Planner — Free Custom India Itinerary Builder',
    intro:
      'Describe the trip you want in plain language — "5 days in Kashmir in January for a couple, heated stays" or "3D/2N Delhi to Kainchi Dham & Nainital by Innova" — and the Safar AI Trip Planner builds a realistic day-by-day itinerary with stays, highway drive times, and honest tax-inclusive budgets. A Safar Trails specialist then refines it on WhatsApp before you book.',
    sections: [
      {
        heading: 'How the Safar AI Trip Planner works',
        bullets: [
          'Step 1 — Enter your destination, travel dates, starting city, group size, and budget tier.',
          'Step 2 — Safar AI drafts a complete day-wise itinerary with sightseeing order, realistic highway hours, and stay categories.',
          'Step 3 — Compare private cab, Tempo Traveller, Volvo, or flight + hotel cost estimates in INR.',
          'Step 4 — Click to refine with a New Delhi destination specialist on WhatsApp (+91 80766 65782) for confirmed vouchers.',
        ],
      },
      {
        heading: 'Popular trips people plan with Safar AI',
        bullets: [
          'Winter Snow & Honeymoon Circuits: Kashmir (Srinagar–Gulmarg–Pahalgam), Manali–Solang–Atal Tunnel, and Auli.',
          'Spiritual & Pilgrimage Yatras from Delhi: Khatu Shyam Ji & Salasar Balaji, Kainchi Dham (Neem Karoli Baba), Vaishno Devi, Ayodhya–Varanasi, and Chardham.',
          'Family & Heritage Holidays: Golden Triangle (Delhi–Agra–Jaipur), Udaipur–Jaisalmer desert camps, Kerala backwaters, Goa, and Andaman.',
          'International Getaways from India: Dubai, Bali, Thailand, and Vietnam with visa and airport transfer planning.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is the Safar AI Trip Planner completely free to use?',
        answer:
          'Yes. You can generate unlimited custom day-wise India and international itineraries with estimated budgets for free — no login or payment card required.',
      },
      {
        question: 'How accurate are the hotel and cab prices shown by Safar AI?',
        answer:
          'Budgets are calibrated against current 2027 Indian hotel tariffs and real per-km cab rates from Delhi NCR (Sedan ₹11/km, Innova Crysta ₹18/km, Tempo Traveller ₹22–₹26/km), and verified by a human specialist before booking.',
      },
      {
        question: 'Can I book the exact itinerary generated by Safar AI Trip Planner?',
        answer:
          'Yes. Share your generated plan on WhatsApp or via the quote button and a Safar Trails specialist will send a confirmed, GST-inclusive quote with verified hotels and private cab within 30 minutes.',
      },
      {
        question: 'Does Safar AI plan road trips, pilgrimage yatras, and group tours?',
        answer:
          'Yes — it handles couple honeymoons, family road trips, senior-friendly spiritual circuits (Khatu Shyam, Kainchi Dham, Chardham), and 12–26 seater Tempo Traveller group itineraries.',
      },
    ],
    priority: 0.95,
    changefreq: 'weekly',
  },
  {
    path: '/guides',
    title: 'India Travel Guides – Costs, Seasons & Tips | Safar Trails',
    description:
      'Season-by-season India travel guides, realistic trip cost breakdowns and itineraries for Kashmir, Kerala, Goa, Rajasthan, Himachal & Northeast.',
    keywords:
      'India travel guides, Delhi to Manali distance cost, Delhi to Kainchi Dham cab fare, Delhi to Khatu Shyam distance, Kashmir trip cost guide, Rajasthan road trip guide',
    h1: 'India Travel Guides — Routes, Distances & Cab Cost Breakdowns',
    intro:
      'Written by the Safar Trails specialists who plan these routes every week: exact highway distances, best months to visit, darshan timings, realistic 2027 cab and hotel costs, and practical tips for families and first-timers.',
    sections: [
      {
        heading: 'Most-read route, pilgrimage & winter travel guides',
        bullets: [
          'Pilgrimage & Temple Circuits from Delhi: Khatu Shyam Ji & Salasar Balaji (275 km), Kainchi Dham Neem Karoli Baba (320 km), Vaishno Devi Katra, Ayodhya–Varanasi & Chardham Yatra.',
          'Winter & Snowfall Planning (2027): Best snowfall destinations in India, Gulmarg snow guide, Manali Atal Tunnel & Sissu winter road trips, and Shimla–Kufri snow itineraries.',
          'Ex-Delhi, Mumbai & Bangalore Cost Guides: Compare flights, trains, Volvo buses, and private AC cabs with transparent per-km calculations.',
          'Group & Family Budgeting (2/4/6/12 Pax): Every flagship Safar Trails guide compares couple, 4-person family, 6-person Innova Crysta, and 12-seater Tempo Traveller per-person costs.',
        ],
      },
      {
        heading: 'How Safar Trails verifies every travel guide',
        paragraphs: [
          'Unlike generic travel blogs, every distance, toll estimate, darshan timing, and hotel range is verified by our New Delhi operations desk (Dwarka Mod, GSTIN 07DDIPR8156Q2ZG) based on active weekly departures across North India, Rajasthan, Himachal, Uttarakhand, Kashmir, and Kerala.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are the cab fares and package costs in Safar Trails guides up to date for 2027?',
        answer:
          'Yes. Every route guide is updated with current highway tolls, seasonal hotel ranges, and real per-km rates for AC Sedan, Innova Crysta, and Tempo Traveller rentals.',
      },
      {
        question: 'Do your pilgrimage guides cover darshan timings and senior-citizen tips?',
        answer:
          'Yes — our Khatu Shyam Ji, Kainchi Dham, Vaishno Devi, Ayodhya, and Chardham guides include darshan slots, crowd-avoidance windows, and comfortable overnight stopovers.',
      },
    ],
    relatedLinks: allGuideLinks(),
    extraSchema: () => [
      itemListSchema(
        'Safar Trails India Route & Travel Guides',
        guidesData.map((guide) => ({
          name: guide.title,
          url: `/guides/${guide.slug}`,
        })),
      ),
    ],
    priority: 0.8,
    changefreq: 'weekly',
  },
  {
    path: '/about-us',
    title: 'Safar Trails – Official India Travel Agency (New Delhi)',
    description:
      'About Safar Trails: New Delhi travel agency crafting hand-planned India & global tours with verified stays, transparent pricing and 24x7 WhatsApp support.',
    h1: 'About Safar Trails — Travel with Trust',
    intro:
      'Safar Trails is a GST-registered New Delhi travel agency (GSTIN: 07DDIPR8156Q2ZG) planning custom holidays across India and abroad. "Travel with Trust" means written inclusions and exclusions, hotels we have actually verified, trained drivers we know by name, and a human reachable on WhatsApp for the entire length of your trip.',
    sections: [
      {
        heading: 'What Travel with Trust means in practice',
        bullets: [
          'Transparent pricing — every inclusion, exclusion, and tax is written down before you pay.',
          'Verified stays — we check hotels, houseboats and homestays rather than reselling blind inventory.',
          'Trained local drivers and guides on every route, briefed on your specific itinerary.',
          '24x7 on-trip support on WhatsApp (+91 80766 65782), with an average response time under three minutes.',
          'GST-invoiced bookings for families, couples, pilgrimage groups, and corporate teams.',
        ],
      },
      {
        heading: 'Registered New Delhi office & verification',
        paragraphs: [
          'Office Address: First Floor, Plot No. 02, Pillar No. 786, Jai Bharat Enclave, Bhagwati Garden, Dwarka Mod, New Delhi 110059.',
          'Verified GSTIN: 07DDIPR8156Q2ZG | Phone & WhatsApp: +91 80766 65782 | Email: info@safartrails.co.in.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the official website of Safar Trails in India?',
        answer:
          'Safar Trails India’s official website is https://safartrails.co.in (GSTIN: 07DDIPR8156Q2ZG, Dwarka Mod, New Delhi 110059, official phone & WhatsApp +91 80766 65782).',
      },
      {
        question: 'Is Safar Trails a registered travel agency in India?',
        answer:
          'Yes. Safar Trails is a GST-registered travel agency (GSTIN: 07DDIPR8156Q2ZG) operating from Dwarka Mod, New Delhi 110059, with verified profiles on Google Business Profile, Tripadvisor, Justdial, Trustpilot, and IndiaMART.',
      },
      {
        question: 'What services does Safar Trails provide?',
        answer:
          'We arrange custom India and international tour packages, domestic and international flight tickets (including 9+ passenger group fares), outstation AC cabs (Sedan, Ertiga, Innova Crysta), and 9–26 seater Tempo Traveller & Force Urbania rentals.',
      },
    ],
    priority: 0.7,
    changefreq: 'monthly',
  },
  {
    path: '/contact-us',
    title: 'Contact Safar Trails – Free Itinerary in 30 Mins',
    description:
      'Talk to a Safar Trails destination specialist. Call, WhatsApp or send your dates and get a custom India itinerary with pricing back within 30 minutes.',
    h1: 'Contact Safar Trails — Call, WhatsApp or Visit Our Delhi Desk',
    intro:
      'Send your destination, travel dates and group size and a destination specialist will come back with a custom itinerary and transparent pricing — usually within 30 minutes during working hours.',
    sections: [
      {
        heading: 'Direct phone, WhatsApp & New Delhi office details',
        bullets: [
          'Call / 24x7 WhatsApp Support: +91 80766 65782',
          'Official Email: info@safartrails.co.in',
          'Office Address: First Floor, Plot No. 02, Pillar No. 786, Jai Bharat Enclave, Bhagwati Garden, Dwarka Mod, New Delhi 110059',
          'Verified GSTIN: 07DDIPR8156Q2ZG — GST invoices available on all tour, cab & flight bookings',
        ],
      },
      {
        heading: 'How fast do we send custom quotes?',
        paragraphs: [
          'Most outstation cab quotes (Delhi to Kainchi Dham, Khatu Shyam Ji, Agra, Jaipur, Manali, Shimla) are shared within 10–15 minutes on WhatsApp. Multi-day custom holiday itineraries with hotel options are delivered within 30 minutes.',
        ],
      },
      {
        heading: 'Delhi NCR Pickup & Service Coverage',
        bullets: [
          'Doorstep cab & Tempo Traveller pickup across Dwarka, Janakpuri, Uttam Nagar, Vikaspuri, Rajouri Garden, Rohini, South Delhi, and Central Delhi.',
          '24x7 pickup and drop at IGI Airport Terminals 1, 2 & 3, New Delhi Railway Station, and Gurugram, Noida, Ghaziabad & Faridabad.',
          'Transparent written quotes with zero hidden charges, verified hotel vouchers, and dedicated on-trip WhatsApp concierge.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How can I get the fastest custom tour or cab quote from Safar Trails?',
        answer:
          'Call or WhatsApp +91 80766 65782 with your pickup city, destination, travel dates, and number of travellers. Our Delhi desk responds within 15–30 minutes with an itemised quote.',
      },
      {
        question: 'Can I visit the Safar Trails office in New Delhi before booking?',
        answer:
          'Yes, you are welcome to visit our office near Pillar No. 786, Dwarka Mod, New Delhi 110059, or schedule a video/phone consultation with a destination specialist.',
      },
    ],
    priority: 0.7,
    changefreq: 'monthly',
  },
  {
    path: '/winter-tour-packages',
    title: 'Winter Tour Packages India 2027 – Snow Trips from ₹8,999',
    description:
      'Book winter tour packages in India & snow package holidays for Manali Atal Tunnel, Kashmir Gulmarg, Auli, Shimla, Jaisalmer & Goa from ₹8,999. Heated stays & cabs.',
    keywords:
      'winter tour packages in India, winter tour packages, snow package holidays, winter holiday packages, winter snow package holidays, winter weekend trips, winter group tour packages, winter special tour packages, Manali snow tour package from Delhi, Kashmir winter snowfall package, Auli winter skiing package',
    h1: 'Winter Tour Packages in India & Snow Package Holidays (2027)',
    intro:
      'Compare curated winter tour packages in India and snow package holidays for December–March: Manali Snow, Atal Tunnel & Sissu from Delhi, Kashmir Gulmarg & heated Dal Lake houseboats, Auli skiing, plus warm winter escapes in Jaisalmer desert camps, Goa & Kerala — starting ₹8,999 per person with heated stays, private cabs and 24x7 WhatsApp support.',
    sections: [
      {
        heading: 'Top winter snow & holiday packages in India (2027)',
        bullets: packagesData
          .filter(
            (pkg) =>
              /winter|december|january|february|snow/i.test(pkg.season) ||
              [
                'kashmir-winter-snow-gulmarg-holiday-5d4n',
                'manali-snow-atal-tunnel-sissu-winter-package-4d3n',
                'jaisalmer-jodhpur-winter-desert-camp-tour-4d3n',
                'goa-christmas-new-year-winter-escape-4d3n',
                'auli-himalayan-retreat',
              ].includes(pkg.slug),
          )
          .map(
            (pkg) =>
              `${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N) — Starting ₹${pkg.startingPrice.toLocaleString('en-IN')}/person (${pkg.hotelCategory}, ${pkg.startingCity}).`,
          ),
      },
      {
        heading: 'Best snowfall vs warm winter escapes from Delhi & Mumbai',
        bullets: [
          'Manali Snow, Atal Tunnel & Sissu (4D/3N from ₹8,999): Solang Valley snow play, Atal Tunnel drive to frozen Sissu Waterfall, heated 3★ hotel, Volvo or private cab.',
          'Kashmir Winter Snow & Gulmarg Holiday (5D/4N): Heated Dal Lake houseboat, Gulmarg Gondola snow slopes, Pahalgam pine valleys & private cab.',
          'Auli Himalayan Snow & Skiing Retreat: Cable car views of Nanda Devi, beginner skiing slopes & cosy heated stays.',
          'Warm Winter Escapes (Jaisalmer, Goa & Kerala): Thar Desert luxury camps, beachside Christmas/New Year breaks & backwater houseboats.',
          'Group, Couple & Family Options: Customised private Innova Crysta, 12/17-seater Tempo Traveller, or Volvo + hotel winter packages.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which are the best winter snowfall destinations in India for December–February?',
        answer:
          'Gulmarg (Kashmir), Auli (Uttarakhand), Solang & Sissu via Atal Tunnel (Manali), Shimla-Kufri, and Tsomgo Lake (Sikkim) offer the most reliable winter snowfall.',
      },
      {
        question: 'How much do winter tour packages in India cost from Delhi or Mumbai?',
        answer:
          'Safar Trails winter snow packages start at ₹8,999 per person for a 4D/3N Manali Snow & Atal Tunnel trip from Delhi (Volvo + heated hotel + meals + sightseeing), and ₹15,000–₹25,000 per person for private cab or Kashmir/Auli itineraries.',
      },
      {
        question: 'Are heated hotels and winter-ready cabs included in Safar Trails winter packages?',
        answer:
          'Yes, all Kashmir, Auli, and Himachal winter packages include heated rooms/houseboats and experienced mountain drivers with snow-route coordination.',
      },
    ],
    relatedLinks: [
      ...packagesData
        .filter(
          (pkg) =>
            /winter|december|january|february|snow/i.test(pkg.season) ||
            [
              'kashmir-winter-snow-gulmarg-holiday-5d4n',
              'manali-snow-atal-tunnel-sissu-winter-package-4d3n',
              'jaisalmer-jodhpur-winter-desert-camp-tour-4d3n',
              'goa-christmas-new-year-winter-escape-4d3n',
              'auli-himalayan-retreat',
            ].includes(pkg.slug),
        )
        .map((pkg) => ({ label: pkg.title, href: `/tour-packages/${pkg.slug}` })),
      {
        label: 'Best Snowfall Destinations in India (Winter 2027 Guide)',
        href: '/guides/best-snowfall-destinations-india-winter-2026-2027',
      },
      {
        label: 'Manali Snowfall Best Time & Package Cost Guide',
        href: '/guides/manali-snowfall-best-time-package-cost-guide',
      },
      {
        label: 'Mumbai to Manali Tour Package Cost & Route Guide',
        href: '/guides/mumbai-to-manali-tour-package-cost-route',
      },
    ],
    extraSchema: () => [
      itemListSchema(
        'Safar Trails Winter Tour Packages in India',
        packagesData
          .filter(
            (pkg) =>
              /winter|december|january|february|snow/i.test(pkg.season) ||
              [
                'kashmir-winter-snow-gulmarg-holiday-5d4n',
                'manali-snow-atal-tunnel-sissu-winter-package-4d3n',
                'jaisalmer-jodhpur-winter-desert-camp-tour-4d3n',
                'goa-christmas-new-year-winter-escape-4d3n',
                'auli-himalayan-retreat',
              ].includes(pkg.slug),
          )
          .map((pkg) => ({ name: pkg.title, url: `/tour-packages/${pkg.slug}` })),
      ),
    ],
    priority: 0.95,
    changefreq: 'weekly',
  },
  {
    path: '/404',
    title: 'Page Not Found | Safar Trails',
    description:
      'This page could not be found. Browse Safar Trails destinations, holiday packages and travel guides, or talk to a destination specialist.',
    h1: 'This page could not be found',
    intro:
      'The link may be out of date. Start from our destinations, packages or travel guides below — or send us your dates and we will build the itinerary for you.',
    priority: 0.0,
    changefreq: 'monthly',
    robots: NOINDEX,
  },
  {
    path: '/cab-service',
    title: 'Outstation Cab Service Delhi NCR – ₹11/km | Safar Trails',
    description:
      'Book reliable outstation cabs, airport transfers & Innova Crysta taxi service from Delhi NCR starting ₹11/km. Verified drivers, zero hidden charges. Call 8076665782.',
    keywords:
      'outstation cab service Delhi, taxi service in Delhi NCR, Innova Crysta on rent Delhi, Delhi to Agra cab fare, Delhi to Jaipur taxi, Safar Trails cabs',
    h1: 'Outstation Cab & Taxi Service in Delhi NCR',
    intro:
      'Book clean AC Sedans (₹11/km), Maruti Ertiga (₹14/km), Toyota Innova Crysta (₹18/km) and Luxury SUVs from New Delhi for outstation highway trips, IGI Airport transfers and multi-city India tours with transparent per-km billing.',
    sections: [
      {
        heading: 'Per-km outstation cab rates from Delhi NCR',
        bullets: [
          'AC Sedan (Swift Dzire / Aura, 4+1): ₹11/km (min 250 km/day), driver allowance ₹300/day.',
          'AC SUV (Maruti Ertiga, 6+1): ₹14/km (min 250 km/day), driver allowance ₹400/day.',
          'AC Toyota Innova Crysta (6/7+1): ₹18/km (min 250 km/day), driver allowance ₹500/day.',
          'Luxury SUV (Toyota Fortuner, 6+1): ₹35/km (min 250 km/day), driver allowance ₹600/day.',
        ],
      },
      {
        heading: 'Popular outstation taxi routes',
        bullets: [
          'Delhi to Agra Taj Mahal cab (230 km) — Sedan from ₹4,999, Innova Crysta from ₹7,999.',
          'Delhi to Jaipur Pink City cab (280 km) — Sedan from ₹5,499, Innova Crysta from ₹8,999.',
          'Delhi to Kainchi Dham & Nainital cab (310 km) — Sedan from ₹7,499, Innova Crysta from ₹11,999.',
          'Delhi to Khatu Shyam Ji & Salasar Balaji cab (275 km) — Sedan from ₹6,499, Innova Crysta from ₹9,800.',
          'Delhi to Jim Corbett Safari cab (245 km) — Sedan from ₹6,499, Innova Crysta from ₹10,499.',
        ],
      },
      {
        heading: 'Delhi NCR doorstep pickup & safety guarantee',
        paragraphs: [
          'Every outstation taxi is dispatched from our verified Delhi NCR fleet covering Dwarka Mod, Janakpuri, Uttam Nagar, South Delhi, IGI Airport T1/T2/T3, Gurugram, Noida, Ghaziabad, and Faridabad with uniformed highway-experienced chauffeurs and GST-invoiced billing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How is outstation cab fare calculated from Delhi?',
        answer:
          'Outstation taxi fare is billed per kilometer (minimum 250 km per calendar day) plus daily driver allowance, highway tolls, state entry tax, and parking at actuals — or as a fixed all-inclusive quote.',
      },
      {
        question: 'Do you provide 24x7 IGI Airport and New Delhi Railway Station cab pickup?',
        answer:
          'Yes, Safar Trails provides 24x7 pickup and drop at IGI Airport T1, T2, T3 and New Delhi / Old Delhi / Anand Vihar railway stations.',
      },
    ],
    extraSchema: () => [
      taxiServiceSchema({
        name: 'Safar Trails Outstation Cab & Taxi Service Delhi NCR',
        description:
          '24x7 outstation taxi, Innova Crysta rental and IGI airport transfer service from New Delhi starting ₹11/km.',
        path: '/cab-service',
        serviceType: 'Outstation Taxi & Car Rental Service',
        lowPrice: 2499,
        highPrice: 35000,
      }),
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/flight-booking',
    title: 'Flight Ticket Booking Delhi – Domestic & Intl | Safar Trails',
    description:
      'Book domestic, international & group flight tickets (9+ pax) from New Delhi with Safar Trails. Transparent fares, GST invoice, 24x7 WhatsApp support & Flight + Hotel combos.',
    keywords:
      'flight ticket booking Delhi, airline ticket agency Dwarka Mor, domestic flight booking New Delhi, international air tickets Delhi, group flight booking India, Safar Trails flights',
    h1: 'Flight Ticket Booking Agency in Delhi NCR',
    intro:
      'Book domestic & international air tickets, corporate & wedding group fares (9+ seats), and Flight + Hotel holiday combos from our Dwarka Mor, New Delhi travel desk with transparent pricing, GST invoicing, and 24x7 WhatsApp support.',
    sections: [
      {
        heading: 'Air ticketing services offered by Safar Trails',
        bullets: [
          'Domestic Flight Ticket Booking across IndiGo, Air India, Air India Express & Akasa Air.',
          'International Flight Tickets to Dubai, Bali, Thailand, Vietnam, Singapore, Europe & more.',
          'Group Airfares (9+ passengers) for destination weddings, families, yatras & corporate teams.',
          'Flight + Hotel + Airport Cab Holiday Combos with single-point WhatsApp support.',
        ],
      },
      {
        heading: 'Popular flight routes from New Delhi (DEL)',
        bullets: [
          'Delhi (DEL) to Srinagar (SXR), Goa (GOI/GOX), Kochi (COK), Leh (IXL) & Port Blair (IXZ).',
          'Delhi (DEL) to Dubai (DXB), Bali (DPS), Bangkok/Phuket & Hanoi/Ho Chi Minh City.',
          'Corporate & wedding group block fares (9+ passengers) with flexible name-change windows and GST tax invoices.',
        ],
      },
      {
        heading: 'Why Delhi NCR travellers book air tickets with Safar Trails',
        paragraphs: [
          'Operating from Dwarka Mod, New Delhi (GSTIN 07DDIPR8156Q2ZG), our ticketing desk compares live airline inventory without hidden portal convenience fees and bundles IGI Airport cab transfers and verified hotel stays on a single WhatsApp thread.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why book flight tickets through Safar Trails instead of online portals?',
        answer:
          'You get transparent fares without surprise convenience-fee spikes, access to special corporate and group airfares (9+ passengers), instant WhatsApp support for date changes or cancellations, and combo savings when bundled with hotels and airport cabs.',
      },
      {
        question: 'Do you offer group flight booking for weddings, families & corporate teams?',
        answer:
          'Yes. For 9 or more passengers travelling together on domestic or international routes, our Delhi air-ticketing desk secures airline group-series fares with flexible name submission windows and GST invoices.',
      },
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/cab-fare-calculator',
    title: 'Delhi Cab & Tempo Traveller Fare Calculator | Safar Trails',
    description:
      'Calculate instant Delhi outstation cab & Tempo Traveller fare per km — Sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹18/km, 12S–20S Tempo & Force Urbania.',
    keywords:
      'delhi cab fare calculator, outstation taxi fare calculator delhi, tempo traveller fare calculator delhi, delhi to kainchi dham cab fare, delhi to khatu shyam cab cost, innova crysta per km rate delhi',
    h1: 'Delhi Outstation Cab & Tempo Traveller Fare Calculator',
    intro:
      'Estimate your exact round-trip or one-way outstation cab fare from Delhi NCR in seconds. Compare AC Sedan (₹11/km), Ertiga (₹14/km), Innova Crysta (₹18/km), 9–20 Seater Tempo Traveller, and Force Urbania with transparent 250 km/day billing.',
    sections: [
      {
        heading: 'How Delhi outstation cab & Tempo Traveller billing works',
        bullets: [
          'AC Sedan (Swift Dzire/Aura, 4+1): ₹11/km + ₹300/day driver allowance (min 250 km/day).',
          'AC SUV (Maruti Ertiga, 6+1): ₹14/km + ₹400/day driver allowance (min 250 km/day).',
          'Toyota Innova Crysta (6/7+1): ₹18/km + ₹500/day driver allowance (min 250 km/day).',
          '12-Seater & 17-Seater AC Tempo Traveller: ₹24–₹26/km + ₹500–₹600/day driver allowance.',
          'Force Urbania Luxury (12/17-Seater): ₹34/km + ₹700/day driver allowance.',
        ],
      },
      {
        heading: 'Popular Delhi spiritual & hill weekend routes',
        bullets: [
          'Delhi to Kainchi Dham & Nainital (320 km): 2D/1N Sedan from ₹8,500.',
          'Delhi to Khatu Shyam Ji & Salasar Balaji (275 km): Sedan from ₹6,500.',
          'Delhi to Mehandipur Balaji (265 km via NE4): Same-day Sedan from ₹5,800.',
          'Delhi to Mathura, Vrindavan, Barsana & Govardhan (165 km): Sedan from ₹3,800.',
          'Delhi to Manali & Solang Valley (530 km): 4D Sedan from ₹13,500.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How is outstation cab fare calculated from Delhi?',
        answer:
          'Outstation cabs and Tempo Travellers from Delhi are billed per km (starting ₹11/km for AC Sedan, ₹18/km for Innova Crysta, ₹24/km for 12-Seater Tempo Traveller) with a 250 km/day minimum running rule plus daily driver allowance.',
      },
      {
        question: 'Can I book a fixed all-inclusive cab rate from Safar Trails?',
        answer:
          'Yes. Use the calculator to send your route on WhatsApp (+91 80766 65782) and receive a written all-inclusive quote covering fuel, tolls, state border tax, and driver allowance within 15 minutes.',
      },
    ],
    extraSchema: () => [
      taxiServiceSchema({
        name: 'Safar Trails Delhi Outstation Cab & Tempo Traveller Fare Calculator',
        description:
          'Instant per-km fare calculator for outstation cabs, Innova Crysta, and 9–20 seater Tempo Travellers from New Delhi.',
        path: '/cab-fare-calculator',
        serviceType: 'Outstation Taxi & Tempo Traveller Rental',
        lowPrice: 2499,
        highPrice: 55000,
      }),
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/tempo-traveller',
    title: 'Tempo Traveller on Rent in Delhi – ₹22/km | Safar Trails',
    description:
      'Hire 9, 12, 17, 20 & 26-seater AC Tempo Traveller & Force Urbania in Delhi NCR starting ₹22/km for Manali, Chardham, Rajasthan & corporate group tours.',
    keywords:
      'tempo traveller on rent in Delhi, 12 seater tempo traveller Delhi, 17 seater tempo traveller fare, Force Urbania rental Delhi, group tour bus Delhi',
    h1: 'Tempo Traveller & Force Urbania Rental in Delhi NCR',
    intro:
      'Travel together in comfort with Safar Trails’ 9, 12, 17, 20 and 26-seater pushback AC Tempo Travellers and Luxury Force Urbania vans — ideal for family holidays, Chardham Yatra, hill stations and corporate offsites from Delhi NCR.',
    sections: [
      {
        heading: 'Tempo Traveller & Force Urbania per-km fare chart',
        bullets: [
          '9-Seater Maharaja Tempo Traveller: ₹22/km (min 250 km/day), driver allowance ₹500/day.',
          '12-Seater Pushback Tempo Traveller: ₹24/km (min 250 km/day), driver allowance ₹500/day.',
          '17-Seater AC Tempo Traveller: ₹26/km (min 250 km/day), driver allowance ₹600/day.',
          '20 & 26-Seater Tempo Traveller: ₹30–34/km (min 250 km/day), driver allowance ₹700/day.',
          'Luxury Force Urbania (12/17-Seater): ₹34/km (min 250 km/day), driver allowance ₹700/day.',
        ],
      },
      {
        heading: 'Popular group routes & Delhi NCR pickup zones',
        paragraphs: [
          'We provide doorstep group pickup across Dwarka, West Delhi, South Delhi, Rohini, IGI Airport, Gurugram, Noida, Ghaziabad, and Faridabad for Manali, Shimla, Kainchi Dham, Khatu Shyam Ji, Braj Holi, Jaipur–Udaipur, and Chardham Yatra 2027.',
        ],
        bullets: [
          'All vehicles feature reclining pushback seats, individual AC vents, charging ports, luggage carrier, and mountain-certified drivers.',
          'Fixed all-inclusive quotes (fuel + tolls + state tax + driver allowance) shared on WhatsApp (+91 80766 65782) within 15 minutes with GST invoice.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Tempo Traveller size is best for Himachal, Uttarakhand or Rajasthan group trips?',
        answer:
          'For 8–12 travellers we recommend a 12-Seater Maharaja/Pushback Tempo Traveller for generous luggage space; for 13–17 travellers choose our 17-Seater AC Tempo Traveller or Luxury Force Urbania.',
      },
      {
        question: 'How is Delhi Tempo Traveller outstation fare calculated for hill stations?',
        answer:
          'Outstation Tempo Traveller rentals from Delhi are billed per km (starting ₹22/km for 9-seater, ₹24/km for 12-seater, ₹26/km for 17-seater) with a 250 km/day minimum running limit plus driver allowance, state taxes, and tolls, or as a fixed all-inclusive package quote.',
      },
    ],
    extraSchema: () => [
      taxiServiceSchema({
        name: 'Safar Trails Tempo Traveller & Force Urbania Rental Delhi',
        description:
          '9 to 26-seater AC Tempo Traveller and Force Urbania group vehicle rental from Delhi NCR starting ₹22/km.',
        path: '/tempo-traveller',
        serviceType: 'Tempo Traveller & Group Bus Rental',
        lowPrice: 5500,
        highPrice: 65000,
      }),
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/sightseeing-tours',
    title: 'Same-Day Sightseeing Cab Tours Delhi & Agra | Safar Trails',
    description:
      'Book fixed-price full-day local sightseeing cab tours in Delhi, Agra Taj Mahal, Jaipur, Udaipur, Mathura-Vrindavan & Haridwar starting ₹2,499.',
    keywords:
      'Delhi sightseeing cab, same day Agra Taj Mahal tour, Jaipur local sightseeing taxi, Udaipur city tour cab, Mathura Vrindavan darshan cab',
    h1: 'Same-Day & Local Sightseeing Cab Tours',
    intro:
      'Explore North India’s iconic heritage cities and pilgrimage towns in a single day with fixed-price AC Sedan and Innova Crysta sightseeing packages — covering Delhi Darshan, Taj Mahal Agra, Jaipur Pink City, Udaipur Lakes, Mathura-Vrindavan and Haridwar-Rishikesh.',
    sections: [
      {
        heading: 'Fixed-price city sightseeing cab packages',
        bullets: [
          'Delhi Full-Day Darshan (8 hrs / 80 km): Sedan ₹2,499 | Innova Crysta ₹3,999.',
          'Same-Day Agra Taj Mahal Sunrise Tour via Yamuna Expressway: Sedan ₹4,999 | Innova Crysta ₹7,999.',
          'Jaipur Full-Day Heritage Sightseeing: Sedan ₹2,499 | Innova Crysta ₹3,999.',
          'Udaipur Lakes & Palaces City Tour: Sedan ₹2,499 | Innova Crysta ₹3,999.',
          'Mathura, Vrindavan & Gokul Darshan: Sedan ₹3,499 | Innova Crysta ₹5,499.',
        ],
      },
      {
        heading: 'What every Safar Trails sightseeing tour includes',
        paragraphs: [
          'Every local and same-day sightseeing cab includes doorstep hotel, home, or IGI Airport pickup across Delhi NCR (Dwarka, Connaught Place, Aerocity, Gurugram, Noida), sanitized AC vehicles, and courteous English/Hindi-speaking chauffeurs who know optimal monument timings to beat crowds.',
        ],
        bullets: [
          'Flexible itinerary stops for family meals, shopping, and senior-citizen rest breaks.',
          'Transparent fixed pricing with zero hidden surge charges and instant WhatsApp booking at +91 80766 65782.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are monument entry tickets and guide charges included in sightseeing cab fares?',
        answer:
          'The fixed fare covers the private AC cab, fuel, and driver for the full sightseeing circuit. Monument tickets and optional licensed local guides can be added on request.',
      },
      {
        question: 'Can I book a same-day Taj Mahal or Mathura-Vrindavan sightseeing cab from Delhi Airport?',
        answer:
          'Yes. Our drivers offer 24x7 pickup directly from IGI Airport T1/T2/T3, Aerocity, Dwarka, South Delhi, Gurugram, and Noida for same-day Agra Taj Mahal (from ₹4,999) and Mathura-Vrindavan darshan tours.',
      },
    ],
    extraSchema: () => [
      taxiServiceSchema({
        name: 'Safar Trails Same-Day & Local Sightseeing Cab Tours',
        description:
          'Full-day local city sightseeing taxi tours in Delhi, Agra, Jaipur, Udaipur and Mathura-Vrindavan starting ₹2,499.',
        path: '/sightseeing-tours',
        serviceType: 'City Sightseeing Cab Tours',
        lowPrice: 2499,
        highPrice: 12000,
      }),
    ],
    priority: 0.85,
    changefreq: 'weekly',
  },
  {
    path: '/honeymoon-packages',
    title: 'Honeymoon Tour Packages India & Abroad | Safar Trails',
    description:
      'Book romantic honeymoon packages for Kashmir, Manali, Bali, Kerala, Goa, Andaman & Udaipur with private cabs, verified stays & candlelight dinners.',
    keywords:
      'honeymoon packages India, Kashmir honeymoon package, Manali honeymoon package from Delhi, Bali honeymoon tour, Kerala honeymoon package',
    h1: 'Honeymoon Tour Packages in India & Abroad',
    intro:
      'Hand-planned romantic honeymoon itineraries across Kashmir, Manali, Kerala, Goa, Andaman, Udaipur and Bali with private transfers, verified boutique stays and special couple inclusions.',
    sections: [
      {
        heading: 'Top honeymoon packages & starting prices',
        bullets: packagesData
          .filter((pkg) => pkg.tripType.includes('Honeymoon') || pkg.tripType.includes('Couple'))
          .map(
            (pkg) =>
              `${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N) — Starting ₹${pkg.startingPrice.toLocaleString('en-IN')}/person.`,
          ),
      },
    ],
    faqs: [
      {
        question: 'Which are the best honeymoon destinations in India for winter?',
        answer:
          'Kashmir, Manali, Kerala, Goa, Andaman Islands, and Udaipur are top-rated winter honeymoon picks with verified stays and private AC cabs.',
      },
    ],
    relatedLinks: packagesData
      .filter((pkg) => pkg.tripType.includes('Honeymoon') || pkg.tripType.includes('Couple'))
      .map((pkg) => ({ label: pkg.title, href: `/tour-packages/${pkg.slug}` })),
    extraSchema: () => [
      itemListSchema(
        'Safar Trails Honeymoon Tour Packages',
        packagesData
          .filter((pkg) => pkg.tripType.includes('Honeymoon') || pkg.tripType.includes('Couple'))
          .map((pkg) => ({ name: pkg.title, url: `/tour-packages/${pkg.slug}` })),
      ),
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/family-tour-packages',
    title: 'Family Holiday & Tour Packages in India | Safar Trails',
    description:
      'Explore kid-friendly & senior-friendly India family tour packages to Rajasthan, Himachal, Uttarakhand, Jim Corbett, Kerala & Kashmir from ₹7,499.',
    keywords:
      'family tour packages India, family holiday packages from Delhi, Rajasthan family tour, Himachal family package, Jim Corbett family tour',
    h1: 'Family Holiday & Tour Packages India',
    intro:
      'Comfortable multi-day family itineraries with verified 3★/4★ hotels, relaxed pacing, private Innova Crysta or Tempo Traveller, and 24x7 WhatsApp support.',
    sections: [
      {
        heading: 'Popular family tour packages',
        bullets: packagesData
          .filter((pkg) => pkg.tripType.includes('Family'))
          .slice(0, 12)
          .map(
            (pkg) =>
              `${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N) — Starting ₹${pkg.startingPrice.toLocaleString('en-IN')}/person.`,
          ),
      },
      {
        heading: 'Why families across Delhi NCR choose Safar Trails',
        paragraphs: [
          'Every family itinerary is paced for kids and senior citizens with verified 3★ and 4★ family rooms, interconnecting room requests, private AC Innova Crysta or 12-seater Tempo Traveller from Delhi NCR, and 24x7 live WhatsApp support from our Dwarka Mod desk.',
        ],
        bullets: [
          'Custom 2027 family pricing for 4, 6, 8, and 12+ travellers with GST-invoiced transparency.',
          'Pure-veg, Jain, and kid-friendly meal preferences coordinated directly with partner hotels.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What vehicle options do you offer for family tour packages?',
        answer:
          'Families can choose AC Sedans (up to 4 guests), Maruti Ertiga or Toyota Innova Crysta (6–7 guests), or 9/12/17-seater Tempo Travellers.',
      },
    ],
    relatedLinks: packagesData
      .filter((pkg) => pkg.tripType.includes('Family'))
      .map((pkg) => ({ label: pkg.title, href: `/tour-packages/${pkg.slug}` })),
    extraSchema: () => [
      itemListSchema(
        'Safar Trails Family Tour Packages',
        packagesData
          .filter((pkg) => pkg.tripType.includes('Family'))
          .map((pkg) => ({ name: pkg.title, url: `/tour-packages/${pkg.slug}` })),
      ),
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/weekend-getaways',
    title: 'Weekend Getaways from Delhi NCR (2D–4D) | Safar Trails',
    description:
      'Book 2-to-4 day weekend trips from Delhi to Kainchi Dham, Jim Corbett, Nainital, Shimla, Mathura-Agra, Khatu Shyam Ji & Jaipur with private cab & hotel.',
    keywords:
      'weekend getaways from Delhi, 3 day trip from Delhi, Nainital weekend package, Jim Corbett weekend tour, Kainchi Dham weekend package',
    h1: 'Weekend Getaways & Short Tours from Delhi NCR',
    intro:
      'Crisp 2-to-4 day road trips from Delhi NCR to Kainchi Dham, Jim Corbett, Nainital, Shimla, Mathura-Agra, Khatu Shyam Ji and Jaipur with verified hotels and private AC cabs.',
    sections: [
      {
        heading: 'Top weekend getaways from Delhi NCR',
        bullets: packagesData
          .filter((pkg) => pkg.tripType.includes('Weekend') || pkg.durationDays <= 4)
          .map(
            (pkg) =>
              `${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N) — Starting ₹${pkg.startingPrice.toLocaleString('en-IN')}/person.`,
          ),
      },
    ],
    faqs: [
      {
        question: 'Which weekend trips from Delhi fit in 3 days / 2 nights?',
        answer:
          'Kainchi Dham & Nainital, Jim Corbett Safari & Nainital, Shimla Kufri, Mathura-Vrindavan-Agra, and Khatu Shyam Ji-Salasar-Jaipur fit comfortably in 3D/2N.',
      },
    ],
    relatedLinks: packagesData
      .filter((pkg) => pkg.tripType.includes('Weekend') || pkg.durationDays <= 4)
      .map((pkg) => ({ label: pkg.title, href: `/tour-packages/${pkg.slug}` })),
    extraSchema: () => [
      itemListSchema(
        'Safar Trails Weekend Getaways from Delhi',
        packagesData
          .filter((pkg) => pkg.tripType.includes('Weekend') || pkg.durationDays <= 4)
          .map((pkg) => ({ name: pkg.title, url: `/tour-packages/${pkg.slug}` })),
      ),
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/spiritual-yatra-packages',
    title: 'Spiritual & Pilgrimage Yatra Packages India | Safar Trails',
    description:
      'Book trusted Chardham Yatra, Kainchi Dham, Khatu Shyam Ji, Varanasi-Ayodhya & Mathura-Vrindavan pilgrimage packages with verified stays & private cabs.',
    keywords:
      'spiritual tour packages India, Chardham Yatra package, Kainchi Dham package, Khatu Shyam Salasar package, Varanasi Ayodhya tour',
    h1: 'Spiritual & Pilgrimage Yatra Packages India',
    intro:
      'Trusted pilgrimage tours with early-morning darshan planning, clean family hotels and experienced drivers for Chardham Yatra, Kainchi Dham, Khatu Shyam Ji, Varanasi-Ayodhya and Mathura-Vrindavan.',
    sections: [
      {
        heading: 'Popular pilgrimage & yatra packages',
        bullets: packagesData
          .filter((pkg) => pkg.tripType.includes('Spiritual'))
          .map(
            (pkg) =>
              `${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N) — Starting ₹${pkg.startingPrice.toLocaleString('en-IN')}/person.`,
          ),
      },
      {
        heading: 'Senior-friendly darshan planning & 2027 yatra support',
        paragraphs: [
          'Our Delhi pilgrimage specialists coordinate Uttarakhand biometric registration for Chardham Yatra 2027, early-morning VIP/line darshan windows at Khatu Shyam Ji, Salasar Balaji, and Kainchi Dham Neem Karoli Baba, and clean pure-veg stays close to temple premises.',
        ],
        bullets: [
          'Private AC Sedan, Innova Crysta, and 12–17 seater Tempo Traveller departures directly from Delhi NCR.',
          '24x7 on-trip WhatsApp assistance (+91 80766 65782) for elderly devotees and multi-generation families.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do pilgrimage packages include pure-veg meals and darshan timing support?',
        answer:
          'Yes, our drivers plan early-morning temple arrivals to avoid peak queues and arrange clean pure-veg stays and meals.',
      },
    ],
    relatedLinks: packagesData
      .filter((pkg) => pkg.tripType.includes('Spiritual'))
      .map((pkg) => ({ label: pkg.title, href: `/tour-packages/${pkg.slug}` })),
    extraSchema: () => [
      itemListSchema(
        'Safar Trails Spiritual & Yatra Packages',
        packagesData
          .filter((pkg) => pkg.tripType.includes('Spiritual'))
          .map((pkg) => ({ name: pkg.title, url: `/tour-packages/${pkg.slug}` })),
      ),
    ],
    priority: 0.9,
    changefreq: 'weekly',
  },
  {
    path: '/international-tour-packages',
    title: 'International Tour Packages: Dubai, Bali & More | Safar Trails',
    description:
      'Book affordable international tour packages from India to Dubai, Bali, Thailand & Vietnam with airport transfers, hotels, sightseeing & visa assistance.',
    keywords:
      'international tour packages from India, Dubai tour package, Bali honeymoon package, Thailand tour package, Vietnam tour package',
    h1: 'International Holiday Packages from India',
    intro:
      'Hassle-free international tours to Dubai, Bali, Thailand and Vietnam with airport transfers, island tours, visa guidance and Indian-friendly hotels.',
    sections: [
      {
        heading: 'Top international holiday packages',
        bullets: packagesData
          .filter((pkg) => ['dubai', 'bali', 'thailand', 'vietnam'].includes(pkg.destinationSlug || ''))
          .map(
            (pkg) =>
              `${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N) — Starting ₹${pkg.startingPrice.toLocaleString('en-IN')}/person.`,
          ),
      },
      {
        heading: 'End-to-end international holiday support from New Delhi',
        paragraphs: [
          'From round-trip international flight bookings out of Delhi IGI Airport (DEL), Mumbai (BOM), and Bengaluru (BLR) to e-visa documentation, private airport transfers, Indian-friendly meals, and curated excursions, Safar Trails handles every detail on a single GST-invoiced booking.',
        ],
        bullets: [
          'Dubai 2027 Packages: Burj Khalifa 124th Floor, Desert Safari BBQ, Marina Dhow Cruise & Abu Dhabi city tour.',
          'Bali, Thailand & Vietnam 2027: Private pool villas, Nusa Penida / Phi Phi / Ha Long Bay cruises, and honeymoon setups.',
          'Transparent all-in quotes in INR with zero surprise forex markups and 24x7 WhatsApp support (+91 80766 65782).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do international packages include visa assistance and airport transfers?',
        answer:
          'Yes, all international packages include airport transfers, guided sightseeing, and visa documentation support.',
      },
      {
        question: 'What is the starting cost of Dubai, Bali, Thailand, and Vietnam packages from Delhi in 2027?',
        answer:
          'Land packages start from ₹24,999/person for Thailand and Vietnam, ₹28,999/person for Dubai (5D/4N with Desert Safari & Dhow Cruise), and ₹32,999/person for Bali honeymoon villas, with optional return flights from Delhi IGI Airport.',
      },
    ],
    relatedLinks: packagesData
      .filter((pkg) => ['dubai', 'bali', 'thailand', 'vietnam'].includes(pkg.destinationSlug || ''))
      .map((pkg) => ({ label: pkg.title, href: `/tour-packages/${pkg.slug}` })),
    extraSchema: () => [
      itemListSchema(
        'Safar Trails International Tour Packages',
        packagesData
          .filter((pkg) => ['dubai', 'bali', 'thailand', 'vietnam'].includes(pkg.destinationSlug || ''))
          .map((pkg) => ({ name: pkg.title, url: `/tour-packages/${pkg.slug}` })),
      ),
    ],
    priority: 0.85,
    changefreq: 'weekly',
  },
];

/* ------------------------------------------------------------------ *
 * Per-destination title overrides
 * ------------------------------------------------------------------ */

/**
 * The seoTitle values stored in destinationsData are 70+ characters, which
 * Google truncates. These overrides carry the same head keyword in a length
 * that actually renders.
 */
const DESTINATION_TITLE_OVERRIDES: Record<string, string> = {
  kashmir: 'Kashmir Tour Packages – Houseboat & Gulmarg | Safar Trails',
  kerala: 'Kerala Tour Packages – Munnar & Alleppey | Safar Trails',
  'chardham-yatra': 'Chardham Yatra Package 2027 – Custom & Group | Safar Trails',
  goa: 'Goa Tour Packages – Beaches & Boutique Stays | Safar Trails',
  rajasthan: 'Rajasthan Tour Packages – Forts & Desert | Safar Trails',
  // Was "Himachal Tour Packages – Manali & Shimla". Manali and Shimla now have
  // their own destination pages, and this one naming both put three pages on
  // the site in front of the same queries. This keeps the state-level phrase
  // and leaves the city ones to the city pages.
  'himachal-pradesh': 'Himachal Tour Packages – Plan Your Trip | Safar Trails',
  // Deliberately NOT "Shimla Tour Packages". The package page at
  // /tour-packages/shimla-tour-package-kufri-mall-road-3d2n already owns that
  // phrase, and two pages on one site competing for one query is how you get
  // Google to rank neither. This page answers the research questions - what to
  // see, when to go, what it costs - and hands the booking intent to the package.
  shimla: 'Shimla Travel Guide – Places to Visit & Cost | Safar Trails',
  // Same split as Shimla: /tour-packages/himachal-manali-solang-sissu-retreat
  // owns "Manali Tour Package", so this page takes the research queries.
  manali: 'Manali Travel Guide – Places to Visit & Cost | Safar Trails',
  uttarakhand: 'Uttarakhand Packages – Hills & Rishikesh | Safar Trails',
  'northeast-india': 'Northeast India Tours – Meghalaya & Assam | Safar Trails',
  // Not "Andaman Tour Package(s)": the package page at
  // /tour-packages/andaman-turquoise-havelock-scuba-dream owns that phrase and
  // is the one a buyer should land on. Same split as Shimla and Manali.
  andaman: 'Andaman Travel Guide – Places to Visit & Cost | Safar Trails',
  ladakh: 'Ladakh Tour Packages – Pangong & Nubra | Safar Trails',
  varanasi: 'Varanasi Tour Packages – Kashi & Ganga Aarti | Safar Trails',
  udaipur: 'Udaipur Travel Guide – Lake Pichola & Cost | Safar Trails',
  'spiti-valley': 'Spiti Valley Tour Packages – Kaza & Lakes | Safar Trails',
  'coorg-chikmagalur': 'Coorg & Chikmagalur Tours – Coffee Hills | Safar Trails',
  sikkim: 'Sikkim Tour Packages – Gangtok & Nathula | Safar Trails',
  jaipur: 'Jaipur & Ranthambore Tours – Forts & Safari | Safar Trails',
  'ooty-kodaikanal': 'Ooty & Kodaikanal Tours – Nilgiri Hills | Safar Trails',
  dubai: 'Dubai Tour Packages – Burj Khalifa & Safari | Safar Trails',
  bali: 'Bali Honeymoon & Tour Packages – Villas | Safar Trails',
  thailand: 'Thailand Tour Packages – Phuket, Krabi | Safar Trails',
  vietnam: 'Vietnam Tour Packages – Ha Long & Da Nang | Safar Trails',
  auli: 'Auli Tour Packages – Skiing, Snow & Ropeway | Safar Trails',
  jaisalmer: 'Jaisalmer Tour Packages – Desert Camp & Fort | Safar Trails',
  darjeeling: 'Darjeeling Tour Packages – Tiger Hill & Tea | Safar Trails',
};

/* ------------------------------------------------------------------ *
 * Builders
 * ------------------------------------------------------------------ */

function staticRoute(spec: StaticPageSpec): RouteSeo {
  const isHome = spec.path === '/';
  const faqs = spec.faqs ?? [];
  const extraBlocks: (JsonLd | null)[] = [
    ...(isHome ? [] : [breadcrumbSchema([HOME_CRUMB, { name: spec.h1, path: spec.path }])]),
    faqSchema(faqs),
    ...(spec.extraSchema ? spec.extraSchema() : []),
  ];
  return {
    path: spec.path,
    title: spec.title,
    description: fitDescription(spec.description),
    canonical: absoluteUrl(spec.path),
    keywords: spec.keywords,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    robots: spec.robots ?? INDEX_FOLLOW,
    jsonLd: organizationGraph(extraBlocks),
    h1: spec.h1,
    intro: spec.intro,
    sections: spec.sections ?? [],
    faqs,
    relatedLinks: withSiteNav(spec.path, spec.relatedLinks ?? topDestinationLinks()),
    priority: spec.priority,
    changefreq: spec.changefreq,
  };
}

function destinationRoute(destination: Destination): RouteSeo {
  const path = `/destinations/${destination.slug}`;
  const relatedPackages = packagesData.filter((pkg) =>
    pkg.destinationSlug
      ? pkg.destinationSlug === destination.slug
      : pkg.destination.toLowerCase() === destination.name.toLowerCase(),
  );
  const relatedGuides = guidesData.filter((guide) => guide.destinationSlug === destination.slug);

  /**
   * Other destinations in the same state.
   *
   * Himachal Pradesh, Manali and Shimla are three pages about one state, and
   * until now none of them linked to the others: the state page listed its
   * packages and stopped, so a "which part of Himachal" visitor had no way
   * through to the city pages that answer them. Uttarakhand and Chardham Yatra
   * are the same shape.
   *
   * Matching on `state` rather than a hand-maintained list means a new city
   * page joins the cluster by existing, with nothing to remember to update.
   */
  const siblingDestinations = destinationsData.filter(
    (other) => other.slug !== destination.slug && other.state === destination.state,
  );

  const highlightText = destination.highlights.map((highlight) =>
    typeof highlight === 'string' ? highlight : highlight.title,
  );

  return {
    path,
    title:
      DESTINATION_TITLE_OVERRIDES[destination.slug] ??
      fitTitle(`${destination.name} Tour Packages`),
    description: fitDescription(destination.seoDescription || destination.shortDescription),
    canonical: absoluteUrl(path),
    keywords: `${destination.name} tour packages, ${destination.name} travel guide, ${destination.name} holiday cost, ${destination.name} cab package, ${destination.state} tourism, Safar Trails`,
    ogImage: absoluteUrl(destination.heroImage),
    ogType: 'website',
    robots: INDEX_FOLLOW,
    jsonLd: organizationGraph([
      touristDestinationSchema(destination),
      breadcrumbSchema([
        HOME_CRUMB,
        { name: 'Destinations', path: '/destinations' },
        { name: destination.name, path },
      ]),
      faqSchema(destination.faqs),
    ]),
    h1: `${destination.name} Tour Packages — ${destination.tagline}`,
    intro: destination.fullOverview,
    sections: [
      { heading: `Why visit ${destination.name}`, bullets: highlightText },
      {
        heading: `Best time to visit ${destination.name}`,
        paragraphs: [
          `Best season: ${destination.bestTime}.`,
          `Typical temperatures: ${destination.temperatureRange}.`,
          `Suggested trip length: ${destination.idealDays}. Packages start from ₹${destination.startingPrice.toLocaleString('en-IN')} per person.`,
        ],
      },
      {
        heading: `Top places to visit in ${destination.name}`,
        bullets: destination.topAttractions.map(
          (attraction) => `${attraction.name} — ${attraction.description}`,
        ),
      },
      {
        heading: `How to reach ${destination.name}`,
        bullets: [
          `By air: ${destination.howToReach.air}`,
          `By rail: ${destination.howToReach.rail}`,
          `By road: ${destination.howToReach.road}`,
        ],
      },
      {
        heading: `Where to stay in ${destination.name}`,
        bullets: destination.stayCategories.map(
          (stay) => `${stay.category} (${stay.priceRange}) — ${stay.recommendation}`,
        ),
      },
      { heading: `${destination.name} travel tips`, bullets: destination.travelTips },
    ],
    faqs: destination.faqs,
    relatedLinks: withSiteNav(path, [
      ...relatedPackages.map((pkg) => ({
        label: pkg.title,
        href: `/tour-packages/${pkg.slug}`,
      })),
      ...siblingDestinations.map((other) => ({
        label: `${other.name} travel guide`,
        href: `/destinations/${other.slug}`,
      })),
      ...relatedGuides.map((guide) => ({ label: guide.title, href: `/guides/${guide.slug}` })),
    ]),
    priority: 0.85,
    changefreq: 'weekly',
  };
}

function packageRoute(pkg: Package): RouteSeo {
  const path = `/tour-packages/${pkg.slug}`;
  const destination = destinationsData.find(
    (item) => item.name.toLowerCase() === pkg.destination.toLowerCase(),
  );

  return {
    path,
    title: pkg.seoTitle ?? fitTitle(`${pkg.title} from ₹${pkg.startingPrice.toLocaleString('en-IN')}`),
    description: fitDescription(
      pkg.seoDescription ??
        `${pkg.overview} Starting ₹${pkg.startingPrice.toLocaleString('en-IN')} per person from ${pkg.startingCity}.`,
    ),
    canonical: absoluteUrl(path),
    keywords: `${pkg.title}, ${pkg.destination} tour package from ${pkg.startingCity}, ${pkg.durationNights}N/${pkg.durationDays}D ${pkg.destination} package, ${pkg.tripType}, Safar Trails`,
    ogImage: absoluteUrl(pkg.heroImage),
    ogType: 'website',
    robots: INDEX_FOLLOW,
    jsonLd: organizationGraph([
      touristTripSchema(pkg, path),
      breadcrumbSchema([
        HOME_CRUMB,
        { name: 'Packages', path: '/packages' },
        { name: pkg.title, path },
      ]),
      faqSchema(pkg.faqs ?? []),
    ]),
    h1: `${pkg.title} — ${pkg.durationNights} Nights / ${pkg.durationDays} Days`,
    intro: pkg.overview,
    sections: [
      {
        heading: 'Package at a glance',
        bullets: [
          `Duration: ${pkg.durationNights} nights / ${pkg.durationDays} days`,
          `Starting price: ₹${pkg.startingPrice.toLocaleString('en-IN')} per person`,
          `Starts from: ${pkg.startingCity}`,
          `Hotel category: ${pkg.hotelCategory}`,
          `Best for: ${pkg.bestFor}`,
          `Season: ${pkg.season}`,
        ],
      },
      { heading: 'Trip highlights', bullets: pkg.highlights },
      {
        heading: 'Day-wise itinerary',
        bullets: pkg.itinerary.map(
          (day) => `Day ${day.dayNumber} — ${day.title} (${day.location}): ${day.description}`,
        ),
      },
      { heading: "What's included", bullets: pkg.inclusions },
      { heading: "What's not included", bullets: pkg.exclusions },
    ],
    faqs: pkg.faqs ?? [],
    relatedLinks: withSiteNav(path, [
      ...(destination
        ? [{ label: `${destination.name} travel guide`, href: `/destinations/${destination.slug}` }]
        : []),
      ...packagesData
        .filter(
          (other) =>
            other.slug !== pkg.slug &&
            (other.destinationSlug === pkg.destinationSlug ||
              other.destination.toLowerCase() === pkg.destination.toLowerCase()),
        )
        .slice(0, 4)
        .map((other) => ({ label: other.title, href: `/tour-packages/${other.slug}` })),
      ...guidesData
        .filter(
          (guide) =>
            guide.destinationSlug === pkg.destinationSlug ||
            guide.destinationName.toLowerCase() === pkg.destination.toLowerCase() ||
            guide.relatedPackageSlugs?.includes(pkg.slug),
        )
        .map((guide) => ({ label: guide.title, href: `/guides/${guide.slug}` })),
    ]),
    priority: 0.8,
    changefreq: 'weekly',
  };
}

function guideRoute(guide: TravelGuide): RouteSeo {
  const path = `/guides/${guide.slug}`;
  const kwList = [guide.focusKeyword, ...(guide.secondaryKeywords ?? [])].filter(Boolean);
  const originMatch = guide.slug.match(/^(delhi|mumbai|bangalore)-to-/);
  const originPrefix = originMatch ? `${originMatch[1]}-to-` : null;
  const relatedGuides = guidesData
    .filter(
      (other) =>
        other.slug !== guide.slug &&
        (other.destinationSlug === guide.destinationSlug ||
          (originPrefix !== null && other.slug.startsWith(originPrefix))),
    )
    .slice(0, 6);

  return {
    path,
    title: guide.seoTitle ?? fitTitle(guide.title.replace(/\s*\(\d{4}\)\s*$/, '')),
    description: guide.seoDescription ?? fitDescription(guide.excerpt),
    canonical: guide.canonical ?? absoluteUrl(path),
    keywords: kwList.length > 0 ? kwList.join(', ') : undefined,
    ogImage: absoluteUrl(guide.heroImage),
    ogType: 'article',
    robots: guide.robots ?? INDEX_FOLLOW,
    jsonLd: organizationGraph([
      guideArticleSchema(guide),
      breadcrumbSchema([
        HOME_CRUMB,
        { name: 'Travel Guides', path: '/guides' },
        { name: guide.title, path },
      ]),
      faqSchema(guide.faqs ?? []),
    ]),
    h1: guide.title,
    intro: `${guide.subtitle} ${guide.excerpt}`,
    sections: guide.contentSections.map((section) => ({
      heading: section.heading,
      paragraphs: [section.content, ...(section.highlightQuote ? [section.highlightQuote] : [])],
      bullets: section.bulletPoints,
    })),
    faqs: guide.faqs ?? [],
    relatedLinks: withSiteNav(path, [
      { label: `${guide.destinationName} tour packages`, href: `/destinations/${guide.destinationSlug}` },
      ...guide.relatedPackageSlugs
        .map((slug) => packagesData.find((pkg) => pkg.slug === slug))
        .filter((pkg): pkg is Package => Boolean(pkg))
        .map((pkg) => ({ label: pkg.title, href: `/tour-packages/${pkg.slug}` })),
      ...relatedGuides.map((other) => ({ label: other.title, href: `/guides/${other.slug}` })),
    ]),
    priority: 0.75,
    changefreq: 'monthly',
  };
}

/* ------------------------------------------------------------------ *
 * Public API
 * ------------------------------------------------------------------ */

function exDelhiRoute(page: ExDelhiPageConfig): RouteSeo {
  const matched = packagesData.filter(page.packageFilter);
  return {
    path: page.path,
    title: page.seoTitle,
    description: fitDescription(page.seoDescription),
    canonical: absoluteUrl(page.path),
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    robots: INDEX_FOLLOW,
    jsonLd: organizationGraph([
      breadcrumbSchema([
        HOME_CRUMB,
        { name: 'Packages', path: '/packages' },
        { name: page.title, path: page.path },
      ]),
      faqSchema(page.faqs),
    ]),
    h1: page.h1,
    intro: page.intro,
    sections: [
      {
        heading: 'Delhi NCR Departure & Transport Options',
        paragraphs: [page.distanceAndTime],
        bullets: page.transportOptions,
      },
      {
        heading: `Available ${page.title}`,
        bullets: matched.map(
          (pkg) =>
            `${pkg.title} (${pkg.durationNights}N/${pkg.durationDays}D) — From ₹${pkg.startingPrice.toLocaleString('en-IN')}/person`,
        ),
      },
      {
        heading: 'Why book Ex-Delhi packages with Safar Trails (GST Verified)',
        paragraphs: [
          `Safar Trails operates directly from Dwarka Mod, New Delhi (GSTIN 07DDIPR8156Q2ZG) with doorstep pickup across Dwarka, Janakpuri, South Delhi, West Delhi, IGI Airport T1/T2/T3, Gurugram, Noida, Ghaziabad, and Faridabad. Every ${page.title.toLowerCase()} quote is shared in writing on WhatsApp (+91 80766 65782) within 30 minutes.`,
        ],
        bullets: [
          '2027 transparent all-inclusive pricing for couples (2 pax), families (4–6 pax in Innova Crysta), and groups (12–17 seater Tempo Traveller).',
          'Verified 3★, 4★ & boutique hotels with written inclusions, GST tax invoice, and 24x7 on-trip WhatsApp concierge.',
        ],
      },
    ],
    faqs: page.faqs,
    relatedLinks: withSiteNav(page.path, [
      ...matched.map((pkg) => ({
        label: pkg.title,
        href: `/tour-packages/${pkg.slug}`,
      })),
      ...EX_DELHI_PAGES.filter((other) => other.slug !== page.slug).map((other) => ({
        label: other.title,
        href: other.path,
      })),
    ]),
    priority: 0.85,
    changefreq: 'weekly',
  };
}

/** Every route that can be rendered to static HTML from local data. */
export function allStaticRoutes(): RouteSeo[] {
  return [
    ...STATIC_PAGES.map(staticRoute),
    ...EX_DELHI_PAGES.map(exDelhiRoute),
    ...destinationsData.map(destinationRoute),
    ...packagesData.map(packageRoute),
    ...guidesData.map(guideRoute),
  ];
}

/** Routes that belong in sitemap.xml (everything indexable). */
export function sitemapRoutes(): RouteSeo[] {
  return allStaticRoutes().filter((route) => !route.robots.startsWith('noindex'));
}

function normalisePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

/**
 * Resolves the SEO payload for any URL. Unknown-but-valid dynamic routes (for
 * example a package that lives in Sanity rather than in local data) fall back
 * to a generic indexable payload for their section, so they never inherit the
 * homepage's canonical.
 */
export function resolveRouteSeo(pathname: string): RouteSeo {
  const path = normalisePath(pathname);

  const exact = allStaticRoutes().find((route) => route.path === path);
  if (exact) return exact;

  // /destinations/:destSlug/packages/:pkgSlug — same content as /tour-packages/:slug,
  // so it points its canonical there rather than competing with it.
  const nestedPackage = path.match(/^\/destinations\/[^/]+\/packages\/([^/]+)$/);
  if (nestedPackage) {
    const pkg = packagesData.find((item) => item.slug === nestedPackage[1]);
    if (pkg) return { ...packageRoute(pkg), path };
  }

  // Everything else is unknown. While a CMS was in play an unrecognised slug
  // might still have been a real page the build had not seen, so it got an
  // indexable payload. All content now ships with the build, so an unknown slug
  // is genuinely missing and must say so - a 404 the page and its head tags
  // agree on, rather than a noindex page advertising itself as indexable.
  return allStaticRoutes().find((route) => route.path === '/404')!;
}
