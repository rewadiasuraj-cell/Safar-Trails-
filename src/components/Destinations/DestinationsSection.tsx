import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Reveal } from '../Reveal';
import { destinationsData } from '../../data/destinationsData';
import { Destination } from '../../types';
import { AIIcon } from '../AIIcon';
import { ExpertVerifiedBadge } from '../ExpertVerifiedBadge';
import { 
  MapPin, 
  Calendar, 
  IndianRupee, 
  ArrowRight, 
  Search,
  Heart,
  Flame,
  Zap
} from 'lucide-react';

/**
 * Formats destination name for display.
 */
const formatDestinationName = (name: string): string => {
  if (!name) return '';
  return name.trim();
};

interface DestinationsSectionProps {
  /**
   * True when this renders as the standalone /destinations page rather than a
   * homepage section: the heading becomes the page's only h1 and carries the
   * page-level copy, matching the prerendered H1 in src/lib/seo/routes.ts.
   */
  asPage?: boolean;
  onSelectDestination: (slug: string) => void;
  onPlanDestinationWithAI: (destinationName: string) => void;
  onOpenQuoteModal?: (summary?: string, destinationName?: string) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  asPage = false,
  onSelectDestination,
  onPlanDestinationWithAI,
  onOpenQuoteModal
}) => {
  const [selectedState, setSelectedState] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistedSlugs, setWishlistedSlugs] = useState<Record<string, boolean>>({});

  const toggleWishlist = (slug: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlistedSlugs(prev => ({
      ...prev,
      [slug]: !prev[slug]
    }));
  };

  const states = ['All', 'Jammu & Kashmir', 'Himachal Pradesh', 'Uttarakhand', 'Rajasthan', 'Kerala', 'Goa', 'Karnataka', 'Uttar Pradesh', 'Andaman', 'Sikkim', 'Meghalaya', 'International'];

  const INDIAN_REGIONS = new Set([
    'uttarakhand',
    'jammu & kashmir',
    'goa',
    'kerala',
    'rajasthan',
    'himachal pradesh',
    'andaman & nicobar islands',
    'ut of ladakh',
    'meghalaya, assam, sikkim & arunachal',
    'sikkim',
    'uttar pradesh',
    'karnataka',
  ]);

  const filteredDestinations = destinationsData.filter((dest) => {
    const matchesState =
      selectedState === 'All' ||
      (selectedState === 'International'
        ? !INDIAN_REGIONS.has(dest.state.toLowerCase())
        : dest.state.toLowerCase().includes(selectedState.toLowerCase()));
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.state.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <section id="destinations-section" className="w-full py-16 lg:py-24 bg-soft-blue">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-stone-800 text-xs font-bold uppercase tracking-widest mb-3 shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-gold-ink" aria-hidden="true" />
              <span>India &amp; Global Destinations</span>
            </div>
            {asPage ? (
              <>
                <h1 className="text-3xl sm:text-4xl font-serif text-black tracking-tight">
                  India &amp; International Destinations
                </h1>
                <p className="mt-2 text-stone-600 text-sm sm:text-base max-w-2xl font-normal">
                  Every destination below has its own guide — the best season to travel, what a trip
                  really costs, visa &amp; permit rules, where to stay and itineraries you can customise.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-3xl sm:text-4xl font-serif text-black tracking-tight">
                  Where will your journey take you?
                </h2>
                <p className="mt-2 text-stone-600 text-sm sm:text-base max-w-2xl font-normal">
                  Handpicked India and international holiday hubs crafted with verified stays, private transfers, and paced itineraries.
                </p>
              </>
            )}
          </div>

          {/* Search and the state filters below are for /destinations only.
              On the homepage they were controls for narrowing a list of four
              - and the "View all" link sits here instead, where the reference
              layout puts it. */}
          {asPage ? (
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destination..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-stone-200 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-black bg-white"
              />
            </div>
          ) : (
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-deep-emerald hover:bg-forest-green text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-[0_8px_22px_-10px_rgba(3,105,161,0.8)] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>{`View all ${destinationsData.length}`}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* State Filter Pills */}
        {asPage && (
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {states.map((st) => (
              <button
                key={st}
                onClick={() => setSelectedState(st)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  selectedState === st
                    ? 'bg-midnight-blue text-white shadow-sm'
                    : 'bg-white text-stone-600 hover:bg-stone-100'
                }`}
              >
                {st === 'All' ? 'All Destinations' : st}
              </button>
            ))}
          </div>
        )}

        {/* Homepage grid: four photo cards, one row, nothing else.
         *
         * The full card below carries a description, three attraction tags, a
         * duration, a price and three buttons - about 430px of card. Four of
         * them made this section 1766px, a screen and a half to look at four
         * destinations. On the homepage the only question is "which of these
         * do I want to read about", so the card answers that and nothing else:
         * photo, name, tagline, starting price, and the whole tile is one
         * link. The full card still runs on /destinations, where someone is
         * comparing rather than browsing.
         *
         * The price is luxury-gold, which is a pale sky blue since the
         * repalette - 9.62:1 against the gradient's worst case. It is
         * deliberately not the orange: orange on this site means "press
         * this", and a price is not a button. */}
        {!asPage && (
          // The cards arrive one after another rather than as one block. Reveal
          // targets its direct children, which here are the four Links.
          <Reveal stagger={0.08} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {filteredDestinations.slice(0, 4).map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                className="group relative block rounded-2xl overflow-hidden aspect-[3/4] sm:aspect-[4/5] shadow-[0_10px_30px_-12px_rgba(15,23,42,0.35)] hover:shadow-[0_22px_48px_-14px_rgba(15,23,42,0.45)] hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={dest.cardImage || dest.heroImage}
                  alt={`${dest.name} tour packages — Safar Trails`}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/5" />

                {/* Trip length, not the isTrending flag.
                    Nine of the twelve destinations carry isTrending, so on a
                    row of four the badge was on all four - a claim that reads
                    as information and carries none. idealDays differs per
                    destination, is the next thing someone wants to know, and
                    matches the nights badge on the packages row below. */}
                {/* truncated: idealDays runs long on some destinations
                    ("3 days (Shimla) to 10 days (Spiti circuit)"), which
                    wrapped the badge to two lines and past the card edge. */}
                <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 max-w-[calc(100%-1.25rem)] sm:max-w-[calc(100%-1.5rem)] block truncate px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/95 text-stone-900 leading-none">
                  {dest.idealDays}
                </span>

                <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-4 sm:bottom-4">
                  <h3 className="font-serif text-base sm:text-xl font-bold text-white tracking-tight leading-tight truncate">
                    {formatDestinationName(dest.name)}
                  </h3>
                  <p className="text-[10.5px] sm:text-xs text-white/85 leading-snug truncate">
                    {dest.tagline}
                  </p>
                  <p className="mt-2 text-[15px] sm:text-lg font-black text-luxury-gold tracking-tight">
                    ₹{dest.startingPrice.toLocaleString('en-IN')}
                    <span className="text-[10px] sm:text-[11px] font-semibold text-white/75"> / person</span>
                  </p>
                </div>
              </Link>
            ))}
          </Reveal>
        )}

        {/* Destination Grid — /destinations only; the homepage grid is above. */}
        {asPage && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.slug}
              className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 hover:border-luxury-gold shadow-xs hover:shadow-2xl transition-all duration-300 ease-out flex flex-col justify-between hover:scale-[1.02] transform will-change-transform"
            >
              <div>
                {/* Image Container - Compact on mobile (h-48), full on sm+ (h-64) */}
                <div className="relative h-44 min-[400px]:h-48 sm:h-64 overflow-hidden">
                  <img
                    src={dest.cardImage || dest.heroImage}
                    alt={dest.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (dest.slug === 'uttarakhand') {
                        target.src = 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop';
                      } else {
                        target.src = 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=1200&auto=format&fit=crop';
                      }
                    }}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-3.5 sm:left-3.5 sm:right-3.5 flex items-center gap-2 z-10">
                    {dest.isTrending && (
                      <span className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider bg-midnight-blue text-white shadow-md border border-luxury-gold/60 whitespace-nowrap leading-none shrink-0 inline-flex items-center gap-1">
                        <Flame className="w-3 h-3 text-white fill-white shrink-0" />
                        <span>Trending</span>
                      </span>
                    )}
                  </div>

                  {/* Bottom Image Info & Heart Button */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5 flex items-end justify-between z-10 text-white gap-2">
                    <div className="flex-1 pr-1.5 sm:pr-2 min-w-0">
                      <h3 className="text-xl min-[380px]:text-2xl font-serif font-bold tracking-tight whitespace-nowrap overflow-hidden text-ellipsis text-white drop-shadow-sm">
                        {formatDestinationName(dest.name)}
                      </h3>
                    </div>

                    {/* Interactive Heart Wishlist Toggle Button */}
                    <button
                      type="button"
                      id={`destination-heart-${dest.slug}`}
                      onClick={(e) => toggleWishlist(dest.slug, e)}
                      aria-label={`Save ${dest.name} to wishlist`}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-stone-900/60 hover:bg-stone-900/85 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-md cursor-pointer transition-all active:scale-90 hover:scale-105 flex-shrink-0"
                      title={wishlistedSlugs[dest.slug] ? 'Remove from wishlist' : 'Save to wishlist'}
                    >
                      <motion.span
                        key={wishlistedSlugs[dest.slug] ? 'liked' : 'unliked'}
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                        className="inline-flex"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 sm:w-5 sm:h-5 transition-colors ${
                            wishlistedSlugs[dest.slug]
                              ? 'fill-rose-500 text-rose-500'
                              : 'text-white stroke-[2]'
                          }`}
                        />
                      </motion.span>
                    </button>
                  </div>
                </div>

                {/* Card Body - Tightened vertical spacing on mobile */}
                <div className="p-3.5 sm:p-5">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <ExpertVerifiedBadge variant="light" size="xs" />
                    <span className="text-[10px] sm:text-[10.5px] font-semibold text-stone-400 uppercase tracking-wider">
                      {dest.state}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 leading-snug sm:leading-relaxed mb-2.5 sm:mb-4">
                    {dest.shortDescription}
                  </p>

                  {/* Highlights Tags */}
                  <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-2.5 sm:mb-4">
                    {dest.topAttractions.slice(0, 3).map((att, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-stone-100 text-stone-700 text-[10px] min-[380px]:text-[11px] font-medium"
                      >
                        {att.name}
                      </span>
                    ))}
                  </div>

                  {/* Duration & Price Row */}
                  <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-stone-100 text-xs">
                    <div className="flex items-center gap-1.5 text-stone-500 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-stone-700" />
                      <span className="text-[11px] sm:text-xs">{dest.idealDays}</span>
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] min-[380px]:text-[10px] uppercase tracking-wider text-stone-400 block font-bold">Est. starting price</span>
                      <span className="text-xs min-[380px]:text-sm font-extrabold text-black">
                        ₹{dest.startingPrice.toLocaleString('en-IN')} <span className="text-[9px] min-[380px]:text-[10px] font-normal text-stone-500">/ person</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-3.5 pt-0 sm:p-5 sm:pt-0 space-y-1.5 sm:space-y-2">
                <button
                  id={`quick-book-dest-${dest.slug}`}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onOpenQuoteModal) {
                      onOpenQuoteModal(
                        `I would like to quickly book / inquire about a tour package to ${dest.name} (${dest.idealDays}). Please share detailed itemized pricing and available dates.`,
                        dest.name
                      );
                    } else {
                      onPlanDestinationWithAI(dest.name);
                    }
                  }}
                  className="w-full h-9 min-[380px]:h-9.5 sm:h-10 min-h-[36px] sm:min-h-[40px] px-3 rounded-xl bg-deep-emerald hover:bg-forest-green active:scale-[0.99] text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider shadow-xs hover:shadow-md transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer text-center whitespace-nowrap select-none"
                >
                  <Zap className="w-3.5 h-3.5 fill-white text-white shrink-0" />
                  <span>Quick Book</span>
                </button>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  <button
                    id={`explore-dest-${dest.slug}`}
                    onClick={() => onSelectDestination(dest.slug)}
                    className="w-full h-8.5 min-[380px]:h-9 sm:h-9.5 min-h-[34px] sm:min-h-[38px] px-1 sm:px-2 rounded-xl border border-stone-200 hover:border-black hover:bg-stone-50 text-black font-bold text-[10px] min-[380px]:text-[10.5px] sm:text-[11px] uppercase tracking-tight min-[380px]:tracking-wide transition-colors inline-flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer text-center whitespace-nowrap select-none"
                  >
                    <span>More Info</span>
                    <ArrowRight className="w-3 h-3 min-[380px]:w-3.5 min-[380px]:h-3.5 shrink-0" />
                  </button>

                  <button
                    id={`ai-plan-dest-${dest.slug}`}
                    onClick={() => onPlanDestinationWithAI(dest.name)}
                    className="w-full h-8.5 min-[380px]:h-9 sm:h-9.5 min-h-[34px] sm:min-h-[38px] px-1 sm:px-2 rounded-xl bg-warm-orange hover:brightness-95 text-cta-ink font-bold text-[10px] min-[380px]:text-[10.5px] sm:text-[11px] uppercase tracking-tight min-[380px]:tracking-wide transition-all inline-flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer text-center whitespace-nowrap select-none"
                  >
                    <AIIcon className="hidden sm:inline-block w-3 h-3 text-white shrink-0" />
                    <span>Custom Plan</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
          {/* The "View all" link used to sit here, below the grid. It is in
              the section header now, top right, as the reference layout has
              it - reachable before the cards rather than after them. */}
        </div>
        )}
      </div>
    </section>
  );
};

