import React from 'react';
import {
  ArrowRight,
  Bus,
  Calendar,
  CheckCircle2,
  IndianRupee,
  MapPin,
  Sparkles,
  Star,
} from 'lucide-react';
import { EX_DELHI_PAGES, ExDelhiPageConfig } from '../../data/exDelhiPagesData';
import { packagesData } from '../../data/packagesData';
import { Package } from '../../types';
import { GST_NOTE } from '../../lib/seo/siteConfig';

interface ExDelhiLandingPageProps {
  slug: string;
  onNavigate: (view: string, param?: string) => void;
  onSelectPackage: (pkg: Package) => void;
  onOpenQuoteModal: (summary: string, destination?: string) => void;
}

/**
 * Programmatic Ex-Delhi & Group tour package landing page.
 * Targets high-intent departure-city queries ("... tour packages from Delhi")
 * with transport options, matching curated packages, and FAQs.
 */
export const ExDelhiLandingPage: React.FC<ExDelhiLandingPageProps> = ({
  slug,
  onNavigate,
  onSelectPackage,
  onOpenQuoteModal,
}) => {
  const page: ExDelhiPageConfig =
    EX_DELHI_PAGES.find((p) => p.slug === slug) ?? EX_DELHI_PAGES[0];
  const matchedPackages = packagesData.filter(page.packageFilter);

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-midnight-blue via-slate-900 to-deep-emerald text-white p-7 sm:p-10 shadow-xl border border-luxury-gold/25">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luxury-gold/20 border border-luxury-gold/40 text-luxury-gold text-xs font-bold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{page.badge} • {matchedPackages.length} Packages</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          {page.h1}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-stone-200 max-w-3xl leading-relaxed">
          {page.intro}
        </p>

        {/* Key Departure Metrics */}
        <div className="mt-6 flex flex-wrap gap-3 text-xs sm:text-sm">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15">
            <MapPin className="w-4 h-4 text-luxury-gold" aria-hidden="true" />
            <span>{page.distanceAndTime}</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15">
            <Calendar className="w-4 h-4 text-luxury-gold" aria-hidden="true" />
            <span>Ideal: {page.idealDuration}</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15">
            <IndianRupee className="w-4 h-4 text-luxury-gold" aria-hidden="true" />
            <span>From ₹{page.startingPrice.toLocaleString('en-IN')}/person ({GST_NOTE})</span>
          </div>
        </div>

        {/* Quick Ex-Delhi Navigation Pills */}
        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          {EX_DELHI_PAGES.map((item) => (
            <a
              key={item.slug}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.slug);
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors ${
                item.slug === page.slug
                  ? 'bg-luxury-gold text-midnight-blue font-bold'
                  : 'bg-white/10 text-stone-200 hover:bg-white/20'
              }`}
            >
              {item.title}
            </a>
          ))}
        </div>
      </section>

      {/* Delhi NCR Transport & Pickup Options */}
      <section className="rounded-2xl bg-[#F2F8FC] border border-sky-100 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-deep-emerald">
              <Bus className="w-4 h-4" aria-hidden="true" />
              <span>Departure Options from Delhi NCR</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
              How You Can Travel from Delhi, Gurugram &amp; Noida
            </h2>
            <ul className="space-y-2 text-sm text-stone-700">
              {page.transportOptions.map((opt) => (
                <li key={opt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{opt}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenQuoteModal(
                `Requesting ${page.title} quote from Delhi NCR`,
                page.destinationName,
              )
            }
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-warm-orange hover:brightness-105 text-cta-ink font-bold text-sm shadow-md transition-all cursor-pointer"
          >
            <span>Get Ex-Delhi Quote in 30 Mins</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Curated Packages Grid */}
      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-serif font-bold text-stone-900">
              Curated {page.title}
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              Every itinerary below can be customised for your Delhi departure dates, group size, and hotel category.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchedPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="group rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-stone-100">
                <img
                  src={pkg.heroImage}
                  alt={pkg.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {pkg.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-midnight-blue/90 text-white text-[11px] font-bold">
                    {pkg.badge}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 text-white text-xs font-semibold">
                  {pkg.durationNights}N / {pkg.durationDays}D
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                    <span className="font-semibold text-deep-emerald">{pkg.destination}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                      {pkg.ratings ?? 4.8}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-stone-900 leading-snug">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 line-clamp-2">{pkg.overview}</p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] text-stone-500 block">Starting from</span>
                    <span className="text-lg font-extrabold text-stone-900">
                      ₹{pkg.startingPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-stone-500"> /person</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-midnight-blue hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
          Frequently Asked Questions — {page.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {page.faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl bg-stone-50 border border-stone-200/80 p-4">
              <h3 className="text-sm font-bold text-stone-900">{faq.question}</h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
