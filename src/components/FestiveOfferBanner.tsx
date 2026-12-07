import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FestiveOfferBannerProps {
  onClaimOffer: (destination: string, offerTitle: string) => void;
}

interface FestiveSlide {
  slug: string;
  destination: string;
  tag: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  accent: string;
}

const FESTIVE_SLIDES: FestiveSlide[] = [
  {
    slug: 'manali',
    destination: 'Manali',
    tag: 'Christmas & New Year Snow Special',
    title: 'Manali, Solang & Atal Tunnel — 5D/4N Winter Escape',
    subtitle: 'Heated 3★/4★ Stays • Breakfast & Dinner • Private Cab / Volvo',
    price: '₹9,999',
    image: '/content/destinations/manali/1.jpg',
    accent: 'from-[#0F2B46] via-[#1B3A5C] to-[#0D4A42]',
  },
  {
    slug: 'kashmir',
    destination: 'Kashmir',
    tag: 'Christmas & New Year Offer',
    title: 'Kashmir Dal Lake Houseboat & Gulmarg Snow Tour',
    subtitle: 'Dal Lake Shikara • Gulmarg Gondola • Pahalgam • Private Cab',
    price: '₹17,999',
    image: '/content/destinations/kashmir/1.jpg',
    accent: 'from-[#16294A] via-[#263C66] to-[#0F4C5C]',
  },
  {
    slug: 'kerala',
    destination: 'Kerala',
    tag: 'New Year Backwaters Deal',
    title: 'Kerala Munnar Tea Hills & Alleppey Houseboat',
    subtitle: 'Luxury Houseboat Stay • Munnar Resorts • Private AC Transfers',
    price: '₹17,999',
    image: '/content/destinations/kerala/1.jpg',
    accent: 'from-[#0B3B2E] via-[#134E4A] to-[#0F2B46]',
  },
  {
    slug: 'uttarakhand',
    destination: 'Uttarakhand',
    tag: 'Year-End Hill Getaway',
    title: 'Nainital, Rishikesh & Mussoorie Festive Tour',
    subtitle: 'Naini Lake • Ganga Aarti • Kempty Falls • Delhi Private Cab',
    price: '₹11,999',
    image: '/content/destinations/uttarakhand/1.jpg',
    accent: 'from-[#1F294D] via-[#313B6E] to-[#114B5F]',
  },
  {
    slug: 'rajasthan',
    destination: 'Rajasthan',
    tag: 'New Year Royal Heritage',
    title: 'Jaipur, Udaipur & Jaisalmer Desert Camp Special',
    subtitle: 'Heritage Hotels • Sam Sand Dunes Camp • Folk Night & Cab',
    price: '₹14,999',
    image: '/content/destinations/rajasthan/1.jpg',
    accent: 'from-[#3D1C2E] via-[#5B2333] to-[#1B2456]',
  },
];

const SLIDE_INTERVAL_MS = 4500;

export const FestiveOfferBanner: React.FC<FestiveOfferBannerProps> = ({ onClaimOffer }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActive((prev) => (prev + 1) % FESTIVE_SLIDES.length);
      }
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = FESTIVE_SLIDES[active];

  const prevSlide = () => setActive((prev) => (prev - 1 + FESTIVE_SLIDES.length) % FESTIVE_SLIDES.length);
  const nextSlide = () => setActive((prev) => (prev + 1) % FESTIVE_SLIDES.length);

  return (
    <section
      aria-label="Christmas and New Year Travel Offers"
      className="w-full bg-white pt-[76px] sm:pt-[84px] lg:pt-[90px] pb-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div
          className={`relative overflow-hidden rounded-2xl sm:rounded-[22px] bg-gradient-to-r ${current.accent} text-white shadow-md transition-colors duration-500`}
        >
          <div className="relative z-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-5 px-4 py-3.5 sm:px-6 sm:py-4">
            {/* Left: Thumbnail + Offer Copy */}
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
              <div className="relative w-16 h-16 sm:w-20 sm:h-16 rounded-xl overflow-hidden flex-shrink-0 border border-white/25 shadow-sm">
                <img
                  src={current.image}
                  alt={`${current.destination} Christmas & New Year package`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>{current.tag}</span>
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-amber-200">
                    Starting {current.price}/pp
                  </span>
                </div>

                <h2 className="font-serif font-bold text-sm sm:text-base lg:text-lg text-white leading-snug truncate">
                  {current.title}
                </h2>
                <p className="text-[11px] sm:text-xs text-white/85 truncate mt-0.5">
                  {current.subtitle}
                </p>
              </div>
            </div>

            {/* Right: Actions + Controls */}
            <div className="flex items-center justify-between md:justify-end gap-2 sm:gap-3 flex-shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onClaimOffer(current.destination, `${current.title} (${current.price}/pp)`)}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-saffron hover:bg-orange-500 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-sm"
                >
                  <span>Claim Offer</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <Link
                  to={`/destinations/${current.slug}`}
                  className="inline-flex items-center px-3 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors"
                >
                  Explore {current.destination}
                </Link>
              </div>

              {/* Slide arrows & dots */}
              <div className="flex items-center gap-1 ml-1">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous festive offer"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next festive offer"
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom slide indicators */}
          <div className="flex items-center justify-center gap-1.5 pb-2">
            {FESTIVE_SLIDES.map((slide, idx) => (
              <button
                key={slide.slug}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Show ${slide.destination} offer`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === active ? 'w-6 bg-amber-300' : 'w-2 bg-white/40 hover:bg-white/65'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
