import React from 'react';
import { Car, Users, MapPin, Phone, MessageCircle, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { PRIMARY_PHONE, PRIMARY_PHONE_DISPLAY, WHATSAPP_NUMBER } from '../lib/seo/siteConfig';
import { CabFareCalculator } from './CabFareCalculator';

export type CabServiceMode = 'cab' | 'tempo' | 'sightseeing';

interface CabServicesPageProps {
  mode: CabServiceMode;
  onNavigate: (view: string, param?: string) => void;
  onRequestQuote: (summary: string, destination?: string) => void;
}

const FLEET_RATES = [
  { vehicle: 'AC Sedan (Swift Dzire / Aura)', seats: '4 + 1 Driver', rateKm: '₹11 / km', minKm: '250 km/day', driverBat: '₹300 / day', bestFor: 'Couples, Solo & Airport Transfers' },
  { vehicle: 'AC SUV (Maruti Ertiga)', seats: '6 + 1 Driver', rateKm: '₹14 / km', minKm: '250 km/day', driverBat: '₹400 / day', bestFor: 'Small Families & Weekend Trips' },
  { vehicle: 'AC Innova Crysta', seats: '6/7 + 1 Driver', rateKm: '₹18 / km', minKm: '250 km/day', driverBat: '₹500 / day', bestFor: 'Hills, Corporate & Long Highway Tours' },
  { vehicle: 'Luxury SUV (Toyota Fortuner)', seats: '6 + 1 Driver', rateKm: '₹35 / km', minKm: '250 km/day', driverBat: '₹600 / day', bestFor: 'VIP Travel, Weddings & Executive Visits' },
];

const TEMPO_RATES = [
  { vehicle: '9-Seater Maharaja Tempo Traveller', seats: '9 + 1 Driver', rateKm: '₹22 / km', minKm: '250 km/day', driverBat: '₹500 / day', bestFor: 'Family Groups & Hill Trips' },
  { vehicle: '12-Seater Pushback Tempo Traveller', seats: '12 + 1 Driver', rateKm: '₹24 / km', minKm: '250 km/day', driverBat: '₹500 / day', bestFor: 'Manali, Shimla, Nainital & Jaipur' },
  { vehicle: '17-Seater AC Tempo Traveller', seats: '17 + 1 Driver', rateKm: '₹26 / km', minKm: '250 km/day', driverBat: '₹600 / day', bestFor: 'Corporate Offsites & Wedding Guests' },
  { vehicle: '20 / 26-Seater Tempo Traveller', seats: '20–26 + 1 Driver', rateKm: '₹30–34 / km', minKm: '250 km/day', driverBat: '₹700 / day', bestFor: 'Chardham Yatra & College Groups' },
  { vehicle: 'Force Urbania Luxury Van (12/17S)', seats: '12–17 + 1 Driver', rateKm: '₹34 / km', minKm: '250 km/day', driverBat: '₹700 / day', bestFor: 'Premium Executive & NRI Group Tours' },
];

const OUTSTATION_ROUTES = [
  { route: 'Delhi to Agra Same-Day / 2D', dist: '230 km (1-way)', sedan: '₹4,999', crysta: '₹7,999', slug: '/tour-packages/mathura-vrindavan-agra-taj-mahal-tour-package-3d2n' },
  { route: 'Delhi to Jaipur Pink City', dist: '280 km (1-way)', sedan: '₹5,499', crysta: '₹8,999', slug: '/tour-packages/golden-triangle-delhi-agra-jaipur-tour-package-5d4n' },
  { route: 'Delhi to Haridwar & Rishikesh', dist: '240 km (1-way)', sedan: '₹5,299', crysta: '₹8,499', slug: '/tour-packages/haridwar-rishikesh-mussoorie-weekend-tour-package-4d3n' },
  { route: 'Delhi to Kainchi Dham & Nainital', dist: '310 km (1-way)', sedan: '₹7,499', crysta: '₹11,999', slug: '/tour-packages/kainchi-dham-neem-karoli-baba-nainital-tour-package-3d2n' },
  { route: 'Delhi to Jim Corbett National Park', dist: '245 km (1-way)', sedan: '₹6,499', crysta: '₹10,499', slug: '/tour-packages/jim-corbett-jungle-safari-nainital-weekend-tour-package-3d2n' },
  { route: 'Delhi to Khatu Shyam Ji & Salasar', dist: '275 km (1-way)', sedan: '₹5,999', crysta: '₹9,499', slug: '/tour-packages/khatu-shyam-ji-salasar-balaji-jaipur-tour-package-3d2n' },
];

const SIGHTSEEING_TOURS = [
  { title: 'Delhi Full-Day City Darshan (8 Hrs / 80 km)', places: 'Red Fort, India Gate, Qutub Minar, Lotus Temple, Akshardham & Humayun Tomb', sedan: '₹2,499', crysta: '₹3,999', guide: '/guides/delhi-to-outstation-cab-tempo-traveller-fare-per-km-guide' },
  { title: 'Same-Day Agra Taj Mahal Sunrise Tour', places: 'Taj Mahal, Agra Fort, Mehtab Bagh & Baby Taj via Yamuna Expressway', sedan: '₹4,999', crysta: '₹7,999', guide: '/guides/delhi-to-agra-taj-mahal-same-day-tour-package-cab-cost' },
  { title: 'Jaipur Full-Day Heritage Sightseeing', places: 'Amber Fort, Jal Mahal, Hawa Mahal, City Palace, Jantar Mantar & Birla Mandir', sedan: '₹2,499', crysta: '₹3,999', guide: '/guides/jaipur-local-sightseeing-cab-fare-full-day-tour-cost' },
  { title: 'Udaipur Lakes & Palaces City Tour', places: 'City Palace, Lake Pichola, Jagdish Temple, Saheliyon Ki Bari & Fateh Sagar', sedan: '₹2,499', crysta: '₹3,999', guide: '/guides/udaipur-local-sightseeing-cab-fare-city-palace-lake-pichola' },
  { title: 'Mathura, Vrindavan & Gokul Darshan', places: 'Shri Krishna Janmabhoomi, Banke Bihari Mandir, Prem Mandir & ISKCON', sedan: '₹3,499', crysta: '₹5,499', guide: '/guides/delhi-to-mathura-vrindavan-weekend-tour-package-cab-cost' },
  { title: 'Haridwar & Rishikesh Spiritual Day Tour', places: 'Har Ki Pauri Ganga Aarti, Laxman Jhula, Ram Jhula & Beatles Ashram', sedan: '₹4,999', crysta: '₹7,999', guide: '/guides/delhi-to-haridwar-rishikesh-cab-fare-tour-package-cost' },
];

export const CabServicesPage: React.FC<CabServicesPageProps> = ({
  mode,
  onNavigate,
  onRequestQuote,
}) => {
  const isTempo = mode === 'tempo';
  const isSightseeing = mode === 'sightseeing';

  const heading = isTempo
    ? 'Tempo Traveller & Force Urbania Rental in Delhi NCR'
    : isSightseeing
    ? 'Same-Day & Local Sightseeing Cab Tours'
    : 'Outstation Cab & Taxi Service in Delhi NCR';

  const subheading = isTempo
    ? '9, 12, 17, 20 & 26-Seater AC Tempo Travellers and Luxury Force Urbania with verified highway drivers for family, pilgrimage & corporate trips.'
    : isSightseeing
    ? 'Fixed-price full-day local sightseeing tours in Delhi, Agra, Jaipur, Udaipur, Mathura-Vrindavan & Haridwar with clean AC cabs.'
    : 'Transparent per-km outstation taxi service, IGI Airport & Railway Station transfers from Dwarka Mod, New Delhi — Sedan, Ertiga & Innova Crysta.';

  const rows = isTempo ? TEMPO_RATES : FLEET_RATES;

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-deep-emerald via-emerald-950 to-midnight-blue text-white p-7 sm:p-10 shadow-xl border border-luxury-gold/25">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luxury-gold/20 border border-luxury-gold/40 text-luxury-gold text-xs font-bold uppercase tracking-wider mb-4">
          {isTempo ? <Users className="w-3.5 h-3.5" /> : isSightseeing ? <MapPin className="w-3.5 h-3.5" /> : <Car className="w-3.5 h-3.5" />}
          <span>Safar Trails Fleet • New Delhi</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          {heading}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-stone-200 max-w-3xl leading-relaxed">
          {subheading}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onRequestQuote(heading, isTempo ? 'Tempo Traveller Delhi' : isSightseeing ? 'Sightseeing Tour' : 'Outstation Cab Delhi')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-luxury-gold text-midnight-blue font-bold text-sm hover:bg-amber-400 transition-colors cursor-pointer"
          >
            <span>Get Instant Cab Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Safar Trails, I need pricing for ${heading}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp {PRIMARY_PHONE_DISPLAY}</span>
          </a>
          <a
            href={`tel:${PRIMARY_PHONE}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Cross-hub tabs */}
        <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap gap-2 text-xs">
          <a
            href="/cab-service"
            onClick={(e) => { e.preventDefault(); onNavigate('cab-service'); }}
            className={`px-3.5 py-2 rounded-lg font-semibold transition-colors ${mode === 'cab' ? 'bg-white text-midnight-blue' : 'bg-white/10 text-stone-200 hover:bg-white/20'}`}
          >
            Outstation Cab Rates
          </a>
          <a
            href="/tempo-traveller"
            onClick={(e) => { e.preventDefault(); onNavigate('tempo-traveller'); }}
            className={`px-3.5 py-2 rounded-lg font-semibold transition-colors ${mode === 'tempo' ? 'bg-white text-midnight-blue' : 'bg-white/10 text-stone-200 hover:bg-white/20'}`}
          >
            Tempo Traveller & Urbania
          </a>
          <a
            href="/sightseeing-tours"
            onClick={(e) => { e.preventDefault(); onNavigate('sightseeing-tours'); }}
            className={`px-3.5 py-2 rounded-lg font-semibold transition-colors ${mode === 'sightseeing' ? 'bg-white text-midnight-blue' : 'bg-white/10 text-stone-200 hover:bg-white/20'}`}
          >
            City Sightseeing Tours
          </a>
          <a
            href="/cab-fare-calculator"
            onClick={(e) => { e.preventDefault(); onNavigate('cab-fare-calculator'); }}
            className="px-3.5 py-2 rounded-lg font-semibold transition-colors bg-luxury-gold/20 border border-luxury-gold/50 text-luxury-gold hover:bg-luxury-gold hover:text-midnight-blue"
          >
            Instant Fare Calculator
          </a>
        </div>
      </section>

      {/* Embedded Instant Fare Calculator */}
      {!isSightseeing && (
        <section>
          <CabFareCalculator
            compact
            defaultVehicleId={isTempo ? 'tempo-12' : 'sedan'}
            onRequestQuote={onRequestQuote}
          />
        </section>
      )}

      {/* Rate Card Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
            {isTempo ? 'Tempo Traveller & Force Urbania Fare Chart (Delhi NCR)' : 'Transparent Per-KM Taxi Fare Chart (Delhi NCR)'}
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <ShieldCheck className="w-4 h-4" />
            Zero Hidden Charges • Verified Drivers
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-stone-100 text-stone-700 text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">Vehicle Type</th>
                <th className="py-3.5 px-4 font-bold">Capacity</th>
                <th className="py-3.5 px-4 font-bold">Rate / KM</th>
                <th className="py-3.5 px-4 font-bold">Min. Running</th>
                <th className="py-3.5 px-4 font-bold">Driver Allowance</th>
                <th className="py-3.5 px-4 font-bold">Best For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {rows.map((r) => (
                <tr key={r.vehicle} className="hover:bg-stone-50">
                  <td className="py-3.5 px-4 font-bold text-midnight-blue">{r.vehicle}</td>
                  <td className="py-3.5 px-4 text-stone-600">{r.seats}</td>
                  <td className="py-3.5 px-4 font-extrabold text-emerald-700">{r.rateKm}</td>
                  <td className="py-3.5 px-4 text-stone-600">{r.minKm}</td>
                  <td className="py-3.5 px-4 text-stone-600">{r.driverBat}</td>
                  <td className="py-3.5 px-4 text-stone-600">{r.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-stone-500">
          * Toll tax, state border permit, and parking charges apply at actuals (or included in all-inclusive package quotes). Hill routes may include AC off-mode on steep climbs.
        </p>
      </section>

      {/* Sightseeing or Outstation Routes Grid */}
      {isSightseeing ? (
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
            Popular Same-Day & City Sightseeing Cab Tours
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SIGHTSEEING_TOURS.map((t) => (
              <div key={t.title} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-bold text-base text-midnight-blue">{t.title}</h3>
                  <p className="mt-2 text-xs text-stone-600 leading-relaxed">{t.places}</p>
                </div>
                <div className="pt-3 border-t border-stone-100 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-stone-500">Sedan: <strong className="text-emerald-700 text-sm">{t.sedan}</strong></span>
                    <span className="text-stone-500">Innova Crysta: <strong className="text-midnight-blue text-sm">{t.crysta}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onRequestQuote(t.title, t.title)}
                      className="flex-1 py-2 rounded-lg bg-deep-emerald text-white text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
                    >
                      Book Sightseeing Cab
                    </button>
                    <a
                      href={t.guide}
                      onClick={(e) => { e.preventDefault(); onNavigate('guide-detail', t.guide.replace('/guides/', '')); }}
                      className="px-3 py-2 rounded-lg border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                    >
                      Guide
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
            Top Outstation Cab Routes from Delhi NCR
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {OUTSTATION_ROUTES.map((r) => (
              <div key={r.route} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-base text-midnight-blue">{r.route}</h3>
                  <span className="text-[11px] font-semibold bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md shrink-0">{r.dist}</span>
                </div>
                <div className="flex items-center justify-between text-xs pt-2 border-t border-stone-100">
                  <span className="text-stone-600">Sedan from <strong className="text-emerald-700 text-sm">{r.sedan}</strong></span>
                  <span className="text-stone-600">Crysta from <strong className="text-midnight-blue text-sm">{r.crysta}</strong></span>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestQuote(`${r.route} Cab Booking`, r.route)}
                  className="w-full py-2 rounded-lg bg-deep-emerald text-white text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
                >
                  Check Live Cab Fare
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trust checklist */}
      <section className="rounded-2xl bg-stone-100 border border-stone-200 p-6 sm:p-8">
        <h2 className="text-lg sm:text-xl font-bold text-midnight-blue mb-4">
          Why Book Cabs & Tempo Travellers with Safar Trails?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-stone-700">
          {[
            '24×7 IGI Airport & Railway Station Pickup',
            'Commercial Yellow-Plate Verified Fleet',
            'Hill-Experienced Polite Local Drivers',
            'Instant WhatsApp Dispatch & Live Tracking',
          ].map((item) => (
            <div key={item} className="flex items-start gap-2.5 bg-white p-4 rounded-xl border border-stone-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
