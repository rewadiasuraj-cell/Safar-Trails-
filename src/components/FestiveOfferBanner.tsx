import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FestiveOfferBannerProps {
  onClaimOffer: (destination: string, offerTitle: string) => void;
}

interface FestiveSlide {
  slug: string;
  destination: string;
  badge: string;
  headline: string;
  subline: string;
  price: string;
  duration: string;
  image: string;
  alt: string;
}

const FESTIVE_SLIDES: FestiveSlide[] = [
  {
    slug: 'manali',
    destination: 'Manali',
    badge: 'Christmas & New Year Snow Special',
    headline: 'Snowy Manali, Solang & Atal Tunnel Escape',
    subline: 'Heated 3★/4★ Stays • Breakfast & Dinner • Private Cab / AC Volvo',
    price: '₹9,999',
    duration: '5D / 4N',
    image: '/content/destinations/manali/1.jpg',
    alt: 'Snow-covered Manali mountains and Solang Valley winter landscape',
  },
  {
    slug: 'kashmir',
    destination: 'Kashmir',
    badge: 'Christmas & New Year Paradise Deal',
    headline: 'Kashmir Dal Lake Houseboat & Gulmarg Gondola',
    subline: 'Luxury Houseboat • Shikara Ride • Gulmarg & Pahalgam • Private Cab',
    price: '₹17,999',
    duration: '6D / 5N',
    image: '/content/destinations/kashmir/1.jpg',
    alt: 'Lush Kashmir valley and snow-capped peaks around Gulmarg and Dal Lake',
  },
  {
    slug: 'kerala',
    destination: 'Kerala',
    badge: 'New Year Backwaters Escape',
    headline: 'Kerala Munnar Tea Hills & Alleppey Houseboat',
    subline: 'Private Backwater Houseboat • Munnar Resorts • Airport Transfers',
    price: '₹17,999',
    duration: '6D / 5N',
    image: '/content/destinations/kerala/1.jpg',
    alt: 'Traditional Kerala houseboat gliding through palm-lined Alleppey backwaters',
  },
  {
    slug: 'uttarakhand',
    destination: 'Uttarakhand',
    badge: 'Year-End Himalayan Retreat',
    headline: 'Nainital, Rishikesh & Mussoorie Winter Tour',
    subline: 'Naini Lake • Ganga Aarti • Kempty Falls • Delhi Private Cab',
    price: '₹11,999',
    duration: '4D / 3N',
    image: '/content/destinations/uttarakhand/1.jpg',
    alt: 'Scenic Uttarakhand mountain temple and forested Himalayan valley',
  },
  {
    slug: 'rajasthan',
    destination: 'Rajasthan',
    badge: 'New Year Royal Heritage & Dunes',
    headline: 'Jaipur, Udaipur Lakes & Jaisalmer Desert Camp',
    subline: 'Heritage Stays • Sam Sand Dunes Camel Safari • Cultural Folk Night',
    price: '₹14,999',
    duration: '7D / 6N',
    image: '/content/destinations/rajasthan/1.jpg',
    alt: 'Royal Rajasthan sandstone heritage palace and desert architecture',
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
      aria-label="Christmas and New Year Destination Offer Slider"
      className="w-full bg-white pt-[76px] sm:pt-[84px] lg:pt-[90px] pb-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="relative overflow-hidden rounded-[20px] sm:rounded-[26px] bg-midnight-blue min-h-[250px] sm:min-h-[280px] lg:min-h-[310px] shadow-[0_18px_45px_-18px_rgba(4,29,51,0.45)] flex flex-col justify-between">
          {/* Full-bleed crossfading destination photos with subtle Ken Burns zoom */}
          {FESTIVE_SLIDES.map((slide, idx) => {
            const isActive = idx === active;
            return (
              <img
                key={slide.slug}
                src={slide.image}
                alt={slide.alt}
                aria-hidden={!isActive}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[1400ms] ease-out ${
                  isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                }`}
              />
            );
          })}

          {/* Rich festive gradient scrim for crisp contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#041D33]/92 via-[#041D33]/75 to-[#041D33]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041D33]/75 via-transparent to-[#041D33]/30" />

          {/* Top Bar: Destination Quick-Switcher Pills + Arrows */}
          <div className="relative z-10 flex items-center justify-between gap-2 px-4 sm:px-7 pt-4">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {FESTIVE_SLIDES.map((slide, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={slide.slug}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition-all cursor-pointer backdrop-blur-md ${
                      isActive
                        ? 'bg-amber-400 text-stone-950 shadow-sm scale-[1.03]'
                        : 'bg-white/15 text-white/90 hover:bg-white/25'
                    }`}
                  >
                    {slide.destination} · {slide.price}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous offer slide"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next offer slide"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center/Bottom Content Row */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 px-4 sm:px-7 py-5 sm:py-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider mb-2.5 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{current.badge}</span>
              </div>

              <h2 className="font-serif font-bold text-xl sm:text-2xl lg:text-3xl text-white leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                {current.headline}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-white/90 font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]">
                {current.subline}
              </p>
            </div>

            {/* Right Price & CTA Glass Card */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 bg-white/12 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 flex-shrink-0">
              <div className="pr-2 sm:border-r sm:border-white/20">
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-amber-200 font-bold">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  <span>{current.duration} · Starting</span>
                </div>
                <div className="text-xl sm:text-2xl font-serif font-extrabold text-white leading-tight">
                  {current.price}
                  <span className="text-xs font-sans font-normal text-white/80"> /person</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onClaimOffer(current.destination, `${current.headline} (${current.price}/pp)`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-saffron hover:bg-orange-500 text-white text-xs sm:text-sm font-bold transition-transform hover:scale-[1.02] cursor-pointer shadow-md"
                >
                  <span>Claim Festive Offer</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <Link
                  to={`/destinations/${current.slug}`}
                  className="inline-flex items-center px-3.5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold transition-colors"
                >
                  View {current.destination}
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-10 grid grid-cols-5 gap-1 px-4 sm:px-7 pb-3">
            {FESTIVE_SLIDES.map((slide, idx) => (
              <button
                key={slide.slug}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Go to ${slide.destination} offer`}
                className="h-1 rounded-full bg-white/25 overflow-hidden cursor-pointer"
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    idx === active ? 'w-full bg-amber-400' : idx < active ? 'w-full bg-white/60' : 'w-0 bg-amber-400'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
