import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { guidesData } from '../../data/guidesData';
import { TravelGuide } from '../../types';
import { Clock, ArrowRight, Search } from 'lucide-react';

interface TravelGuidesSectionProps {
  /**
   * True when this renders as the standalone /guides page rather than a homepage
   * section: the heading becomes the page's only h1 and carries the page-level
   * copy, matching the prerendered H1 in src/lib/seo/routes.ts.
   */
  asPage?: boolean;
  onSelectGuide: (guide: TravelGuide) => void;
}

export const TravelGuidesSection: React.FC<TravelGuidesSectionProps> = ({
  asPage = false,
  onSelectGuide
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGuides = guidesData.filter((g) => {
    const matchesSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.destinationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (g.category && g.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
      g.author.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  /* Homepage: one sand panel, pitch on the left, two guides on the right.
   *
   * The full section below - a heading, a search box and a three-card grid on
   * its own background - is what /guides needs. On the homepage it was a third
   * full-width card grid after destinations and packages, for the part of the
   * page least likely to lead to a booking. This says the same thing in a
   * third of the height and reads as one block rather than another aisle. */
  if (!asPage) {
    const featured = guidesData.slice(0, 2);
    return (
      <section id="travel-guides-section" className="w-full py-10 sm:py-14 bg-ivory">
        <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="bg-light-blue rounded-3xl border border-[#D9E6F0] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-10 items-center">
            <div>
              <span className="block text-[11px] font-sans-ui font-extrabold uppercase tracking-[0.22em] text-gold-ink mb-2.5">
                Need inspiration?
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-stone-900 tracking-tight leading-tight">
                Travel Stories &amp; Guides
              </h2>
              <p className="mt-3 text-sm text-[#334155] leading-relaxed max-w-sm">
                Written by the specialists who plan these trips every week — when to go,
                what a trip really costs, and the mistakes first-timers make.
              </p>
              <Link
                to="/guides"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-deep-emerald hover:bg-forest-green text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>{`Read all ${guidesData.length} guides`}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              {featured.map((guide) => (
                <Link
                  key={guide.slug}
                  to={`/guides/${guide.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-[#D9E6F0] shadow-xs hover:shadow-lg transition-shadow"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={guide.heroImage}
                      alt={guide.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-3.5 sm:p-4">
                    <h3 className="font-serif text-[13px] sm:text-[15px] font-bold text-stone-900 leading-snug line-clamp-2 group-hover:text-gold-ink transition-colors">
                      {guide.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#475569]">
                      <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{guide.readTime}</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="travel-guides-section" className="w-full py-12 lg:py-20 bg-[#F2F8FC] border-t border-stone-200">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header with Single Clean Heading and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 border-b border-stone-200 pb-8">
          <div>
            {asPage ? (
              <>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 tracking-tight">
                  India Travel Guides
                </h1>
                <p className="mt-3 text-stone-600 text-sm sm:text-base max-w-2xl font-normal">
                  Written by the specialists who plan these trips every week: when to visit, what a
                  trip really costs, and the mistakes first-timers make.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 tracking-tight">
                  India Travel Guides & Blogs
                </h2>
                <p className="mt-3 text-stone-600 text-sm sm:text-base max-w-2xl font-normal">
                  Insider insights, transparent cost breakdowns, and seasonal tips curated by on-ground destination specialists.
                </p>
              </>
            )}
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blogs & travel guides..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-luxury-gold bg-white shadow-xs"
            />
          </div>
        </div>

        {/* Guides Grid */}
        {filteredGuides.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-500 text-sm font-medium">No guides or blogs found matching "{searchQuery}".</p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-3 px-4 py-1.5 text-xs font-semibold text-gold-ink hover:underline"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(asPage ? filteredGuides : filteredGuides.slice(0, 3)).map((guide) => (
              <article
                key={guide.slug}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-luxury-gold shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer"
                onClick={() => onSelectGuide(guide)}
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={guide.heroImage}
                      alt={guide.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wide bg-black/80 text-white backdrop-blur-xs">
                        {guide.destinationName}
                      </span>
                      {guide.category && (
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wide bg-white/95 text-stone-900 backdrop-blur-xs shadow-2xs">
                          {guide.category}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 left-3.5 text-stone-200 text-xs flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{guide.readTime}</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-stone-900 group-hover:text-gold-ink transition-colors line-clamp-2 leading-snug">
                      {guide.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 leading-relaxed font-normal">
                      {guide.excerpt}
                    </p>
                  </div>
                </div>

                {/* Read CTA */}
                <div className="p-6 pt-0 border-t border-stone-100 flex items-center justify-end mt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-900 group-hover:text-luxury-gold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
            {/* A "View all guides" link used to sit here - inside the grid
                container, so the browser made it a grid cell and stretched it
                to a full card's height. It is not needed on /guides, which
                already shows every guide. */}
          </div>
        )}
      </div>
    </section>
  );
};

