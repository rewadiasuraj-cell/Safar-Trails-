import React from 'react';
import { Sparkles, Calendar, Star, ArrowRight, IndianRupee, CheckCircle2 } from 'lucide-react';
import { packagesData } from '../../data/packagesData';
import { Package } from '../../types';

export type PackageCategoryKey = 'winter' | 'honeymoon' | 'family' | 'weekend' | 'spiritual' | 'international';

interface PackageCategoryPageProps {
  category: PackageCategoryKey;
  onNavigate: (view: string, param?: string) => void;
  onSelectPackage: (pkg: Package) => void;
  onOpenQuoteModal: (summary: string, destination?: string) => void;
}

const INTERNATIONAL_SLUGS = new Set(['dubai', 'bali', 'thailand', 'vietnam']);

interface CategoryMeta {
  title: string;
  subtitle: string;
  badge: string;
  filter: (pkg: Package) => boolean;
  faqs: { question: string; answer: string }[];
}

export const CATEGORY_CONFIG: Record<PackageCategoryKey, CategoryMeta> = {
  winter: {
    title: 'Winter Tour Packages in India & Snow Package Holidays (2026–2027)',
    subtitle:
      'Snowfall escapes in Manali (Solang Valley, Atal Tunnel & Sissu), Kashmir (Gulmarg & heated Dal Lake houseboats), Auli skiing, plus warm winter sun in Jaisalmer desert camps, Goa & Kerala — starting ₹8,999/person.',
    badge: 'Winter Specials',
    filter: (pkg) =>
      /winter|december|january|february|snow/i.test(pkg.season) ||
      ['kashmir-winter-snow-gulmarg-holiday-5d4n', 'manali-snow-atal-tunnel-sissu-winter-package-4d3n', 'jaisalmer-jodhpur-winter-desert-camp-tour-4d3n', 'goa-christmas-new-year-winter-escape-4d3n', 'auli-himalayan-retreat'].includes(pkg.slug),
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
  },
  honeymoon: {
    title: 'Honeymoon Tour Packages in India & Abroad',
    subtitle:
      'Romantic houseboats in Kashmir, private pool villas in Bali & Kerala, beach sunsets in Goa & Andaman, and royal lake palaces in Udaipur — hand-planned for couples.',
    badge: 'Couples & Newlyweds',
    filter: (pkg) => pkg.tripType.includes('Honeymoon') || pkg.tripType.includes('Couple'),
    faqs: [
      {
        question: 'Which are the best honeymoon destinations in India for December–March?',
        answer:
          'Kashmir (Srinagar houseboat & Gulmarg snow), Manali-Solang, Kerala (Munnar & Alleppey houseboat), Udaipur, Andaman Islands, and Goa are top-rated winter honeymoon picks.',
      },
      {
        question: 'Are candlelight dinners, flower bed decoration and private cabs included?',
        answer:
          'Yes, all Safar Trails honeymoon itineraries can be customised with private AC cab transfers, honeymoon cake, flower bed decoration, and candlelight dinner.',
      },
    ],
  },
  family: {
    title: 'Family Holiday & Tour Packages India',
    subtitle:
      'Comfortable multi-day family itineraries with verified 3★/4★ hotels, kid-friendly pacing, private Innova Crysta or Tempo Traveller, and 24×7 support.',
    badge: 'Family & Kids Friendly',
    filter: (pkg) => pkg.tripType.includes('Family'),
    faqs: [
      {
        question: 'What vehicle options do you offer for family tour packages?',
        answer:
          'Families can choose AC Sedans (up to 4 guests), Maruti Ertiga or Toyota Innova Crysta (6–7 guests), or 9/12/17-seater Tempo Travellers for joint families.',
      },
      {
        question: 'Can we customise hotel categories and meal plans for elderly parents?',
        answer:
          'Yes! We adjust pacing, select ground-floor or lift-equipped hotels, and include breakfast & dinner (MAP) or pure-veg meal options on request.',
      },
    ],
  },
  weekend: {
    title: 'Weekend Getaways & Short Tours from Delhi NCR',
    subtitle:
      'Crisp 2-to-4 day road trips from Delhi NCR to Kainchi Dham, Jim Corbett, Nainital, Shimla, Mathura-Agra, Khatu Shyam Ji & Jaipur — leave Friday night or Saturday morning.',
    badge: '2D–4D Weekend Escapes',
    filter: (pkg) => pkg.tripType.includes('Weekend') || pkg.durationDays <= 4,
    faqs: [
      {
        question: 'Which weekend trips from Delhi can be done in 3 days / 2 nights?',
        answer:
          'Kainchi Dham & Nainital, Jim Corbett Safari & Nainital, Shimla Kufri, Mathura-Vrindavan-Agra, and Khatu Shyam Ji-Salasar-Jaipur fit comfortably in a 3D/2N weekend.',
      },
    ],
  },
  spiritual: {
    title: 'Spiritual & Pilgrimage Yatra Packages India',
    subtitle:
      'Trusted pilgrimage tours with early-morning darshan planning, clean family hotels and experienced drivers — Chardham Yatra, Kainchi Dham, Khatu Shyam, Varanasi-Ayodhya & Mathura.',
    badge: 'Sacred Yatra & Darshan',
    filter: (pkg) => pkg.tripType.includes('Spiritual'),
    faqs: [
      {
        question: 'Do your pilgrimage packages include VIP darshan or registration assistance?',
        answer:
          'For Chardham Yatra and temple circuits, our team assists with yatra registration, early-morning temple drop timings, and clean pure-veg accommodation near the shrines.',
      },
    ],
  },
  international: {
    title: 'International Holiday Packages from India',
    subtitle:
      'Hassle-free international tours to Dubai, Bali, Thailand & Vietnam with airport transfers, island tours, visa guidance, and Indian-friendly meal & hotel options.',
    badge: 'Visa & Transfers Assisted',
    filter: (pkg) => INTERNATIONAL_SLUGS.has(pkg.destinationSlug || ''),
    faqs: [
      {
        question: 'Do international packages include visa assistance and airport transfers?',
        answer:
          'Yes, all Safar Trails international packages include private/SIC airport transfers, guided sightseeing, and complete visa documentation support (or visa-on-arrival guidance for Thailand & Bali).',
      },
    ],
  },
};

