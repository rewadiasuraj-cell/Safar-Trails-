import React, { useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Phone,
  Send,
  ShieldCheck,
  User,
  MapPin,
  Calendar,
  Users,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  formatAttributionNote,
  trackPhoneCallClick,
  trackQuoteFormSubmit,
  trackQuoteFormSuccess,
  trackWhatsAppClick,
} from '../lib/analytics';
import { PRIMARY_PHONE, PRIMARY_PHONE_DISPLAY, WHATSAPP_NUMBER } from '../lib/seo/siteConfig';

const POPULAR_DESTINATIONS = [
  'Kashmir',
  'Manali',
  'Auli',
  'Jaisalmer',
  'Goa',
  'Kerala',
  'Rajasthan',
  'Shimla',
  'Darjeeling & Sikkim',
  'Andaman',
  'Chardham Yatra',
  'Dubai',
  'Bali',
  'Thailand',
  'Vietnam',
];

const TRAVELLER_OPTIONS = [
  '2 Adults (Couple/Honeymoon)',
  'Family (3–5 Travellers)',
  'Friends / Group (6+)',
  'Tempo Traveller / Corporate',
  'Solo Traveller',
];

interface SubmittedLead {
  leadId: string;
  whatsappUrl: string;
}

/**
 * Compact above-the-fold booking & trip query card rendered inside HeroSection
 * so visitors can submit basic trip details immediately on landing.
 */
