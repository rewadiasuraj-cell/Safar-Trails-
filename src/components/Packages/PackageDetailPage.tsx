import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { packagesData } from '../../data/packagesData';
import { guidesData } from '../../data/guidesData';
import { GST_NOTE, PRIMARY_PHONE, PRIMARY_PHONE_DISPLAY } from '../../lib/seo/siteConfig';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { AIIcon } from '../AIIcon';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  MapPin,
  Compass,
  ShieldCheck,
  Car,
  Hotel,
  Utensils,
  Sparkles,
  Clock,
  Users,
  Share2,
  Check,
  Star,
  Info,
  PhoneCall,
  Sun,
  Sunrise,
  Moon,
  Lightbulb,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { openWhatsApp, whatsAppUrl } from '../../lib/contact';
import { formatAttributionNote, trackPhoneCallClick, trackQuoteFormSubmit, trackQuoteFormSuccess, trackWhatsAppClick } from '../../lib/analytics';
import { packageGallery } from '../../lib/packageMedia';
import { PackageGallery } from './PackageGallery';

interface PackageDetailPageProps {
  onStartAIPlan: (promptText?: string, destinationName?: string) => void;
  onOpenQuoteModal: (summary?: string, destinationName?: string) => void;
}

export const PackageDetailPage: React.FC<PackageDetailPageProps> = ({
  onStartAIPlan,
  onOpenQuoteModal
}) => {
  const navigate = useNavigate();
  const { slug = '', pkgSlug = '' } = useParams<{ slug?: string; pkgSlug?: string }>();

  // Destination travel guides for internal linking and context
  const relatedGuides = useMemo(() => {
    const currentPkg = packagesData.find(
      (p) => p.slug === (slug || pkgSlug)
    );
    if (!currentPkg) return [];
    return guidesData.filter(
      (g) =>
        g.relatedPackageSlugs?.includes(currentPkg.slug) ||
        g.destinationSlug === currentPkg.destinationSlug ||
        g.destinationName.toLowerCase() === currentPkg.destination.toLowerCase()
    );
  }, [slug, pkgSlug]);
  const targetSlug = pkgSlug || slug;
  const packageData = packagesData.find((p) => p.slug === targetSlug || p.id === targetSlug);

  const [activeTab, setActiveTab] = useState<'itinerary' | 'stays' | 'inclusions' | 'places' | 'durations' | 'faqs'>('itinerary');
  const [selectedHotelTier, setSelectedHotelTier] = useState<string>(packageData?.hotelCategory || 'Standard 3★');
  const [selectedVehicle, setSelectedVehicle] = useState<string>('Private AC Sedan (Dzire / Etios)');
  const [travellersCount, setTravellersCount] = useState<number>(2);
  const [expandedDays, setExpandedDays] = useState<Record<number, boolean>>({ 1: true });
  const [copiedLink, setCopiedLink] = useState(false);

  if (!packageData) {
    return (
      <div className="w-full min-h-[70vh] flex items-center justify-center bg-stone-50 px-4 py-24 text-center">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-stone-200">
          <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4 font-black text-2xl">
            404
          </div>
          <h1 className="text-2xl font-serif font-black text-stone-900 mb-2">Package Not Found</h1>
          <p className="text-xs sm:text-sm text-stone-600 mb-6">
            The tour package you are looking for "{targetSlug}" is not available or has moved.
          </p>
          <button
            onClick={() => navigate('/packages')}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-midnight-blue hover:bg-royal-navy text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Explore All Tour Packages</span>
          </button>
        </div>
      </div>
    );
  }

  // Dynamic calculated price based on selections
  let tierMultiplier = 1.0;
  if (selectedHotelTier.includes('Luxury') || selectedHotelTier.includes('5★')) {
    tierMultiplier = 1.65;
  } else if (selectedHotelTier.includes('Deluxe') || selectedHotelTier.includes('4★')) {
    tierMultiplier = 1.25;
  }

  let vehicleSurcharge = 0;
  if (selectedVehicle.includes('Innova') || selectedVehicle.includes('SUV')) {
    vehicleSurcharge = 1800;
  } else if (selectedVehicle.includes('Tempo')) {
    vehicleSurcharge = 4500;
  }

  const estimatedPerPersonPrice = Math.round(
    packageData.startingPrice * tierMultiplier + (vehicleSurcharge / Math.max(1, travellersCount))
  );
  const estimatedTotalPrice = estimatedPerPersonPrice * travellersCount;

  const toggleDay = (dayNum: number) => {
    setExpandedDays((prev) => ({
      ...prev,
      [dayNum]: !prev[dayNum]
    }));
  };

  const toggleAllDays = (expand: boolean) => {
    const next: Record<number, boolean> = {};
    packageData.itinerary.forEach((d) => {
      next[d.dayNumber] = expand;
    });
    setExpandedDays(next);
  };

  const areAllExpanded = useMemo(() => {
    return packageData.itinerary.every((d) => !!expandedDays[d.dayNumber]);
  }, [expandedDays, packageData.itinerary]);

  const handleCopyShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${packageData.title} | Safar Trails`,
        text: `Check out this holiday package: ${packageData.title} (${packageData.durationDays}D/${packageData.durationNights}N) starting at ₹${packageData.startingPrice.toLocaleString('en-IN')}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const formattedQuoteSummary = `${packageData.title} (${packageData.durationDays}D/${packageData.durationNights}N) - ${selectedHotelTier} stay with ${selectedVehicle} for ${travellersCount} guests (Est. ₹${estimatedTotalPrice.toLocaleString('en-IN')})`;

  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickDate, setQuickDate] = useState('');
  const [quickSubmitting, setQuickSubmitting] = useState(false);
  const [quickDone, setQuickDone] = useState(false);
  const [quickError, setQuickError] = useState<string | null>(null);

  const whatsappSummary = `*SafarTrails Expedition Booking Enquiry*\n\n` +
      `📦 *Package:* ${packageData.title}\n` +
      `📍 *Destination:* ${packageData.destination} (${packageData.durationDays}D/${packageData.durationNights}N)\n` +
      `🏨 *Stay Tier:* ${selectedHotelTier}\n` +
      `🚗 *Transport:* ${selectedVehicle}\n` +
      `👥 *Travellers:* ${travellersCount} Guests\n` +
      `💰 *Estimated Cost:* ₹${estimatedPerPersonPrice.toLocaleString('en-IN')}/person (Total: ₹${estimatedTotalPrice.toLocaleString('en-IN')})\n\n` +
      `_Please confirm hotel availability, custom dates, and provide the exact final quote!_`;

  const whatsappHref = whatsAppUrl(whatsappSummary);

  const handleWhatsApp = () => {
    openWhatsApp(whatsappSummary, 'package_detail', packageData.destination);
  };

  const handleQuickCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError(null);
    const digits = quickPhone.replace(/\D/g, '');
    if (!quickName.trim() || digits.length < 7) {
      setQuickError('Please enter your name and valid WhatsApp/phone number.');
      return;
    }
    setQuickSubmitting(true);
    trackQuoteFormSubmit(packageData.destination, 'package_inline');
    const attrNote = formatAttributionNote();
    const notesText = attrNote ? `${formattedQuoteSummary}\n\n${attrNote}` : formattedQuoteSummary;

    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: quickName.trim(),
          phone: quickPhone.trim(),
          destination: packageData.destination,
          travelDates: quickDate.trim() || 'Flexible',
          travellers: `${travellersCount} Guests`,
          budget: `₹${estimatedPerPersonPrice.toLocaleString('en-IN')}/person`,
          itinerarySummary: formattedQuoteSummary,
          specialNotes: notesText,
          website_hp: '',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Could not submit. Please WhatsApp or call us.');
      trackQuoteFormSuccess(packageData.destination, data.leadId);
      setQuickDone(true);
    } catch (err: any) {
      setQuickError(err?.message || 'Submission failed. Please call or WhatsApp directly.');
    } finally {
      setQuickSubmitting(false);
    }
  };

  const gallery = packageGallery(packageData);

  return (
    <div className="w-full min-h-screen bg-[#FBF9F5] text-stone-900 selection:bg-warm-orange/25 selection:text-stone-900">
      
      {/* TOP HEADER / BREADCRUMB STRIP */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-500 overflow-x-auto whitespace-nowrap">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 text-stone-700 hover:text-midnight-blue font-bold px-2 py-1 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer mr-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <span className="text-stone-300">/</span>
            <Link to="/" className="hover:text-midnight-blue transition-colors">Home</Link>
            <span className="text-stone-300">/</span>
            <Link to="/packages" className="hover:text-midnight-blue transition-colors">Tour Packages</Link>
            <span className="text-stone-300">/</span>
            <span className="font-semibold text-stone-900 truncate max-w-[200px] sm:max-w-xs">{packageData.title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCopyShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 text-xs font-semibold transition-all cursor-pointer"
              title="Share package"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-stone-600" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold transition-all cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Chat Expert</span>
            </button>
          </div>
        </div>
      </header>

      {/* HERO TITLE & BADGES BAR */}
      <section className="bg-white border-b border-stone-200 pt-6 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {packageData.badge && (
              <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-warm-orange text-cta-ink shadow-xs">
                {packageData.badge}
              </span>
            )}
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-stone-100 text-midnight-blue border border-stone-200 flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-warm-orange" />
              {packageData.durationDays} Days / {packageData.durationNights} Nights
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-light-blue text-deep-emerald border border-light-blue flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-deep-emerald" />
              {packageData.destination}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1 ml-auto">
              <Star className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
              <span>{packageData.ratings || 4.9} ({packageData.reviewCount || 128} reviews)</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-black text-stone-900 tracking-tight leading-tight mb-3">
            {packageData.title}
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-stone-600 font-normal max-w-4xl leading-relaxed whitespace-pre-line">
            {packageData.overview}
          </p>

          {/* Quick Features Row */}
          <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-stone-100 text-xs font-semibold text-stone-700">
            <span className="flex items-center gap-1.5 bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200/80">
              <Car className="w-4 h-4 text-warm-orange" />
              <span>Private Dedicated Cab</span>
            </span>
            <span className="flex items-center gap-1.5 bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200/80">
              <Hotel className="w-4 h-4 text-deep-emerald" />
              <span>Handpicked Verified Stays</span>
            </span>
            <span className="flex items-center gap-1.5 bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200/80">
              <Utensils className="w-4 h-4 text-warm-orange" />
              <span>Daily Breakfast & Dinner</span>
            </span>
            <span className="flex items-center gap-1.5 bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200/80">
              <Sparkles className="w-4 h-4 text-deep-emerald" />
              <span>100% Customizable Route</span>
            </span>
            <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Zero Hidden Surcharges</span>
            </span>
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY SHOWCASE */}
      {gallery.length > 0 && (
        <section className="bg-white border-b border-stone-200">
          <PackageGallery shots={gallery} destination={packageData.destination} />
        </section>
      )}

      {/* MAIN CONTENT + STICKY BOOKING CONSOLE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: ITINERARY, DETAILS, STAYS, INCLUSIONS (8 COLS) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* PACKAGE DETAILS QUICK SPECS */}
            {packageData.packageDetails && packageData.packageDetails.length > 0 && (
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-midnight-blue/10 text-midnight-blue flex items-center justify-center">
                    <Info className="w-4 h-4 text-midnight-blue" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-serif font-black text-stone-900">
                      Package Quick Details
                    </h2>
                    <p className="text-xs text-stone-500">Trip summary and essential holiday details</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {packageData.packageDetails.map((item, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-2xl bg-[#FBF9F5] border border-stone-200/80 flex items-start gap-2.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-deep-emerald shrink-0 mt-2" />
                      <div className="text-xs sm:text-sm">
                        <span className="font-bold text-stone-900 block">{item.label}</span>
                        <span className="text-stone-600 font-normal leading-snug">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TRIP HIGHLIGHTS BENTO */}
            {packageData.highlights && packageData.highlights.length > 0 && (
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-warm-orange/15 text-warm-orange flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-serif font-black text-stone-900">
                      Key Journey Highlights
                    </h2>
                    <p className="text-xs text-stone-500">Carefully curated experiences crafted for this route</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {packageData.highlights.map((hl, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#FBF9F5] border border-stone-200/80"
                    >
                      <span className="w-5 h-5 rounded-full bg-warm-orange/20 text-warm-orange flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                        ✓
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-stone-800 leading-snug">
                        {hl}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STICKY TAB NAVIGATION */}
            <div className="sticky top-14 sm:top-16 z-20 bg-white/95 backdrop-blur-md p-2 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab('itinerary')}
                className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === 'itinerary'
                    ? 'bg-midnight-blue text-white shadow-sm'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-warm-orange" />
                <span>Itinerary ({packageData.itinerary.length} Days)</span>
              </button>

              <button
                onClick={() => setActiveTab('inclusions')}
                className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === 'inclusions'
                    ? 'bg-midnight-blue text-white shadow-sm'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Inclusions & Exclusions</span>
              </button>

              {(packageData.topPlacesToVisit || packageData.thingsToDo || packageData.regionComparison) && (
                <button
                  onClick={() => setActiveTab('places')}
                  className={`flex-1 min-w-[120px] py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === 'places'
                      ? 'bg-midnight-blue text-white shadow-sm'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 text-warm-orange" />
                  <span>Places & Activities</span>
                </button>
              )}

              {packageData.packageDurations && packageData.packageDurations.length > 0 && (
                <button
                  onClick={() => setActiveTab('durations')}
                  className={`flex-1 min-w-[125px] py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === 'durations'
                      ? 'bg-midnight-blue text-white shadow-sm'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-deep-emerald" />
                  <span>Duration Options</span>
                </button>
              )}

              {packageData.hotelsAndStays && (
                <button
                  onClick={() => setActiveTab('stays')}
                  className={`flex-1 min-w-[110px] py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === 'stays'
                      ? 'bg-midnight-blue text-white shadow-sm'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <Hotel className="w-3.5 h-3.5 text-deep-emerald" />
                  <span>Hotels & Stays</span>
                </button>
              )}

              {packageData.faqs && packageData.faqs.length > 0 && (
                <button
                  onClick={() => setActiveTab('faqs')}
                  className={`flex-1 min-w-[90px] py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === 'faqs'
                      ? 'bg-midnight-blue text-white shadow-sm'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <Info className="w-3.5 h-3.5 text-deep-emerald" />
                  <span>FAQs & Info</span>
                </button>
              )}
            </div>

            {/* TAB 1: DAY BY DAY ITINERARY */}
            {activeTab === 'itinerary' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-stone-200">
                  <div>
                    <h2 className="text-base sm:text-lg font-serif font-black text-stone-900">
                      Detailed Itinerary
                    </h2>
                    <p className="text-xs text-stone-500">Day-by-day sightseeing and route schedule</p>
                  </div>
                  <button
                    onClick={() => toggleAllDays(!areAllExpanded)}
                    className="text-xs font-bold text-deep-emerald hover:text-royal-navy underline cursor-pointer px-2 py-1"
                  >
                    {areAllExpanded ? 'Collapse All' : 'Expand All'}
                  </button>
                </div>

                {/* Timeline Cards */}
                <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-stone-200">
                  {packageData.itinerary.map((day) => {
                    const isOpen = !!expandedDays[day.dayNumber];
                    return (
                      <div
                        key={day.dayNumber}
                        className="relative bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden transition-all duration-200 hover:border-stone-300"
                      >
                        {/* Timeline Pin Marker */}
                        <div className="absolute -left-6 sm:-left-8 top-5 w-6 h-6 rounded-full bg-white border-2 border-deep-emerald flex items-center justify-center shadow-xs z-10">
                          <span className="w-2 h-2 rounded-full bg-warm-orange" />
                        </div>

                        {/* Accordion Header */}
                        <button
                          type="button"
                          onClick={() => toggleDay(day.dayNumber)}
                          className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                        >
                          <div className="space-y-1.5 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="px-2.5 py-0.5 rounded-md bg-midnight-blue text-white text-[11px] font-black uppercase tracking-wider">
                                Day {day.dayNumber}
                              </span>
                              {day.location && (
                                <span className="text-xs font-semibold text-stone-500 flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5 text-warm-orange" />
                                  <span>{day.location}</span>
                                </span>
                              )}
                            </div>
                            <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900 leading-snug">
                              {day.title}
                            </h3>
                          </div>

                          <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center shrink-0 text-stone-600">
                            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </button>

                        {/* Expandable Content Body */}
                        {isOpen && (
                          <div className="px-5 sm:px-6 pb-6 pt-0 border-t border-stone-100 space-y-4">
                            {/* Description narrative */}
                            {day.description && (
                              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal pt-4 whitespace-pre-line">
                                {day.description}
                              </p>
                            )}

                            {/* Morning / Afternoon / Evening Activity Grid (only if present in data) */}
                            {(day.morningActivity || day.afternoonActivity || day.eveningActivity) && (
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FBF9F5] p-3.5 rounded-2xl border border-stone-200/80 text-xs">
                                {day.morningActivity && (
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-1 font-bold text-stone-900 text-[11px] uppercase tracking-wider text-warm-orange">
                                      <Sunrise className="w-3.5 h-3.5" />
                                      <span>Morning</span>
                                    </div>
                                    <p className="text-stone-600 text-[11px] leading-relaxed">{day.morningActivity}</p>
                                  </div>
                                )}
                                {day.afternoonActivity && (
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-1 font-bold text-stone-900 text-[11px] uppercase tracking-wider text-deep-emerald">
                                      <Sun className="w-3.5 h-3.5" />
                                      <span>Afternoon</span>
                                    </div>
                                    <p className="text-stone-600 text-[11px] leading-relaxed">{day.afternoonActivity}</p>
                                  </div>
                                )}
                                {day.eveningActivity && (
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-1 font-bold text-stone-900 text-[11px] uppercase tracking-wider text-purple-600">
                                      <Moon className="w-3.5 h-3.5" />
                                      <span>Evening</span>
                                    </div>
                                    <p className="text-stone-600 text-[11px] leading-relaxed">{day.eveningActivity}</p>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Insider Tip if present */}
                            {day.insiderTip && (
                              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900">
                                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                <div>
                                  <strong className="font-bold block">Trip Note:</strong>
                                  <span>{day.insiderTip}</span>
                                </div>
                              </div>
                            )}

                            {/* Stay & Meal Details Bar */}
                            {(day.stay || day.mealsIncluded || day.transfers) && (
                              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-stone-100 text-xs text-stone-600">
                                {day.stay && (
                                  <span className="flex items-center gap-1.5 font-medium">
                                    <Hotel className="w-4 h-4 text-deep-emerald" />
                                    <span>Stay: <strong>{day.stay}</strong></span>
                                  </span>
                                )}
                                {day.mealsIncluded && (
                                  <span className="flex items-center gap-1.5 font-medium">
                                    <Utensils className="w-4 h-4 text-warm-orange" />
                                    <span>Meals: <strong>{day.mealsIncluded}</strong></span>
                                  </span>
                                )}
                                {day.transfers && (
                                  <span className="flex items-center gap-1.5 font-medium">
                                    <Car className="w-4 h-4 text-stone-500" />
                                    <span>Transfer: <strong>{day.transfers}</strong></span>
                                  </span>
                                )}
                              </div>
                            )}

                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Important Travel Information if present */}
                {packageData.importantTravelInfo && packageData.importantTravelInfo.length > 0 && (
                  <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center font-bold">
                        <Info className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                          Important Travel Information
                        </h3>
                        <p className="text-xs text-stone-500">Essential itinerary guidelines and operational terms</p>
                      </div>
                    </div>

                    <ul className="space-y-2.5 pt-1">
                      {packageData.importantTravelInfo.map((info, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                          <span className="w-5 h-5 rounded-full bg-amber-500/15 text-amber-700 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                            •
                          </span>
                          <span className="leading-relaxed">{info}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: INCLUSIONS & EXCLUSIONS */}
            {activeTab === 'inclusions' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Inclusions */}
                <div className="bg-white p-6 sm:p-7 rounded-3xl border border-emerald-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-emerald-100">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-serif font-bold text-stone-900">What is Included</h3>
                      <span className="text-[11px] text-emerald-700">Covered in package</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {packageData.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                        <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">
                          ✓
                        </span>
                        <span className="leading-relaxed">{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusions */}
                <div className="bg-white p-6 sm:p-7 rounded-3xl border border-rose-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-rose-100">
                    <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center font-bold">
                      <XCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-serif font-bold text-stone-900">What is Excluded</h3>
                      <span className="text-[11px] text-rose-700">Personal & optional expenses</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {packageData.exclusions.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                        <span className="w-4 h-4 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">
                          ✕
                        </span>
                        <span className="leading-relaxed">{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            )}

            {/* TAB 3: TOP PLACES TO VISIT & THINGS TO DO */}
            {activeTab === 'places' && (
              <div className="space-y-6">
                {/* Top Places to Visit */}
                {packageData.topPlacesToVisit && packageData.topPlacesToVisit.length > 0 && (
                  <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                      <div className="w-8 h-8 rounded-xl bg-warm-orange/15 text-warm-orange flex items-center justify-center font-bold">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                          Top Places to Visit in {packageData.destination}
                        </h3>
                        <span className="text-xs text-stone-500">Key attractions and viewpoints featured on this route</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                      {packageData.topPlacesToVisit.map((place, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-[#FBF9F5] border border-stone-200/80 hover:border-warm-orange/40 transition-colors"
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="w-6 h-6 rounded-lg bg-warm-orange/15 text-warm-orange flex items-center justify-center font-bold text-xs">
                              {idx + 1}
                            </span>
                            <h4 className="font-serif font-bold text-stone-900 text-sm sm:text-base">
                              {place.name}
                            </h4>
                          </div>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                            {place.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Things to Do */}
                {packageData.thingsToDo && packageData.thingsToDo.length > 0 && (
                  <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                      <div className="w-8 h-8 rounded-xl bg-deep-emerald/15 text-deep-emerald flex items-center justify-center font-bold">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                          Things to Do in {packageData.destination}
                        </h3>
                        <span className="text-xs text-stone-500">Unforgettable experiences & leisure activities</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {packageData.thingsToDo.map((act, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FBF9F5] border border-stone-200/80 text-xs sm:text-sm font-medium text-stone-800"
                        >
                          <span className="w-5 h-5 rounded-full bg-deep-emerald/15 text-deep-emerald flex items-center justify-center shrink-0 text-xs font-bold">
                            ✓
                          </span>
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Regional Comparison if present (e.g. North Goa vs South Goa) */}
                {packageData.regionComparison && (
                  <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-5">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                      <div className="w-8 h-8 rounded-xl bg-midnight-blue text-white flex items-center justify-center font-bold">
                        <Compass className="w-4 h-4 text-warm-orange" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                          {packageData.regionComparison.title}
                        </h3>
                        {packageData.regionComparison.description && (
                          <span className="text-xs text-stone-500">{packageData.regionComparison.description}</span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {packageData.regionComparison.regions.map((reg, idx) => (
                        <div
                          key={idx}
                          className="p-5 rounded-2xl bg-[#FBF9F5] border border-stone-200/80 space-y-3"
                        >
                          <h4 className="font-serif font-bold text-base text-stone-900">
                            {reg.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                            {reg.description}
                          </p>
                          {reg.popularPlaces && reg.popularPlaces.length > 0 && (
                            <div className="pt-2 border-t border-stone-200/60">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-1.5">
                                Popular Places:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {reg.popularPlaces.map((pl, pIdx) => (
                                  <span
                                    key={pIdx}
                                    className="px-2.5 py-1 rounded-lg bg-white border border-stone-200 text-xs font-medium text-stone-800"
                                  >
                                    {pl}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {packageData.regionComparison.howToChoose && (
                      <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-stone-800 space-y-1">
                        <span className="font-bold text-amber-900 block text-xs uppercase tracking-wider">
                          How to Choose:
                        </span>
                        <p className="leading-relaxed whitespace-pre-line text-stone-700">
                          {packageData.regionComparison.howToChoose}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAB: PACKAGE DURATIONS */}
            {activeTab === 'durations' && packageData.packageDurations && packageData.packageDurations.length > 0 && (
              <div className="space-y-6">
                <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                    <div className="w-8 h-8 rounded-xl bg-deep-emerald/15 text-deep-emerald flex items-center justify-center font-bold">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                        Explore Our {packageData.destination} Tour Packages
                      </h3>
                      <p className="text-xs text-stone-500">Choose a package based on the places you want to visit, your available time, and your preferred accommodation</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    {packageData.packageDurations.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-[#FBF9F5] border border-stone-200/80 hover:border-deep-emerald/40 transition-colors flex flex-col justify-between"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-midnight-blue text-white">
                              {item.duration}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-normal">
                            {item.description}
                          </p>
                          <ul className="space-y-1.5 pt-1">
                            {item.highlights.map((h, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2 text-xs text-stone-600">
                                <span className="text-deep-emerald font-bold mt-0.5">•</span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="mt-4 pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs">
                          <span className="text-stone-500 font-semibold">Best for:</span>
                          <span className="font-bold text-deep-emerald text-right">{item.bestFor}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: HOTELS & STAY OPTIONS */}
            {activeTab === 'stays' && packageData.hotelsAndStays && (
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
                <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                  <div className="w-8 h-8 rounded-xl bg-deep-emerald/15 text-deep-emerald flex items-center justify-center font-bold">
                    <Hotel className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                      Hotels & Stay Options
                    </h3>
                    <span className="text-xs text-stone-500">Accommodation choices tailored to your preferences & budget</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FBF9F5] border border-stone-200/80">
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-normal whitespace-pre-line">
                    {packageData.hotelsAndStays}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl border border-stone-200 bg-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-deep-emerald block mb-1">
                      Budget & 3★ Stays
                    </span>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Clean, comfortable hotels with essential amenities, hot water, and pleasant hospitality.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl border border-warm-orange/30 bg-warm-orange/5">
                    <span className="text-xs font-bold uppercase tracking-wider text-warm-orange block mb-1">
                      Standard & Deluxe 4★
                    </span>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Spacious rooms, scenic surroundings or beach/lake proximity, multi-cuisine dining, and room service.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl border border-stone-200 bg-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-midnight-blue block mb-1">
                      Premium & Heritage Stays
                    </span>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Premium boutique properties and luxury heritage resorts with panoramic vistas, lush grounds, and luxury amenities.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: FAQS & BEST TIME */}
            {activeTab === 'faqs' && (
              <div className="space-y-6">
                {/* Best Time to Visit if present */}
                {packageData.bestTimeToVisit && packageData.bestTimeToVisit.length > 0 && (
                  <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                      <div className="w-8 h-8 rounded-xl bg-warm-orange/15 text-warm-orange flex items-center justify-center font-bold">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                          Best Time to Visit
                        </h3>
                        <span className="text-xs text-stone-500">Seasonal guide for sightseeing & holiday experiences</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
                      {packageData.bestTimeToVisit.map((item, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-[#FBF9F5] border border-stone-200/80">
                          <span className="font-serif font-bold text-stone-900 text-sm block mb-1">
                            {item.season}
                          </span>
                          <p className="text-xs text-stone-600 leading-relaxed font-normal">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Frequently Asked Questions */}
                {packageData.faqs && packageData.faqs.length > 0 && (
                  <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-xl bg-stone-100 text-midnight-blue flex items-center justify-center font-bold">
                        <Info className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                          Frequently Asked Questions
                        </h3>
                        <span className="text-xs text-stone-500">Everything you need to know before you travel</span>
                      </div>
                    </div>

                    <div className="divide-y divide-stone-200 border-t border-stone-200">
                      {packageData.faqs.map((faq, idx) => (
                        <details key={idx} className="group py-3.5">
                          <summary className="flex cursor-pointer items-start justify-between gap-3 list-none text-xs sm:text-sm font-bold text-stone-900 focus:outline-none">
                            <span>{faq.question}</span>
                            <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 transition-transform group-open:rotate-180" />
                          </summary>
                          <p className="mt-2 pr-4 text-xs sm:text-sm leading-relaxed text-stone-600 font-normal">
                            {faq.answer}
                          </p>
                        </details>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tips for Choosing Package if present */}
                {packageData.tipsForChoosing && packageData.tipsForChoosing.length > 0 && (
                  <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                      <div className="w-8 h-8 rounded-xl bg-warm-orange/15 text-warm-orange flex items-center justify-center font-bold">
                        <Lightbulb className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                          Tips for Choosing the Best {packageData.destination} Tour Package
                        </h3>
                        <p className="text-xs text-stone-500">Key considerations before confirming your holiday booking</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {packageData.tipsForChoosing.map((tip, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#FBF9F5] border border-stone-200/80"
                        >
                          <span className="w-5 h-5 rounded-full bg-warm-orange/20 text-warm-orange flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                            ✓
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-stone-800 leading-snug">
                            {tip}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* WHY CHOOSE SAFAR TRAILS BANNER */}
            {packageData.whyChooseSafarTrails && packageData.whyChooseSafarTrails.length > 0 && (
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                  <div className="w-8 h-8 rounded-xl bg-deep-emerald/15 text-deep-emerald flex items-center justify-center font-bold">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                      Why Choose Safar Trails?
                    </h3>
                    <p className="text-xs text-stone-500">Dedicated holiday planners committed to seamless travel</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {packageData.whyChooseSafarTrails.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#FBF9F5] border border-stone-200/80"
                    >
                      <span className="w-5 h-5 rounded-full bg-deep-emerald/15 text-deep-emerald flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                        ✓
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-stone-800 leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* RELATED TRAVEL GUIDES SECTION */}
            {relatedGuides.length > 0 && (
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
                  <div className="w-8 h-8 rounded-xl bg-luxury-gold/15 text-luxury-gold flex items-center justify-center font-bold">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900">
                      Travel Guides & Sightseeing Tips
                    </h3>
                    <p className="text-xs text-stone-500">
                      Helpful planning advice for your {packageData.destination} holiday
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      to={`/guides/${guide.slug}`}
                      className="group p-3.5 rounded-2xl bg-[#FBF9F5] border border-stone-200/80 hover:border-luxury-gold hover:bg-stone-50 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-luxury-gold block mb-1">
                          {guide.category || 'Travel Guide'}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-stone-900 group-hover:text-black line-clamp-2">
                          {guide.title}
                        </h4>
                        <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                          {guide.excerpt}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-luxury-gold flex items-center gap-1 mt-2.5">
                        <span>Read Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* PLAN YOUR GETAWAY CTA STRIP */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-midnight-blue via-royal-navy to-deep-emerald text-white shadow-lg space-y-4">
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-luxury-gold">
                  {packageData.finalCta?.subtitle || `Explore ${packageData.destination} • Create Memories • Travel With Safar Trails`}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-black leading-snug">
                  {packageData.finalCta?.title || `Plan Your ${packageData.destination} Getaway With Safar Trails`}
                </h3>
                <p className="text-xs sm:text-sm text-stone-200 leading-relaxed max-w-2xl font-normal whitespace-pre-line">
                  {packageData.finalCta?.description || `From peaceful lakes and mountain views to charming markets and scenic sightseeing, ${packageData.destination} offers plenty of opportunities for a memorable holiday. Contact us with your travel dates, group size, and hotel preferences to receive an accurate, customized quote.`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(formattedQuoteSummary, packageData.destination)}
                  className="px-5 py-3 rounded-xl bg-warm-orange text-cta-ink font-bold text-xs uppercase tracking-wider shadow-sm hover:brightness-105 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>{packageData.finalCta ? 'Get A Free Quote' : 'Get A Personalized Tour Quote'}</span>
                  <ArrowRight className="w-4 h-4 text-cta-ink" />
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  <span>Chat With Destination Specialist</span>
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: STICKY PRICE & BOOKING CONSOLE (4 COLS) */}
          <div className="lg:col-span-4 sticky top-16 space-y-4">
            
            <div className="bg-white rounded-3xl border border-stone-200 shadow-xl overflow-hidden">
              
              {/* Card Header with Price */}
              <div className="bg-gradient-to-br from-midnight-blue to-royal-navy p-6 text-white">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-luxury-gold">
                    Live Calculated Pricing
                  </span>
                  {packageData.originalPrice && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                      Special Rate
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="text-3xl sm:text-4xl font-serif font-black text-white">
                    ₹{estimatedPerPersonPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-stone-300 font-normal">/ person</span>
                </div>

                {packageData.originalPrice && (
                  <div className="text-xs text-stone-300 line-through mt-0.5">
                    Original Price: ₹{(packageData.originalPrice * tierMultiplier).toLocaleString('en-IN')}/person
                  </div>
                )}

                <div className="mt-2 pt-2 border-t border-white/15 flex items-center justify-between text-xs">
                  <span className="text-stone-300">Total for {travellersCount} {travellersCount === 1 ? 'Guest' : 'Guests'}:</span>
                  <span className="text-base font-black text-warm-orange">
                    ₹{estimatedTotalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="text-[10px] text-stone-300/80 block mt-1">{GST_NOTE}</span>
              </div>

              {/* Interactive Selectors Body */}
              <div className="p-5 sm:p-6 space-y-4">
                
                {/* Hotel Tier Selector */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    <Hotel className="w-3.5 h-3.5 text-deep-emerald" />
                    <span>Hotel Category</span>
                  </label>
                  <select
                    value={selectedHotelTier}
                    onChange={(e) => setSelectedHotelTier(e.target.value)}
                    className="w-full p-3 rounded-2xl border border-stone-200 bg-[#FBF9F5] font-semibold text-xs sm:text-sm text-stone-900 focus:border-deep-emerald focus:bg-white focus:outline-none transition-colors cursor-pointer"
                  >
                    {packageData.hotelCategory === 'Budget / 3★' && (
                      <option value="Budget / 3★">Budget / 3★ Hotels</option>
                    )}
                    <option value="Standard 3★">Standard 3★ Hotels (Included)</option>
                    <option value="Deluxe 4★">Deluxe 4★ Boutique Resorts (+25%)</option>
                    <option value="Luxury 5★">Luxury 5★ Heritage / Lake View (+65%)</option>
                  </select>
                </div>

                {/* Transport Selector */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    <Car className="w-3.5 h-3.5 text-deep-emerald" />
                    <span>Dedicated Transport</span>
                  </label>
                  <select
                    value={selectedVehicle}
                    onChange={(e) => setSelectedVehicle(e.target.value)}
                    className="w-full p-3 rounded-2xl border border-stone-200 bg-[#FBF9F5] font-semibold text-xs sm:text-sm text-stone-900 focus:border-deep-emerald focus:bg-white focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="Private AC Sedan (Dzire / Etios)">Private AC Sedan (Dzire / Etios)</option>
                    <option value="Private Innova Crysta SUV">Private Innova Crysta (+₹1,800/pkg)</option>
                    <option value="Tempo Traveller (Group)">Tempo Traveller (12/17-Seater)</option>
                  </select>
                </div>

                {/* Number of Travellers Counter */}
                <div className="space-y-1.5">
                  <label className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-deep-emerald" />
                      <span>Number of Travellers</span>
                    </span>
                    <span className="text-stone-400 font-normal">Twin sharing</span>
                  </label>
                  
                  <div className="flex items-center justify-between p-2 rounded-2xl border border-stone-200 bg-[#FBF9F5]">
                    <button
                      type="button"
                      onClick={() => setTravellersCount((c) => Math.max(1, c - 1))}
                      className="w-9 h-9 rounded-xl bg-white text-stone-700 hover:bg-stone-200 font-black text-base flex items-center justify-center shadow-xs cursor-pointer"
                      disabled={travellersCount <= 1}
                    >
                      -
                    </button>
                    <span className="font-serif font-black text-stone-900 text-sm sm:text-base">
                      {travellersCount} {travellersCount === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTravellersCount((c) => Math.min(20, c + 1))}
                      className="w-9 h-9 rounded-xl bg-white text-stone-700 hover:bg-stone-200 font-black text-base flex items-center justify-center shadow-xs cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Primary Action Button: Lock Rate / Get Final Quote */}
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal(formattedQuoteSummary, packageData.destination)}
                  className="w-full py-3.5 px-4 rounded-2xl bg-warm-orange hover:brightness-105 text-cta-ink font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_8px_24px_-6px_rgba(255,133,52,0.85)] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <span>Get Exact Final Quote</span>
                  <ArrowRight className="w-4 h-4 text-cta-ink" />
                </button>

                {/* Direct Call & WhatsApp Links */}
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('package_detail', packageData.destination)}
                    className="py-3 px-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${PRIMARY_PHONE}`}
                    onClick={() => trackPhoneCallClick('package_detail')}
                    className="py-3 px-3 rounded-2xl bg-stone-900 hover:bg-black text-white font-bold text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-warm-orange shrink-0" />
                    <span>Call Now</span>
                  </a>
                </div>

                {/* Embedded 3-Field Quick Callback Form (Zero Modal Friction) */}
                <div className="pt-3 mt-1 border-t border-stone-200">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-midnight-blue mb-2">
                    Quick 3-Min Callback Request
                  </div>
                  {quickDone ? (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
                      Received! Our specialist will WhatsApp/call you shortly for {packageData.destination}.
                    </div>
                  ) : (
                    <form onSubmit={handleQuickCallbackSubmit} className="space-y-2">
                      {quickError && (
                        <div className="text-[11px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
                          {quickError}
                        </div>
                      )}
                      <input
                        type="text"
                        required
                        value={quickName}
                        onChange={(e) => setQuickName(e.target.value)}
                        placeholder="Your Name *"
                        aria-label="Your Name"
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs text-stone-900 bg-white focus:border-midnight-blue focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        inputMode="tel"
                        value={quickPhone}
                        onChange={(e) => setQuickPhone(e.target.value)}
                        placeholder="WhatsApp / Phone Number *"
                        aria-label="WhatsApp or Phone Number"
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs text-stone-900 bg-white focus:border-midnight-blue focus:outline-none"
                      />
                      <input
                        type="text"
                        value={quickDate}
                        onChange={(e) => setQuickDate(e.target.value)}
                        placeholder="Travel Month (e.g. Dec / Jan)"
                        aria-label="Travel Month"
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs text-stone-900 bg-white focus:border-midnight-blue focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={quickSubmitting}
                        className="w-full py-2.5 px-3 rounded-xl bg-deep-emerald hover:bg-forest-green text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {quickSubmitting ? 'Sending...' : 'Request Instant Callback'}
                      </button>
                    </form>
                  )}
                </div>

                {/* AI Trip Customizer Button */}
                <button
                  type="button"
                  onClick={() => onStartAIPlan(`Customize ${packageData.title} in ${packageData.destination} for ${travellersCount} travellers`, packageData.destination)}
                  className="w-full py-2.5 px-3 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <AIIcon className="w-3.5 h-3.5 text-deep-emerald" />
                  <span>Customize this route in AI Studio</span>
                </button>

              </div>

              {/* Trust Assurances Footer */}
              <div className="bg-stone-50 p-4 border-t border-stone-200 space-y-2 text-[11px] text-stone-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>100% Verified Local Driver & 4.5★ Stays</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-deep-emerald shrink-0" />
                  <span>Free Date Changes up to 7 Days before travel</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-3.5 h-3.5 text-warm-orange shrink-0" />
                  <span>Dedicated 24/7 Safar Trails On-Trip Concierge</span>
                </div>
              </div>

            </div>

            {/* Need Customization Banner */}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-midnight-blue to-deep-emerald text-white shadow-md">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-luxury-gold block mb-1">
                Custom Group or Honeymoon?
              </span>
              <h4 className="text-base font-serif font-bold mb-1">
                Need extra days or special arrangements?
              </h4>
              <p className="text-xs text-stone-200 leading-relaxed mb-3">
                Talk directly to our destination specialists for candle-light dinners, floral bed decors, and flight connections.
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('package_specialist_banner', packageData.destination)}
                  className="block text-center w-full py-2.5 rounded-xl bg-white text-midnight-blue font-bold text-xs uppercase tracking-wider hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  Talk to Destination Specialist
                </a>
                <a
                  href={`tel:${PRIMARY_PHONE}`}
                  onClick={() => trackPhoneCallClick('package_specialist_banner')}
                  className="block text-center w-full py-2 rounded-xl border border-white/30 text-white font-bold text-xs tracking-wider hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Call {PRIMARY_PHONE_DISPLAY}
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* STICKY BOTTOM BAR (Mobile Viewport) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-stone-200 p-3.5 z-40 shadow-[0_-8px_24px_rgba(0,0,0,0.1)] flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider block">Est. Cost</span>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-black text-midnight-blue">
              ₹{estimatedPerPersonPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-stone-500">/ person</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleWhatsApp}
            className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-pointer"
            title="Chat on WhatsApp"
          >
            <WhatsAppIcon className="w-5 h-5" />
          </button>

          <button
            onClick={() => onOpenQuoteModal(formattedQuoteSummary, packageData.destination)}
            className="px-5 py-2.5 rounded-xl bg-warm-orange text-cta-ink font-black text-xs uppercase tracking-wider shadow-sm cursor-pointer flex items-center gap-1.5"
          >
            <span>Get Final Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};

