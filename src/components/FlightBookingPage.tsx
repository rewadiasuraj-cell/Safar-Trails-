import React, { useState } from 'react';
import {
  Plane,
  Calendar,
  Users,
  MessageCircle,
  Phone,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Globe,
  Headphones,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { PRIMARY_PHONE, PRIMARY_PHONE_DISPLAY, WHATSAPP_NUMBER } from '../lib/seo/siteConfig';
import { trackPhoneCallClick, trackWhatsAppClick } from '../lib/analytics';

interface FlightBookingPageProps {
  onNavigate: (view: string, param?: string) => void;
  onRequestQuote: (summary: string, destination?: string) => void;
}

const POPULAR_ROUTES = [
  { from: 'Delhi (DEL)', to: 'Srinagar (SXR)', time: '1h 35m', type: 'Domestic', pkgSlug: 'kashmir-winter-snow-gulmarg-holiday-5d4n', label: 'Kashmir Packages' },
  { from: 'Delhi (DEL)', to: 'Goa (GOI / GOX)', time: '2h 35m', type: 'Domestic', pkgSlug: 'goa-christmas-new-year-winter-escape-4d3n', label: 'Goa Packages' },
  { from: 'Delhi (DEL)', to: 'Kochi (COK)', time: '3h 10m', type: 'Domestic', pkgSlug: 'kerala-backwaters-munnar-houseboat-escape', label: 'Kerala Packages' },
  { from: 'Delhi (DEL)', to: 'Port Blair (IXZ)', time: '3h 30m', type: 'Domestic', pkgSlug: 'andaman-islands-tropical-paradise', label: 'Andaman Packages' },
  { from: 'Delhi (DEL)', to: 'Dubai (DXB)', time: '3h 45m', type: 'International', pkgSlug: 'dubai-luxury-desert-safari-burj-khalifa-5d4n', label: 'Dubai Packages' },
  { from: 'Delhi (DEL)', to: 'Bali (DPS)', time: '8h 30m', type: 'International', pkgSlug: 'bali-ubud-kuta-honeymoon-tour-package-6d5n', label: 'Bali Packages' },
  { from: 'Delhi (DEL)', to: 'Bangkok / Phuket', time: '4h 15m', type: 'International', pkgSlug: 'thailand-bangkok-pattaya-coral-island-5d4n', label: 'Thailand Packages' },
  { from: 'Delhi (DEL)', to: 'Hanoi / Ho Chi Minh', time: '4h 30m', type: 'International', pkgSlug: 'vietnam-hanoi-halong-bay-danang-6d5n', label: 'Vietnam Packages' },
];

const QUICK_DESTINATIONS = [
  'Goa (GOI/GOX)',
  'Srinagar (SXR)',
  'Mumbai (BOM)',
  'Kochi (COK)',
  'Bagdogra (IXB)',
  'Leh (IXL)',
  'Dubai (DXB)',
  'Bali (DPS)',
  'Bangkok (BKK)',
  'Vietnam (HAN)',
];

const FLIGHT_FAQS = [
  {
    q: 'Why book flight tickets through Safar Trails instead of online portals?',
    a: 'You get transparent fares with zero surprise convenience-fee spikes, access to special corporate & group airfares (9+ passengers), instant WhatsApp support for date changes or cancellations, and combo savings when bundled with hotels and airport cabs.',
  },
  {
    q: 'Do you offer group flight ticket booking for weddings, families & corporate teams?',
    a: 'Yes! For 9 or more passengers travelling together on domestic or international routes, our Delhi air-ticketing desk secures special airline group-series fares with flexible name submission windows.',
  },
  {
    q: 'Can I book Flight + Hotel + Cab holiday packages together?',
    a: 'Yes. Most of our Kashmir, Goa, Kerala, Andaman, Dubai, Bali, Thailand, and Vietnam guests book return flights together with verified hotels and airport transfers for one unified itinerary and 24x7 WhatsApp support.',
  },
  {
    q: 'How do I receive my e-ticket and invoice?',
    a: 'Immediately after confirmation, we share your verified airline PNR e-ticket and GST-compliant tax invoice directly on WhatsApp and email.',
  },
];

export const FlightBookingPage: React.FC<FlightBookingPageProps> = ({
  onNavigate,
  onRequestQuote,
}) => {
  const [tripType, setTripType] = useState<'oneway' | 'round' | 'group'>('round');
  const [fromCity, setFromCity] = useState('New Delhi (DEL)');
  const [toCity, setToCity] = useState('Goa (GOI/GOX)');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState('2 Adults');
  const [cabin, setCabin] = useState('Economy');

  const tripLabel =
    tripType === 'oneway' ? 'One-Way' : tripType === 'round' ? 'Round Trip' : 'Group Booking (9+ Pax)';

  const summary = `Flight Enquiry: ${fromCity} → ${toCity} | ${tripLabel} | ${passengers} | ${cabin}${
    departDate ? ` | Depart: ${departDate}` : ''
  }${tripType !== 'oneway' && returnDate ? ` | Return: ${returnDate}` : ''}`;

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Safar Trails! Please share the best available flight fare:\n\n• Route: ${fromCity} → ${toCity}\n• Trip Type: ${tripLabel}\n• Passengers: ${passengers}\n• Cabin: ${cabin}\n• Departure: ${departDate || 'Flexible'}\n${
      tripType !== 'oneway' ? `• Return: ${returnDate || 'Flexible'}\n` : ''
    }\nPlease also let me know if Flight + Hotel combo offers are available.`
  )}`;

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Hero + Instant Flight Enquiry Card */}
      <section className="rounded-3xl bg-gradient-to-br from-midnight-blue via-deep-emerald to-emerald-950 text-white p-6 sm:p-10 shadow-xl border border-luxury-gold/25">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
          {/* Left Copy */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luxury-gold/20 border border-luxury-gold/40 text-luxury-gold text-xs font-bold uppercase tracking-wider">
              <Plane className="w-3.5 h-3.5" />
              <span>Domestic, International &amp; Group Air Ticketing • New Delhi</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Flight Ticket Booking Agency in Delhi NCR
            </h1>
            <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
              Book domestic &amp; international air tickets, corporate &amp; wedding group fares (9+ seats), and Flight + Hotel holiday combos with zero hidden charges and real human WhatsApp support from our Dwarka Mor, New Delhi travel desk.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5 bg-white/10 rounded-xl p-3 border border-white/15">
                <ShieldCheck className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <span>Verified PNR &amp; GST Tax Invoice on WhatsApp</span>
              </div>
              <div className="flex items-start gap-2.5 bg-white/10 rounded-xl p-3 border border-white/15">
                <Briefcase className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <span>Special Group &amp; Corporate Airfares (9+ Pax)</span>
              </div>
              <div className="flex items-start gap-2.5 bg-white/10 rounded-xl p-3 border border-white/15">
                <Headphones className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <span>24x7 Human Help for Reschedule &amp; Web Check-in</span>
              </div>
              <div className="flex items-start gap-2.5 bg-white/10 rounded-xl p-3 border border-white/15">
                <Sparkles className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                <span>Extra Savings on Flight + Hotel + Cab Combos</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`tel:${PRIMARY_PHONE}`}
                onClick={() => trackPhoneCallClick('flight_booking_hero')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Air Ticketing Desk: {PRIMARY_PHONE_DISPLAY}</span>
              </a>
              <a
                href="/packages"
                onClick={(e) => { e.preventDefault(); onNavigate('packages'); }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-luxury-gold/20 hover:bg-luxury-gold/30 border border-luxury-gold/40 text-luxury-gold font-bold text-xs sm:text-sm transition-colors"
              >
                <span>Browse Tour Packages</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Instant Flight Fare Enquiry Card */}
          <div className="rounded-2xl bg-white text-stone-900 p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-base sm:text-lg font-extrabold text-midnight-blue">
                  Check Best Flight Fare
                </p>
                <p className="text-xs text-stone-500">
                  Live fare quote on WhatsApp within 10 minutes
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                Zero Convenience Fee*
              </span>
            </div>

            {/* Trip type pills */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-stone-100 border border-stone-200">
              {([
                ['round', 'Round Trip'],
                ['oneway', 'One-Way'],
                ['group', 'Group (9+)'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTripType(id);
                    if (id === 'group') setPassengers('10+ Group Passengers');
                    else if (passengers.startsWith('10+')) setPassengers('2 Adults');
                  }}
                  className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    tripType === id ? 'bg-midnight-blue text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* From / To */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="flt-from" className="block text-xs font-bold text-stone-700 mb-1">
                  From City / Airport
                </label>
                <input
                  id="flt-from"
                  type="text"
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold text-midnight-blue focus:outline-none focus:ring-2 focus:ring-deep-emerald"
                />
              </div>
              <div>
                <label htmlFor="flt-to" className="block text-xs font-bold text-stone-700 mb-1">
                  To City / Airport
                </label>
                <input
                  id="flt-to"
                  type="text"
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold text-midnight-blue focus:outline-none focus:ring-2 focus:ring-deep-emerald"
                />
              </div>
            </div>

            {/* Quick destination chips */}
            <div className="flex flex-wrap gap-1.5">
              {QUICK_DESTINATIONS.map((dest) => (
                <button
                  key={dest}
                  type="button"
                  onClick={() => setToCity(dest)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                    toCity === dest
                      ? 'bg-deep-emerald text-white border-deep-emerald'
                      : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {dest.split(' (')[0]}
                </button>
              ))}
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="flt-depart" className="block text-xs font-bold text-stone-700 mb-1">
                  Departure Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="flt-depart"
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 text-sm text-midnight-blue focus:outline-none focus:ring-2 focus:ring-deep-emerald"
                  />
                </div>
              </div>
              {tripType !== 'oneway' && (
                <div>
                  <label htmlFor="flt-return" className="block text-xs font-bold text-stone-700 mb-1">
                    Return Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="flt-return"
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 text-sm text-midnight-blue focus:outline-none focus:ring-2 focus:ring-deep-emerald"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Passengers & Cabin */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="flt-pax" className="block text-xs font-bold text-stone-700 mb-1">
                  Passengers
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="flt-pax"
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm font-semibold text-midnight-blue bg-white focus:outline-none focus:ring-2 focus:ring-deep-emerald"
                  >
                    <option>1 Adult</option>
                    <option>2 Adults</option>
                    <option>3–4 Travellers</option>
                    <option>5–8 Family/Group</option>
                    <option>10+ Group Passengers</option>
                    <option>20+ Wedding/Corporate</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="flt-cabin" className="block text-xs font-bold text-stone-700 mb-1">
                  Cabin Class
                </label>
                <select
                  id="flt-cabin"
                  value={cabin}
                  onChange={(e) => setCabin(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm font-semibold text-midnight-blue bg-white focus:outline-none focus:ring-2 focus:ring-deep-emerald"
                >
                  <option>Economy</option>
                  <option>Premium Economy</option>
                  <option>Business Class</option>
                </select>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('flight_booking_form', `${fromCity} to ${toCity}`)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Best Flight Fare on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onRequestQuote(summary, `${fromCity} to ${toCity} Flight`)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-midnight-blue hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>Request Callback Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Domestic & International Flight + Package Combos */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
              Popular Domestic &amp; International Flight Routes from Delhi
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Book standalone air tickets or bundle with verified hotels &amp; airport transfers for extra combo savings.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <Globe className="w-4 h-4" />
            All Major Airlines • IndiGo, Air India, Akasa, Emirates &amp; More
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POPULAR_ROUTES.map((r) => (
            <div
              key={`${r.from}-${r.to}`}
              className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm hover:border-deep-emerald hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div>
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    r.type === 'International'
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {r.type}
                </span>
                <h3 className="text-sm font-extrabold text-midnight-blue mt-2">
                  {r.from} → {r.to}
                </h3>
                <p className="text-xs text-stone-500 mt-1">Direct / Connecting • ~{r.time}</p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs">
                <a
                  href={`/tour-packages/${r.pkgSlug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate('package-detail', r.pkgSlug); }}
                  className="font-bold text-deep-emerald hover:underline"
                >
                  {r.label}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setFromCity(r.from);
                    setToCity(r.to);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="font-bold text-midnight-blue hover:text-deep-emerald cursor-pointer"
                >
                  Check Fare →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Book With Safar Trails */}
      <section className="rounded-3xl bg-stone-50 border border-stone-200 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
          Complete Air Ticketing &amp; Holiday Support Under One Roof
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-stone-700">
          <div className="bg-white rounded-2xl p-5 border border-stone-200 space-y-2">
            <p className="font-bold text-midnight-blue flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Domestic &amp; International Flights
            </p>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Instant ticketing on IndiGo, Air India, Vistara/Air India Express, Akasa, Emirates, Etihad, Singapore Airlines &amp; more with transparent fare rules.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-stone-200 space-y-2">
            <p className="font-bold text-midnight-blue flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Group &amp; Corporate Airfares
            </p>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Dedicated group desk for destination weddings, family yatras, school/college trips &amp; corporate offsites with GST billing.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-stone-200 space-y-2">
            <p className="font-bold text-midnight-blue flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Visa, Hotels &amp; Airport Cabs
            </p>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Pair your flight with Dubai/Bali/Thailand/Vietnam e-visa support, curated stays, and reliable IGI Airport pickup &amp; drop cabs.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-midnight-blue">
          Flight Ticket Booking FAQs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FLIGHT_FAQS.map((item) => (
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