const THEME_TABS: { key: PackageCategoryKey | 'all'; label: string; href: string }[] = [
  { key: 'all', label: 'All Packages (50)', href: '/packages' },
  { key: 'winter', label: 'Winter Specials', href: '/winter-tour-packages' },
  { key: 'honeymoon', label: 'Honeymoon', href: '/honeymoon-packages' },
  { key: 'family', label: 'Family Tours', href: '/family-tour-packages' },
  { key: 'weekend', label: 'Weekend Getaways', href: '/weekend-getaways' },
  { key: 'spiritual', label: 'Spiritual & Yatra', href: '/spiritual-yatra-packages' },
  { key: 'international', label: 'International', href: '/international-tour-packages' },
];

export const PackageCategoryPage: React.FC<PackageCategoryPageProps> = ({
  category,
  onNavigate,
  onSelectPackage,
  onOpenQuoteModal,
}) => {
  const meta = CATEGORY_CONFIG[category];
  const filtered = packagesData.filter(meta.filter);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Category Header */}
      <section className="rounded-3xl bg-gradient-to-br from-midnight-blue via-slate-900 to-deep-emerald text-white p-7 sm:p-10 shadow-xl border border-luxury-gold/25">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luxury-gold/20 border border-luxury-gold/40 text-luxury-gold text-xs font-bold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{meta.badge} • {filtered.length} Packages</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          {meta.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-stone-200 max-w-3xl leading-relaxed">
          {meta.subtitle}
        </p>

        {/* Theme Pills */}
        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          {THEME_TABS.map((tab) => (
            <a
              key={tab.key}
              href={tab.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(tab.key === 'all' ? 'packages' : tab.href.slice(1));
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors ${
                tab.key === category
                  ? 'bg-luxury-gold text-midnight-blue font-bold'
                  : 'bg-white/10 text-stone-200 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </section>

      {/* Packages Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((pkg) => (
          <article
            key={pkg.id}
            className="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <a
                href={`/tour-packages/${pkg.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPackage(pkg);
                }}
                className="block relative h-52 bg-stone-100 overflow-hidden"
              >
                <img
                  src={pkg.heroImage}
                  alt={pkg.title}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-midnight-blue/85 text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-luxury-gold" />
                  {pkg.durationDays}D / {pkg.durationNights}N
                </span>
                <span className="absolute top-3 right-3 bg-white/95 text-midnight-blue text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {pkg.ratings}
                </span>
              </a>

              <div className="p-5 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  {pkg.destination} • {pkg.hotelCategory}
                </div>
                <h2 className="text-base font-bold text-midnight-blue leading-snug">
                  <a
                    href={`/tour-packages/${pkg.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPackage(pkg);
                    }}
                    className="hover:text-deep-emerald transition-colors"
                  >
                    {pkg.title}
                  </a>
                </h2>
                <p className="text-xs text-stone-600 line-clamp-2">{pkg.overview}</p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] text-stone-500">Starting from</div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-extrabold text-midnight-blue flex items-center">
                    <IndianRupee className="w-4 h-4" />
                    {pkg.startingPrice.toLocaleString('en-IN')}
                  </span>
                  {pkg.originalPrice && (
                    <span className="text-xs text-stone-400 line-through">
                      ₹{pkg.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuoteModal(pkg.title, pkg.destination)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-deep-emerald text-white text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Yatra-style Price Comparison Table */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
          Package Price &amp; Duration Comparison
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-stone-100 text-stone-700 text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">Tour Package</th>
                <th className="py-3.5 px-4 font-bold">Duration</th>
                <th className="py-3.5 px-4 font-bold">Starting Price</th>
                <th className="py-3.5 px-4 font-bold">Best Season</th>
                <th className="py-3.5 px-4 font-bold">Ideal For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {filtered.slice(0, 12).map((pkg) => (
                <tr key={pkg.id} className="hover:bg-stone-50">
                  <td className="py-3 px-4 font-semibold text-midnight-blue">
                    <a
                      href={`/tour-packages/${pkg.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPackage(pkg);
                      }}
                      className="hover:underline text-deep-emerald"
                    >
                      {pkg.title}
                    </a>
                  </td>
                  <td className="py-3 px-4 text-stone-600">{pkg.durationDays}D / {pkg.durationNights}N</td>
                  <td className="py-3 px-4 font-bold text-emerald-700">₹{pkg.startingPrice.toLocaleString('en-IN')}</td>
                  <td className="py-3 px-4 text-stone-600">{pkg.season}</td>
                  <td className="py-3 px-4 text-stone-600">{pkg.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <section className="rounded-2xl bg-stone-100 border border-stone-200 p-6 sm:p-8 space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-midnight-blue">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {meta.faqs.map((faq) => (
            <div key={faq.question} className="bg-white rounded-xl p-4 border border-stone-200 space-y-1.5">
              <div className="flex items-start gap-2 font-bold text-sm text-midnight-blue">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{faq.question}</span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed pl-6">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
