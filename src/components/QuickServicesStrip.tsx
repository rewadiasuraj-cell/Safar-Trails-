import React from 'react';
import { Plane, Calculator, Users, Sparkles, ArrowRight } from 'lucide-react';

interface QuickServicesStripProps {
  onNavigate: (view: string) => void;
}

const QUICK_SERVICES = [
  {
    view: 'flight-booking',
    href: '/flight-booking',
    title: 'Flight Ticket Booking',
    subtitle: 'Domestic, International & Group (9+) Fares',
    badge: 'New',
    icon: Plane,
  },
  {
    view: 'cab-fare-calculator',
    href: '/cab-fare-calculator',
    title: 'Cab Fare Calculator',
    subtitle: 'Instant Delhi Outstation Sedan & Innova Quote',
    badge: '₹11/km',
    icon: Calculator,
  },
  {
    view: 'tempo-traveller',
    href: '/tempo-traveller',
    title: 'Tempo Traveller Rental',
    subtitle: '9–26 Seater Pushback & Force Urbania Delhi',
    badge: '₹22/km',
    icon: Users,
  },
  {
    view: 'ai-planner',
    href: '/ai-planner',
    title: 'Free AI Trip Planner',
    subtitle: 'Custom Day-by-Day Itinerary + Budget in 2 Mins',
    badge: 'Free',
    icon: Sparkles,
  },
];

export const QuickServicesStrip: React.FC<QuickServicesStripProps> = ({ onNavigate }) => {
  return (
    <section
      aria-label="Safar Trails Quick Travel Tools and Services"
      className="w-full bg-white py-5 sm:py-7 border-b border-stone-100"
    >
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {QUICK_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.view}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.view);
                }}
                className="group flex items-start gap-3.5 rounded-2xl border border-stone-200/90 bg-stone-50/70 hover:bg-white hover:border-deep-emerald/50 hover:shadow-md p-4 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-midnight-blue text-luxury-gold flex items-center justify-center shrink-0 group-hover:bg-deep-emerald transition-colors">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-midnight-blue group-hover:text-deep-emerald transition-colors truncate">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 leading-snug line-clamp-2">
                    {item.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-deep-emerald mt-2">
                    Open tool
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