export const HeroQuickQueryForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDates, setTravelDates] = useState('');
  const [travellers, setTravellers] = useState('2 Adults (Couple/Honeymoon)');
  const [honeypot, setHoneypot] = useState('');
  const [dateActive, setDateActive] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<SubmittedLead | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const buildAttributedNotes = () => {
    const attrNote = formatAttributionNote();
    const base = 'Submitted via Homepage Top Quick Query Form';
    return attrNote ? `${base}\n\n${attrNote}` : base;
  };

  const sendQuoteEmailFallback = (leadId: string, destLabel: string) => {
    fetch('/api/send-quote-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        leadId,
        name,
        phone,
        email: '',
        destination: destLabel,
        travelDates: travelDates || 'Flexible',
        travellers,
        budget: 'To be discussed',
        specialNotes: buildAttributedNotes(),
        itinerarySummary: '',
        website_hp: honeypot,
      }),
    }).catch((err) => {
      console.error('Hero quote email fallback failed:', err);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and phone / WhatsApp number.');
      return;
    }

    const destLabel = destination.trim() || 'Custom India / International Trip';
    setIsSubmitting(true);
    setErrorMsg(null);
    trackQuoteFormSubmit(destLabel, 'hero_quick_form');

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email: '',
          destination: destLabel,
          travelDates: travelDates || 'Flexible',
          travellers,
          budget: 'To be discussed',
          itinerarySummary: '',
          specialNotes: buildAttributedNotes(),
          website_hp: honeypot,
        }),
      });

      const data = await response.json();
      if (data.success) {
        trackQuoteFormSuccess(destLabel, data.leadId);
        setSubmittedLead({
          leadId: data.leadId,
          whatsappUrl:
            data.whatsappUrl ||
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hi Safar Trails! I submitted a trip query (#${data.leadId}) for ${destLabel}.\nDates: ${travelDates || 'Flexible'}\nTravellers: ${travellers}\nName: ${name} (${phone})`
            )}`,
        });
      } else {
        throw new Error(data.error || 'Submission failed');
      }
    } catch {
      const fallbackId = `ST-${Date.now().toString().slice(-6)}`;
      const encodedMsg = encodeURIComponent(
        `Hi Safar Trails! I want a trip quote for ${destLabel}.\nDates: ${travelDates || 'Flexible'}\nTravellers: ${travellers}\nName: ${name} (${phone})`
      );
      trackQuoteFormSuccess(destLabel, fallbackId);
      setSubmittedLead({
        leadId: fallbackId,
        whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`,
      });
      sendQuoteEmailFallback(fallbackId, destLabel);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedLead(null);
    setErrorMsg(null);
    setName('');
    setPhone('');
    setDestination('');
    setTravelDates('');
  };

  return (
    <div className="bg-white/98 backdrop-blur-md rounded-2xl sm:rounded-[22px] shadow-lg lg:shadow-[0_20px_55px_-15px_rgba(4,29,51,0.6)] border border-stone-200/90 lg:border-white/80 p-4 sm:p-5 w-full">
      {submittedLead ? (
        <div className="py-4 text-center space-y-3.5">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Query Received · #{submittedLead.leadId}
            </p>
            <h2 className="text-lg font-serif font-bold text-stone-900 mt-0.5">
              Thank you, {name}!
            </h2>
            <p className="text-xs text-stone-600 mt-1">
              Our travel specialist will call or WhatsApp you within 30 minutes with a custom plan.
            </p>
          </div>
          <a
            href={submittedLead.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('hero_quick_form_success', destination || 'Custom')}
            className="w-full py-2.5 px-4 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Send on WhatsApp Now</span>
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="text-xs font-semibold text-stone-500 hover:text-stone-800 underline underline-offset-4 cursor-pointer"
          >
            Submit another query
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-stone-900 leading-tight">
                Book or Enquire Now
              </h2>
              <p className="text-[11px] sm:text-xs text-stone-600 mt-0.5">
                Get custom itinerary &amp; pricing in 30 mins
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold uppercase tracking-wide shrink-0">
              <ShieldCheck className="w-3 h-3" aria-hidden="true" />
              Free Quote
            </span>
          </div>

          {errorMsg && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700 font-medium">
              {errorMsg}
            </div>
          )}

          {/* Honeypot */}
          <input
            type="text"
            name="website_hp"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            <div className="relative">
              <label htmlFor="hero-query-name" className="sr-only">Your Name</label>
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" aria-hidden="true" />
              <input
                id="hero-query-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name *"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50/70 text-sm text-stone-900 placeholder:text-stone-500 focus:bg-white focus:outline-none focus:border-deep-emerald focus:ring-2 focus:ring-deep-emerald/15"
              />
            </div>

            <div className="relative">
              <label htmlFor="hero-query-phone" className="sr-only">Phone or WhatsApp Number</label>
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" aria-hidden="true" />
              <input
                id="hero-query-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / WhatsApp (+91) *"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50/70 text-sm text-stone-900 placeholder:text-stone-500 focus:bg-white focus:outline-none focus:border-deep-emerald focus:ring-2 focus:ring-deep-emerald/15"
              />
            </div>
          </div>

          <div className="relative">
            <label htmlFor="hero-query-destination" className="sr-only">Destination</label>
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" aria-hidden="true" />
            <input
              id="hero-query-destination"
              type="text"
              list="hero-query-destinations"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Destination (e.g. Kashmir, Manali, Goa, Auli)"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50/70 text-sm text-stone-900 placeholder:text-stone-500 focus:bg-white focus:outline-none focus:border-deep-emerald focus:ring-2 focus:ring-deep-emerald/15"
            />
            <datalist id="hero-query-destinations">
              {POPULAR_DESTINATIONS.map((dest) => (
                <option key={dest} value={dest} />
              ))}
            </datalist>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="relative">
              <label htmlFor="hero-query-date" className="sr-only">Travel Date</label>
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" aria-hidden="true" />
              <input
                id="hero-query-date"
                type={dateActive || travelDates ? 'date' : 'text'}
                value={travelDates}
                onFocus={() => setDateActive(true)}
                onBlur={() => setDateActive(false)}
                onChange={(e) => setTravelDates(e.target.value)}
                placeholder="Travel Date"
                className="w-full pl-8 pr-2 py-2.5 rounded-xl border border-stone-200 bg-stone-50/70 text-xs sm:text-sm text-stone-900 placeholder:text-stone-500 focus:bg-white focus:outline-none focus:border-deep-emerald focus:ring-2 focus:ring-deep-emerald/15"
              />
            </div>

            <div className="relative">
              <label htmlFor="hero-query-travellers" className="sr-only">Travellers</label>
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" aria-hidden="true" />
              <select
                id="hero-query-travellers"
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="w-full pl-8 pr-2 py-2.5 rounded-xl border border-stone-200 bg-stone-50/70 text-xs sm:text-sm text-stone-900 focus:bg-white focus:outline-none focus:border-deep-emerald focus:ring-2 focus:ring-deep-emerald/15 cursor-pointer"
              >
                {TRAVELLER_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-warm-orange hover:brightness-105 disabled:opacity-70 text-cta-ink font-bold text-sm py-3 px-4 rounded-xl transition-all active:scale-[0.99] cursor-pointer shadow-[0_8px_22px_-8px_rgba(255,133,52,0.85)]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Get Free Callback &amp; Quote</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-between pt-0.5 text-[11px] text-stone-600">
            <a
              href={`tel:${PRIMARY_PHONE}`}
              onClick={() => trackPhoneCallClick('hero_quick_form')}
              className="inline-flex items-center gap-1 font-semibold hover:text-stone-900"
            >
              <Phone className="w-3 h-3 text-deep-emerald" aria-hidden="true" />
              <span>{PRIMARY_PHONE_DISPLAY}</span>
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Hi Safar Trails! I want to enquire about a trip${destination ? ` to ${destination}` : ''}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('hero_quick_form', destination || 'General')}
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
};
