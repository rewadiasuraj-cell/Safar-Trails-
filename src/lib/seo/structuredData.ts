/**
 * JSON-LD builders.
 *
 * The audit found only two site-wide blocks (TravelAgency + WebSite) and no
 * per-page markup at all, so no destination, package or guide page could
 * qualify for a rich result. Each builder below returns a plain object that
 * either the <Seo> component (client) or the prerender script (build time)
 * serialises into a <script type="application/ld+json"> tag.
 */

import { Destination, Package, TravelGuide } from '../../types';
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  DEFAULT_OG_IMAGE,
  GEO,
  GST_NUMBER,
  ORGANIZATION_RATING,
  ORGANIZATION_RATING_ENABLED,
  POSTAL_ADDRESS,
  PRIMARY_EMAIL,
  PRIMARY_PHONE,
  GOOGLE_MAPS_URL,
  SITE_URL,
  SOCIAL_PROFILES,
  absoluteUrl,
} from './siteConfig';

export type JsonLd = Record<string, unknown>;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** TravelAgency is a LocalBusiness subtype, so it carries the full NAP block. */
export function travelAgencySchema(): JsonLd {
  const schema: JsonLd = {
    '@type': 'TravelAgency',
    '@id': ORGANIZATION_ID,
    name: BRAND_NAME,
    alternateName: ['SafarTrails', 'Safar Trails India', 'Safar Trails New Delhi'],
    slogan: BRAND_TAGLINE,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    image: DEFAULT_OG_IMAGE,
    description:
      'Registered Indian travel agency in Dwarka Mod, New Delhi offering domestic & international flight ticket booking, custom India & global tour packages, AI trip planning, and private outstation cab & Tempo Traveller rentals with transparent pricing and 24x7 WhatsApp support.',
    telephone: PRIMARY_PHONE,
    email: PRIMARY_EMAIL,
    taxID: GST_NUMBER,
    legalName: BRAND_NAME,
    disambiguatingDescription:
      'Official Indian travel agency Safar Trails (safartrails.co.in), GSTIN 07DDIPR8156Q2ZG, headquartered in Dwarka Mod, New Delhi, India — crafting custom India & international holiday packages, outstation cabs, and AI trip planning.',
    foundingLocation: {
      '@type': 'Place',
      name: 'New Delhi, India',
    },
    identifier: {
      '@type': 'PropertyValue',
      name: 'GSTIN',
      value: GST_NUMBER,
    },
    priceRange: '₹₹ - ₹₹₹₹',
    address: { '@type': 'PostalAddress', ...POSTAL_ADDRESS },
    geo: { '@type': 'GeoCoordinates', latitude: GEO.latitude, longitude: GEO.longitude },
    areaServed: [
      { '@type': 'City', name: 'New Delhi' },
      { '@type': 'Place', name: 'Dwarka, New Delhi' },
      { '@type': 'Place', name: 'West Delhi' },
      { '@type': 'Place', name: 'South Delhi' },
      { '@type': 'Place', name: 'Janakpuri, New Delhi' },
      { '@type': 'City', name: 'Gurugram' },
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Ghaziabad' },
      { '@type': 'City', name: 'Faridabad' },
      { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
      { '@type': 'State', name: 'Rajasthan' },
      { '@type': 'State', name: 'Himachal Pradesh' },
      { '@type': 'State', name: 'Uttarakhand' },
      { '@type': 'AdministrativeArea', name: 'Jammu and Kashmir' },
      { '@type': 'State', name: 'Kerala' },
      { '@type': 'Country', name: 'India' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: PRIMARY_PHONE,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: PRIMARY_PHONE,
        contactType: 'reservations',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    knowsAbout: [
      'Custom India Tour Packages',
      'Domestic and International Flight Ticket Booking',
      'Group Airfare and Corporate Flight Booking',
      'Private Cab Outstation Tours from Delhi',
      'Tempo Traveller and Force Urbania Rental Delhi',
      'Delhi to Kainchi Dham and Khatu Shyam Ji Cab Tours',
      'Kashmir Houseboat & Gulmarg Tours',
      'Manali, Shimla & Spiti Valley Road Trips',
      'Shimla & Kufri Winter Snowfall Tours',
      'Braj Holi Tour Packages (Mathura, Vrindavan, Barsana)',
      'Khatu Shyam Phalgun Mela 2027 Tours',
      'Rajasthan Heritage & Desert Tours',
      'Kerala Backwater & Houseboat Holidays',
      'Chardham Yatra & Pilgrimage Tours',
      'International Holiday Packages (Dubai, Bali, Thailand, Vietnam)',
      'AI Trip Planner for India Holidays',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Safar Trails Tour Packages, Flight Booking & Private Cab Holidays',
      itemListElement: [
        { '@type': 'OfferCatalog', name: 'Domestic, International & Group Flight Ticket Booking' },
        { '@type': 'OfferCatalog', name: 'North India & Himalayan Road Trips' },
        { '@type': 'OfferCatalog', name: 'Delhi Outstation Cab & Tempo Traveller Rental (₹11–₹34/km)' },
        { '@type': 'OfferCatalog', name: 'Rajasthan & Golden Triangle Private Cab Tours' },
        { '@type': 'OfferCatalog', name: 'Kashmir, Kerala & Goa Honeymoon Packages' },
        { '@type': 'OfferCatalog', name: 'Chardham Yatra & Spiritual Circuits' },
        { '@type': 'OfferCatalog', name: 'International Holiday Packages (Dubai, Bali, Thailand, Vietnam)' },
      ],
    },
    // Ties the site to the Google Business Profile listing, so Google reads the
    // two as one entity rather than two businesses with the same name.
    hasMap: GOOGLE_MAPS_URL,
    sameAs: SOCIAL_PROFILES,
  };

  if (ORGANIZATION_RATING_ENABLED) {
    schema.aggregateRating = { '@type': 'AggregateRating', ...ORGANIZATION_RATING };
  }

  return schema;
}

export function webSiteSchema(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    // Google Site Name guidelines recommend the exact concise brand name here
    // so SERPs display "Safar Trails" prominently with Brand Sitelinks.
    name: BRAND_NAME,
    alternateName: [
      'SafarTrails',
      'Safar Trails India',
      'Safar Trails New Delhi',
      'Safar Trails Official',
      'safartrails.co.in',
    ],
    inLanguage: 'en-IN',
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]): JsonLd | null {
  if (!faqs.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

/**
 * TouristDestination for a destination hub page.
 *
 * No aggregateRating — see the note above touristTripSchema.
 */
const COUNTRY_CODE_BY_STATE: Record<string, string> = {
  uae: 'AE',
  indonesia: 'ID',
  thailand: 'TH',
  vietnam: 'VN',
};

export function touristDestinationSchema(destination: Destination): JsonLd {
  const url = absoluteUrl(`/destinations/${destination.slug}`);
  const countryCode = COUNTRY_CODE_BY_STATE[destination.state.toLowerCase()] ?? 'IN';
  const schema: JsonLd = {
    '@type': 'TouristDestination',
    '@id': `${url}#destination`,
    name: destination.name,
    description: destination.shortDescription,
    url,
    image: absoluteUrl(destination.heroImage),
    touristType:
      countryCode === 'IN'
        ? 'Leisure and pilgrimage travellers from India'
        : 'International holiday and honeymoon travellers from India',
    includesAttraction: destination.topAttractions.map((attraction) => ({
      '@type': 'TouristAttraction',
      name: attraction.name,
      description: attraction.description,
      image: absoluteUrl(attraction.image),
    })),
    address: {
      '@type': 'PostalAddress',
      addressRegion: destination.state,
      addressCountry: countryCode,
    },
  };

  return schema;
}

/**
 * TouristTrip for a package page, with one subTrip per itinerary day — the
 * schema.org-sanctioned way to express a multi-day itinerary.
 *
 * NO aggregateRating, deliberately, for two independent reasons:
 *
 * 1. Policy. The rating and reviewCount fields in destinationsData and
 *    packagesData are placeholder values from when the site was built — they
 *    total well over ten thousand reviews, against a business with a handful of
 *    real ones. Google's review-snippet policy requires ratings genuinely
 *    collected from users; marking up invented counts is spammy structured data
 *    and risks a manual action against the whole site.
 * 2. It buys nothing anyway. Review snippets are only supported on a fixed list
 *    of types (Book, Course, Event, HowTo, LocalBusiness, Movie, Product,
 *    Recipe, SoftwareApplication and a few others). Neither TouristTrip nor
 *    TouristDestination is on it, so Google would ignore the field even if the
 *    numbers were real.
 *
 * To turn ratings on later: collect genuine reviews, display them on the page,
 * and mark them up on a type Google actually supports — the TravelAgency
 * (LocalBusiness) block, via ORGANIZATION_RATING_ENABLED in siteConfig.ts.
 */
export function touristTripSchema(pkg: Package, canonicalPath: string): JsonLd {
  const url = absoluteUrl(canonicalPath);
  const schema: JsonLd = {
    '@type': 'TouristTrip',
    '@id': `${url}#trip`,
    name: pkg.title,
    description: pkg.overview,
    url,
    image: absoluteUrl(pkg.heroImage),
    touristType: pkg.tripType,
    provider: { '@id': ORGANIZATION_ID },
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: pkg.itinerary.length,
      itemListElement: pkg.itinerary.map((day) => ({
        '@type': 'ListItem',
        position: day.dayNumber,
        item: {
          '@type': 'TouristTrip',
          name: `Day ${day.dayNumber}: ${day.title}`,
          description: day.description,
        },
      })),
    },
    subTrip: pkg.itinerary.map((day) => ({
      '@type': 'TouristTrip',
      name: `Day ${day.dayNumber}: ${day.title}`,
      description: day.description,
    })),
    offers: {
      '@type': 'Offer',
      price: String(pkg.startingPrice),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url,
      // The stored price includes tax, so the markup says so. This has to track
      // GST_NOTE and the price printed on the page: a shopper who sees one
      // figure in a search result and a different one on the page is the exact
      // failure this field exists to prevent.
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: String(pkg.startingPrice),
        priceCurrency: 'INR',
        valueAddedTaxIncluded: true,
      },
      description:
        `Starting price per person on twin sharing for a ${pkg.durationNights}N/${pkg.durationDays}D ` +
        `${pkg.destination} package, including tax.`,
    },
  };

  return schema;
}

export function guideArticleSchema(guide: TravelGuide): JsonLd {
  const url = absoluteUrl(`/guides/${guide.slug}`);
  const published = parsePublishedDate(guide.publishedDate);
  const modified = new Date().toISOString().slice(0, 10);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: guide.title,
    description: guide.excerpt,
    url,
    image: absoluteUrl(guide.heroImage),
    datePublished: published,
    dateModified: modified,
    author: { '@type': 'Person', name: guide.author.name, jobTitle: guide.author.role },
    publisher: { '@id': ORGANIZATION_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: guide.destinationName,
    ...(guide.focusKeyword ? { keywords: [guide.focusKeyword, ...(guide.secondaryKeywords ?? [])].join(', ') } : {}),
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', 'article p'],
    },
  };
}

/**
 * Guide data stores human dates like "August 2026". Schema.org wants ISO-8601,
 * so month-year strings become the first of that month; anything unparseable is
 * dropped rather than guessed.
 */
function parsePublishedDate(raw: string): string | undefined {
  const parsed = new Date(`1 ${raw}`);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  const direct = new Date(raw);
  return Number.isNaN(direct.getTime()) ? undefined : direct.toISOString().slice(0, 10);
}

export function itemListSchema(
  name: string,
  items: { name: string; url: string }[],
): JsonLd | null {
  if (!items.length) return null;
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}

export function taxiServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  lowPrice: number;
  highPrice: number;
}): JsonLd {
  return {
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: absoluteUrl(params.path),
    provider: { '@id': ORGANIZATION_ID },
    areaServed: [
      { '@type': 'City', name: 'New Delhi' },
      { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
      { '@type': 'State', name: 'Rajasthan' },
      { '@type': 'State', name: 'Uttarakhand' },
      { '@type': 'State', name: 'Himachal Pradesh' },
      { '@type': 'State', name: 'Uttar Pradesh' },
      { '@type': 'Country', name: 'India' },
    ],
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: params.lowPrice,
      highPrice: params.highPrice,
      availability: 'https://schema.org/InStock',
    },
  };
}

/** Wraps the page's blocks into one @graph document, the form Google prefers. */
export function buildGraph(blocks: (JsonLd | null | undefined)[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': blocks.filter(Boolean),
  });
}
