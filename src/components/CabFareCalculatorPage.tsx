import React from 'react';
import { ArrowRight, Calculator, MapPin, ShieldCheck, Car, Users } from 'lucide-react';
import { CabFareCalculator } from './CabFareCalculator';

interface CabFareCalculatorPageProps {
  onNavigate: (view: string, param?: string) => void;
  onRequestQuote: (summary: string, destination?: string) => void;
}

const SPIRITUAL_AND_POPULAR_GUIDES = [
  {
    title: 'Delhi to Kainchi Dham & Nainital Cab Cost',
    meta: '320 km • From ₹8,500 (2D/1N Sedan)',
    slug: 'delhi-to-kainchi-dham-neem-karoli-baba-nainital-cab-cost',
  },
  {
    title: 'Delhi to Khatu Shyam Ji & Salasar Balaji Cab Cost',
    meta: '275 km • From ₹6,500 (Sedan / Innova)',
    slug: 'delhi-to-khatu-shyam-ji-salasar-balaji-tour-package-cab-cost',
  },
  {
    title: 'Delhi to Mehandipur Balaji Same-Day Cab Guide',
    meta: '265 km (NE4) • From ₹5,800 Round Trip',
    slug: 'delhi-to-mehandipur-balaji-cab-cost-darshan-guide',
  },
  {
    title: 'Delhi to Prem Mandir, Barsana & Govardhan Cab Cost',
    meta: '165 km • From ₹3,800 (1D / 2D Braj Darshan)',
    slug: 'delhi-to-prem-mandir-barsana-govardhan-parikrama-cab-cost',
  },
  {
    title: 'Delhi to Ayodhya Ram Mandir & Varanasi Cab Cost',
    meta: '690 km • 4D/3N Sedan, Innova & Tempo Traveller',
    slug: 'delhi-to-ayodhya-ram-mandir-varanasi-cab-tour-package-cost',
  },
  {
    title: 'Delhi to Amritsar Golden Temple & Wagah Cab Cost',
    meta: '455 km • From ₹10,500 (2D/3D Round Trip)',
    slug: 'delhi-to-amritsar-golden-temple-wagah-border-cab-cost-guide',
  },
  {
    title: 'Delhi to Manali Package & Cab/Volvo Cost Guide',
    meta: '530 km • Volvo from ₹9,499 | Cab from ₹13,500',
    slug: 'delhi-to-manali-tour-package-price-distance-guide',
  },
  {
    title: 'Delhi to Haridwar & Rishikesh Cab Fare Guide',
    meta: '240 km • From ₹5,299 (Ganga Aarti Weekend)',
    slug: 'delhi-to-haridwar-rishikesh-cab-fare-tour-package-cost',
  },
];

const CALCULATOR_FAQS = [
  {
    q: 'How is outstation cab fare calculated from Delhi?',
    a: 'Outstation cabs and Tempo Travellers from Delhi are billed per kilometre (starting ₹11/km for AC Sedan, ₹18/km for Innova Crysta, ₹24/km for 12-Seater Tempo Traveller) with a standard 250 km/day minimum running rule plus daily driver allowance. Tolls, state border taxes, and parking are billed at actuals or bundled into a fixed all-inclusive quote.',
  },
  {
    q: 'Can I get a fixed all-inclusive price without worrying about km readings?',
    a: 'Yes! Click "Send Exact Quote on WhatsApp" in the calculator above and our Delhi travel desk will share a written all-inclusive fixed package rate (including tolls, state tax, fuel, and driver allowance) within 15 minutes.',
  },
  {
    q: 'Is AC turned off in hills for Innova Crysta or Tempo Traveller?',
    a: 'In steep hill climbs (like Manali, Shimla, Nainital, or Chardham), AC is paused only during steep uphill climbs for engine safety and kept on throughout highway stretches and plains.',
  },
  {
    q: 'How do I confirm my cab or Tempo Traveller booking with Safar Trails?',
    a: 'You confirm with a small advance after receiving a written quote on WhatsApp (+91 80766 65782). Driver name, mobile number, and vehicle RC details are shared 12–24 hours before pickup.',
  },
];

export const CabFareCalculatorPage: React.FC<CabFareCalculatorPageProps> = ({
  onNavigate,
  onRequestQuote,
}) => {
  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Compact Hero */}
      <section className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-deep-emerald text-xs font-bold uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5" />
          <span>Free Delhi NCR Outstation Fare Tool</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-midnight-blue tracking-tight leading-tight">
          Delhi Outstation Cab &amp; Tempo Traveller Fare Calculator
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl leading-relaxed">
          Check instant round-trip and one-way taxi fares from Delhi NCR for AC Sedan (₹11/km), Maruti Ertiga (₹14/km), Toyota Innova Crysta (₹18/km), 9–20 Seater Tempo Travellers, and Force Urbania — with transparent per-person cost breakdown.
        </p>

        {/* Cross-hub links */}
        <div className="pt-2 flex flex-wrap gap-2 text-xs">
          <a
            href="/cab-service"
            onClick={(e) => { e.preventDefault(); onNavigate('cab-service'); }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-midnight-blue font-semibold transition-colors"
          >
            <Car className="w-3.5 h-3.5" />
            Outstation Cab Rates
          </a>
          <a
            href="/tempo-traveller"
            onClick={(e) => { e.preventDefault(); onNavigate('tempo-traveller'); }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-midnight-blue font-semibold transition-colors"
          >
            <Users className="w-3.5 h-3.5" />
            Tempo Traveller &amp; Urbania
          </a>
          <a
            href="/spiritual-yatra-packages"
            onClick={(e) => { e.preventDefault(); onNavigate('spiritual-yatra-packages'); }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-midnight-blue font-semibold transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            Spiritual Yatra Packages
          </a>
        </div>
      </section>

      {/* Interactive Calculator */}
      <CabFareCalculator onRequestQuote={onRequestQuote} />

      {/* Popular Route Cost Guides Grid (Strong Internal Linking!) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
            Detailed Route &amp; Cab Cost Guides from Delhi
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <ShieldCheck className="w-4 h-4" />
            Updated 2026–27 Highway Rates
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SPIRITUAL_AND_POPULAR_GUIDES.map((g) => (
            <a
              key={g.slug}
              href={`/guides/${g.slug}`}
              onClick={(e) => { e.preventDefault(); onNavigate('guide-detail', g.slug); }}
              className="group rounded-2xl border border-stone-200 bg-white p-4 hover:border-deep-emerald hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div>
                <h3 className="text-sm font-bold text-midnight-blue group-hover:text-deep-emerald leading-snug">
                  {g.title}
                </h3>
                <p className="text-xs text-stone-500 mt-1.5">{g.meta}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-deep-emerald">
                Read full route guide
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
          Outstation Cab Billing FAQs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CALCULATOR_FAQS.map((item) => (
            <div key={item.q} className="rounded-2xl border border-stone-200 bg-white p-5 space-y-2">
              <h3 className="text-sm font-bold text-midnight-blue">{item.q}</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
