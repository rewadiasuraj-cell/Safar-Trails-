import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TravelGuide, Package } from '../../types';
import { packagesData } from '../../data/packagesData';
import { AIIcon } from '../AIIcon';
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  Search,
  Sparkles,
  Info,
  Send,
  ChevronDown,
  HelpCircle,
  Phone,
  ShieldCheck
} from 'lucide-react';
import { formatPublishedDate } from '../../lib/seo/textUtils';
import { openWhatsApp } from '../../lib/contact';
import { GST_NOTE, PRIMARY_PHONE, PRIMARY_PHONE_DISPLAY } from '../../lib/seo/siteConfig';
import { trackPhoneCallClick } from '../../lib/analytics';

interface TravelGuideArticleViewProps {
  guide: TravelGuide;
  onBack: () => void;
  onSelectPackage: (pkg: Package) => void;
  onStartAIPlan: (destinationName: string) => void;
  onOpenQuoteModal: (summary?: string) => void;
}

export const TravelGuideArticleView: React.FC<TravelGuideArticleViewProps> = ({
  guide,
  onBack,
  onSelectPackage,
  onStartAIPlan,
  onOpenQuoteModal
}) => {
  const [quickSearch, setQuickSearch] = useState('');
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({ 0: true });
  const [selectedPax, setSelectedPax] = useState<'2 Pax' | '4 Pax' | '6 Pax' | '12+ Group'>('4 Pax');
  const [selectedTripMode, setSelectedTripMode] = useState<'Full Package' | 'Cab Only'>('Full Package');

  // Detect pricing bullet lists (e.g. "4 Travellers (Family): ₹9,499/person")
  // so they render as scannable semantic <table> rows with 1-click WhatsApp quote.
  const parsePricingRows = (bullets?: string[]) => {
    if (!bullets || bullets.length < 2) return null;
    const parsed = bullets.map((bp) => {
      const idx = bp.indexOf(':');
      if (idx === -1) return null;
      const label = bp.slice(0, idx).trim();
      const value = bp.slice(idx + 1).trim();
      if (!label || !value || !/₹/.test(value)) return null;
      return { label, value };
    });
    const pricedCount = parsed.filter(Boolean).length;
    if (pricedCount < 2 || pricedCount < Math.ceil(bullets.length * 0.6)) return null;
    return parsed.filter((r): r is { label: string; value: string } => Boolean(r));
  };

  // Partition contentSections into standard article sections and FAQ accordion sections
  const faqHeaderIndex = guide.contentSections.findIndex(
    (sec) =>
      sec.heading.toLowerCase().includes('frequently asked questions') ||
      sec.heading.toLowerCase() === 'faqs'
  );

  const mainSections = faqHeaderIndex === -1
    ? guide.contentSections
    : guide.contentSections.slice(0, faqHeaderIndex);

  const faqHeaderSection = faqHeaderIndex !== -1
    ? guide.contentSections[faqHeaderIndex]
    : null;

  const faqItems = faqHeaderIndex !== -1
    ? guide.contentSections.slice(faqHeaderIndex + 1)
    : [];

  const hasFaqAccordion = faqHeaderIndex !== -1 && faqItems.length > 0;
  const sectionsToRender = hasFaqAccordion ? mainSections : guide.contentSections;

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const allFaqsOpen = faqItems.length > 0 && faqItems.every((_, i) => openFaqs[i]);
  const toggleAllFaqs = () => {
    if (allFaqsOpen) {
      setOpenFaqs({});
    } else {
      const next: Record<number, boolean> = {};
      faqItems.forEach((_, i) => {
        next[i] = true;
      });
      setOpenFaqs(next);
    }
  };

  // Find Category Related Packages matching destination or category tags
  const categoryRelatedPackages = packagesData.filter((p) =>
    guide.relatedPackageSlugs?.includes(p.slug) ||
    p.destination.toLowerCase() === guide.destinationName.toLowerCase() ||
    p.state.toLowerCase() === guide.destinationName.toLowerCase()
  );

  const displayPackages = categoryRelatedPackages.length > 0 
    ? categoryRelatedPackages 
    : packagesData.slice(0, 4);

  const handleWhatsAppShare = () =>
    openWhatsApp(
      `Hi Safar Trails! I just read your guide "${guide.title}". Can you help me plan this trip?`,
      'guide_article',
      guide.destinationName,
    );

  return (
    <article id="travel-guide-article-page" className="w-full pt-16 pb-24 bg-[#F2F8FC]">
      {/* Top Navigation & Search Bar */}
      <div className="w-full bg-white border-b border-stone-200 py-3.5 sticky top-16 z-20 shadow-2xs">
        <div className="w-full max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-900 hover:text-luxury-gold transition-colors cursor-pointer self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Blogs & Guides</span>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
              <input
                type="text"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    onBack();
                  }
                }}
                placeholder="Search blogs..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-stone-200 text-xs text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-luxury-gold bg-stone-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Article Header - ONLY ONE SINGLE HEADING */}
      <header className="w-full max-w-4xl xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex items-center gap-2 text-xs text-luxury-gold font-bold uppercase tracking-wider mb-3">
          <span>{guide.destinationName} Travel Guide</span>
          {guide.category && (
            <>
              <span className="text-stone-300">•</span>
              <span className="text-stone-600 font-semibold">{guide.category}</span>
            </>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 tracking-tight leading-[1.2]">
          {guide.title}
        </h1>

        {/* Author Bio & Date Bar */}
        <div className="mt-6 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* object-cover is right for the portrait photos some guides use, but it
                crops anything wide to its middle: /logo.svg is a 200x40 wordmark and
                rendered here as an unreadable sliver of "TRAVEL WITH TRUST". The
                brand-marked guides now point at the square /favicon.svg instead, and
                avatars are expected to be square. bg-white backs the transparent SVG. */}
            <img
              src={guide.author.avatar}
              alt={guide.author.name}
              className="w-11 h-11 rounded-full object-cover bg-white border border-stone-300"
            />
            <div>
              <div className="text-sm font-bold text-stone-900">{guide.author.name}</div>
              <div className="text-xs text-stone-500 font-medium">{guide.author.role}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-stone-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatPublishedDate(guide.publishedDate)}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{guide.readTime}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="w-full max-w-2xl sm:max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="rounded-2xl overflow-hidden shadow-xs border border-stone-200 aspect-[16/9] bg-stone-100">
          <img
            src={guide.heroImage}
            alt={guide.title}
            className="w-full h-full object-cover block"
          />
        </div>
      </div>

      {/* Article Content Sections */}
      <div className="w-full max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Intro Excerpt */}
        <p className="text-lg sm:text-xl text-stone-800 font-serif leading-relaxed italic border-l-3 border-luxury-gold pl-4">
          "{guide.excerpt}"
        </p>

        {/* Direct Above-the-Fold Route-Specific Inquiry Bar for Mobile, Organic & AI Visitors */}
        <div className="rounded-2xl bg-white border border-sky-200/90 p-4 sm:p-5 shadow-xs space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-deep-emerald">
                Instant {guide.destinationName} Quote in 15–30 Mins
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-0.5">
                Pick your group size &amp; tap WhatsApp for exact 2027 tax-inclusive rates:
              </p>
            </div>
            <a
              href={`tel:${PRIMARY_PHONE}`}
              onClick={() => trackPhoneCallClick(`guide_top_${guide.slug}`)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-midnight-blue hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all shrink-0 self-start sm:self-auto"
            >
              <Phone className="w-3.5 h-3.5 text-luxury-gold" aria-hidden="true" />
              <span>{PRIMARY_PHONE_DISPLAY}</span>
            </a>
          </div>

          {/* 2-Tap Group Size + Trip Mode Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {(['2 Pax', '4 Pax', '6 Pax', '12+ Group'] as const).map((pax) => (
              <button
                key={pax}
                type="button"
                onClick={() => setSelectedPax(pax)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedPax === pax
                    ? 'bg-midnight-blue text-white border-midnight-blue'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400'
                }`}
              >
                {pax}
              </button>
            ))}
            <span className="text-stone-300 hidden sm:inline">|</span>
            {(['Full Package', 'Cab Only'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSelectedTripMode(mode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedTripMode === mode
                    ? 'bg-orange-600 text-white border-orange-600'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  `Hi Safar Trails! I need a ${selectedTripMode} quote for "${guide.title}" (${selectedPax}). Please share exact 2027 tax-inclusive price & itinerary.`,
                  'guide_top_cta',
                  guide.destinationName,
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <span>Get {selectedPax} {selectedTripMode} on WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenQuoteModal(
                  `${selectedTripMode} (${selectedPax}) — Enquiring from ${guide.destinationName} guide: ${guide.title}`,
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-warm-orange hover:brightness-105 text-cta-ink text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Request Callback</span>
            </button>
          </div>

          <div className="pt-2.5 border-t border-stone-100 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-stone-600">
            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              GST Registered Delhi Agency
            </span>
            <span>• Tax-Inclusive Transparent Quotes</span>
            <span>• 24×7 On-Trip WhatsApp Support</span>
          </div>
        </div>

        {sectionsToRender.map((sec, idx) => {
          const pricingRows = parsePricingRows(sec.bulletPoints);
          return (
            <section key={idx} className="space-y-4 pt-2">
              <h2 className="text-2xl font-serif font-bold text-stone-900 tracking-tight">
                {sec.heading}
              </h2>
              <p className="text-stone-700 text-base leading-relaxed font-normal">
                {sec.content}
              </p>

              {pricingRows ? (
                <div className="overflow-x-auto bg-white rounded-2xl border border-stone-200 shadow-2xs">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-stone-50 border-b border-stone-200 text-xs font-bold text-stone-700">
                        <th className="py-3 px-4">Option / Group Size</th>
                        <th className="py-3 px-4">2027 Fare ({GST_NOTE})</th>
                        <th className="py-3 px-4 text-right">Quick Quote</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {pricingRows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-sky-50/40 transition-colors">
                          <td className="py-3 px-4 font-semibold text-stone-900">{row.label}</td>
                          <td className="py-3 px-4 text-stone-700 font-medium">{row.value}</td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() =>
                                openWhatsApp(
                                  `Hi Safar Trails! Please share exact quote for "${row.label}" (${row.value}) from your guide: ${guide.title}`,
                                  'guide_pricing_table',
                                  guide.destinationName,
                                )
                              }
                              className="inline-flex items-center px-3 py-1.5 rounded-lg bg-whatsapp hover:bg-whatsapp-hover text-white text-xs font-bold transition-colors cursor-pointer"
                            >
                              Book / Quote
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : sec.bulletPoints && sec.bulletPoints.length > 0 ? (
                <ul className="space-y-2 bg-white p-5 rounded-2xl border border-stone-200 text-sm text-stone-700 font-normal shadow-2xs">
                  {sec.bulletPoints.map((bp, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-luxury-gold font-bold text-base">•</span>
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {sec.image && (
                <div className="my-5 max-w-lg sm:max-w-xl mx-auto rounded-2xl overflow-hidden border border-stone-200 shadow-2xs aspect-[16/9] bg-stone-100">
                  <img
                    src={sec.image}
                    alt={sec.heading}
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                </div>
              )}

              {sec.highlightQuote && (
                <div className="p-4 rounded-xl bg-orange-50/70 text-stone-900 text-sm font-semibold border-l-3 border-luxury-gold">
                  💡 {sec.highlightQuote}
                </div>
              )}
            </section>
          );
        })}

        {/* Structured FAQs from guide.faqs (keeps visible page 100% synced with FAQPage JSON-LD) */}
        {!hasFaqAccordion && guide.faqs && guide.faqs.length > 0 && (
          <section className="pt-8 border-t border-stone-200 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-800 text-[10px] font-bold uppercase tracking-widest">
              <HelpCircle className="w-3.5 h-3.5 text-luxury-gold" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-stone-900 tracking-tight">
              Common Questions About {guide.destinationName}
            </h2>
            <div className="space-y-3">
              {guide.faqs.map((faq, idx) => {
                const isOpen = Boolean(openFaqs[idx]);
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'bg-white border-luxury-gold/60 shadow-sm'
                        : 'bg-white/90 border-stone-200 hover:border-stone-300 shadow-2xs'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none select-none hover:bg-stone-50/60 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="font-serif font-bold text-base sm:text-lg text-stone-900 tracking-tight">
                        {faq.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen ? 'bg-luxury-gold/15 text-luxury-gold' : 'bg-stone-100 text-stone-500'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-stone-100">
                        <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-normal">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Clickable FAQ Accordion Section */}
        {hasFaqAccordion && faqHeaderSection && (
          <section className="pt-8 border-t border-stone-200 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-800 text-[10px] font-bold uppercase tracking-widest">
                  <HelpCircle className="w-3.5 h-3.5 text-luxury-gold" />
                  <span>Frequently Asked Questions</span>
                </div>
                <button
                  type="button"
                  onClick={toggleAllFaqs}
                  className="text-xs font-semibold text-luxury-gold hover:text-stone-900 transition-colors cursor-pointer"
                >
                  {allFaqsOpen ? 'Collapse All' : 'Expand All'}
                </button>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight">
                {faqHeaderSection.heading}
              </h2>
              {faqHeaderSection.content && (
                <p className="text-stone-600 text-sm sm:text-base font-normal leading-relaxed">
                  {faqHeaderSection.content}
                </p>
              )}
            </div>

            <div className="space-y-3">
              {faqItems.map((item, idx) => {
                const isOpen = Boolean(openFaqs[idx]);
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'bg-white border-luxury-gold/60 shadow-sm'
                        : 'bg-white/90 border-stone-200 hover:border-stone-300 shadow-2xs'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none select-none hover:bg-stone-50/60 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="font-serif font-bold text-base sm:text-lg text-stone-900 tracking-tight">
                        {item.heading}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen ? 'bg-luxury-gold/15 text-luxury-gold' : 'bg-stone-100 text-stone-500'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-stone-100 space-y-3 animate-in fade-in duration-200">
                        {item.content && (
                          <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-normal">
                            {item.content}
                          </p>
                        )}

                        {item.bulletPoints && item.bulletPoints.length > 0 && (
                          <ul className="space-y-2 bg-[#F2F8FC] p-4 rounded-xl border border-stone-200/80 text-xs sm:text-sm text-stone-700 font-normal">
                            {item.bulletPoints.map((bp, bpIdx) => (
                              <li key={bpIdx} className="flex items-start gap-2.5">
                                <span className="text-luxury-gold font-bold text-base leading-none mt-0.5">•</span>
                                <span className="leading-relaxed">{bp}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.image && (
                          <div className="my-3 max-w-md mx-auto rounded-xl overflow-hidden border border-stone-200 aspect-[16/9] bg-stone-100">
                            <img
                              src={item.image}
                              alt={item.heading}
                              className="w-full h-full object-cover block"
                              loading="lazy"
                            />
                          </div>
                        )}

                        {item.highlightQuote && (
                          <div className="p-3.5 rounded-xl bg-orange-50/70 text-stone-900 text-xs sm:text-sm font-semibold border-l-3 border-luxury-gold">
                            💡 {item.highlightQuote}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Embedded Interactive AI Trip Planner Box */}
        <div className="my-10 bg-stone-900 text-white p-6 sm:p-8 rounded-2xl shadow-sm border border-stone-800 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest">
            <AIIcon className="w-3.5 h-3.5 text-white" />
            <span>Interactive Trip Planner</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-white tracking-tight">
            Inspired to visit {guide.destinationName}?
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-xl font-normal">
            Get an instant custom {guide.destinationName} day-by-day itinerary tailored to your group size, budget, and travel preferences.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => onStartAIPlan(guide.destinationName)}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-accent-ink text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#9A3412] transition-colors shadow-xs text-center"
            >
              <Sparkles className="w-4 h-4 text-white shrink-0" />
              <span className="whitespace-nowrap">Plan {guide.destinationName} Itinerary</span>
            </button>
            <button
              onClick={handleWhatsAppShare}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer transition-colors text-center"
            >
              <span>Ask Specialist on WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Frequently Asked Questions (AEO) */}
        {guide.faqs && guide.faqs.length > 0 && (
          <section aria-label="Frequently Asked Questions" className="pt-8 border-t border-stone-200 space-y-4">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {guide.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-2xs"
                >
                  <h3 className="text-sm sm:text-base font-bold text-stone-900">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Category Related Packages Section */}
        <div className="pt-10 border-t border-stone-200">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight">
              Category Related Packages
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Handcrafted tour packages matching {guide.destinationName} and related holiday experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {displayPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:border-luxury-gold transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-44 overflow-hidden">
                    <img 
                      src={pkg.heroImage} 
                      alt={pkg.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/80 text-white backdrop-blur-xs">
                      {pkg.durationDays}D / {pkg.durationNights}N
                    </span>
                    <span className="absolute bottom-3 left-3 text-white text-xs font-bold">
                      {pkg.hotelCategory}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-serif font-bold text-base text-stone-900 line-clamp-2 leading-snug">
                      <Link to={`/tour-packages/${pkg.slug}`} className="hover:text-gold-ink transition-colors">
                        {pkg.title}
                      </Link>
                    </h3>
                    <div className="text-sm font-black text-stone-900">
                      ₹{pkg.startingPrice.toLocaleString('en-IN')}{' '}
                      <span className="text-xs font-normal text-stone-500">/ person {GST_NOTE}</span>
                    </div>
                  </div>
                </div>

                {/* 2 CTA Buttons: More Info & Book Now */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2.5">
                  {/* A Link, not a button. The prerendered HTML already
                      carries this as an <a href> in its "Explore more" nav, so
                      a crawler followed a route from the guide to the package
                      that a reader could see but no crawler could follow, and
                      nobody could middle-click. Same navigation, same look. */}
                  <Link
                    to={`/tour-packages/${pkg.slug}`}
                    onClick={() => onSelectPackage(pkg)}
                    className="py-2.5 px-3 rounded-xl border border-stone-200 text-stone-800 font-bold text-xs uppercase tracking-wider hover:border-black hover:bg-stone-50 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5 text-stone-600" />
                    <span>More Info</span>
                  </Link>
                  <button
                    onClick={() => onOpenQuoteModal(`Booking Inquiry: ${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N - ₹${pkg.startingPrice})`)}
                    className="py-2.5 px-3 rounded-xl bg-accent-ink text-white font-bold text-xs uppercase tracking-wider hover:bg-[#9A3412] transition-colors shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-white" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default TravelGuideArticleView;
