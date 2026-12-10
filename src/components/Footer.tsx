import React from 'react';
import { SafarLogo } from './SafarLogo';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Heart,
  Globe,
  Lock,
  Facebook,
  Instagram
} from 'lucide-react';
import { AIIcon } from './AIIcon';
import { NewsletterSignup } from './NewsletterSignup';
import { trackPhoneCallClick } from '../lib/analytics';
import {
  BRAND_TAGLINE,
  DISPLAY_ADDRESS,
  PRIMARY_EMAIL,
  PRIMARY_PHONE,
  PRIMARY_PHONE_DISPLAY,
  SOCIAL_PROFILES,
} from '../lib/seo/siteConfig';

interface FooterProps {
  onNavigate: (view: string, param?: string) => void;
  onOpenPolicyModal: (policyType: 'privacy' | 'terms' | 'cancellation') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenPolicyModal
}) => {
  const popularDestinations = [
    { name: 'Kashmir Holiday Packages', slug: 'kashmir' },
    { name: 'Goa Beach & Heritage Packages', slug: 'goa' },
    { name: 'Kerala Backwaters & Munnar', slug: 'kerala' },
    { name: 'Royal Rajasthan Heritage Circuit', slug: 'rajasthan' },
    { name: 'Himachal Snow & Valleys', slug: 'himachal-pradesh' },
    { name: 'Andaman Island & Scuba Tours', slug: 'andaman' },
    { name: 'Northeast & Meghalaya Living Bridges', slug: 'northeast-india' },
    { name: 'Uttarakhand Rafting & Devbhoomi', slug: 'uttarakhand' },
    { name: 'Auli Skiing & Snow Retreat', slug: 'auli' },
    { name: 'Jaisalmer Desert & Sonar Qila', slug: 'jaisalmer' },
    { name: 'Darjeeling Tea & Tiger Hill', slug: 'darjeeling' }
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    view: string,
    param?: string
  ) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(view, param);
    }
  };

  return (
    <footer id="main-footer" className="w-full bg-midnight-blue text-stone-300 pt-16 pb-24 lg:pb-12 border-t border-luxury-gold/20">
      <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label="Safar Trails home"
              className="cursor-pointer inline-flex items-center"
            >
              <SafarLogo
                variant="dark"
                size="lg"
              />
            </a>
            
            {/* Was "India's premier AI-powered domestic travel agency" - a
                superlative nobody can substantiate, and the line Google was
                quoting in its search snippet. Replaced with what the business
                actually does, which is both true and more specific than what
                every other agency writes. */}
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-sm pt-1">
              Safar Trails plans custom India holidays from New Delhi — hand-built itineraries,
              verified stays, trained local drivers, and a person on WhatsApp for the whole trip.
            </p>

            {/* "Ministry of Tourism Compliant" was removed. No such status exists:
                the Ministry runs a RECOGNITION scheme for travel agents, with an
                application and a certificate. Presenting "compliant" behind a
                shield icon reads as an official endorsement that was never
                granted, which is the same problem as the invented review counts.
                If the recognition is obtained, say "Ministry of Tourism
                Recognised Travel Agent" and add the certificate number - that is
                a far stronger claim precisely because it is checkable. */}
            <div className="pt-2 flex items-center gap-3 text-xs text-stone-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-luxury-gold" />
              <span>GST Registered</span>
            </div>

            {/* Two icons, because two accounts exist. SOCIAL_PROFILES holds
                Facebook and Instagram; a row of four with an X and a YouTube
                mark would be four links, two of which go nowhere. */}
            <div className="pt-1 flex items-center gap-2.5">
              {SOCIAL_PROFILES.map((href) => {
                const isInstagram = href.includes('instagram');
                const label = isInstagram ? 'Instagram' : 'Facebook';
                const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    view: string,
    param?: string
  ) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(view, param);
    }
  };

  return (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Safar Trails on ${label}`}
                    title={label}
                    className="w-9 h-9 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:border-white/45 flex items-center justify-center transition-colors"
                  >
                    {isInstagram ? (
                      <Instagram className="w-[18px] h-[18px] text-white" aria-hidden="true" />
                    ) : (
                      <Facebook className="w-[18px] h-[18px] text-white" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>

            <div className="pt-5">
              <NewsletterSignup />
            </div>
          </div>

          {/* Column 2: Popular Destinations */}
          <div className="space-y-3 text-xs">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest">
              Destinations
            </h3>
            <ul className="space-y-2 text-stone-300">
              {popularDestinations.map((d) => (
                <li key={d.slug}>
                  <a
                    href={`/destinations/${d.slug}`}
                    onClick={(e) => handleLinkClick(e, 'destination-detail', d.slug)}
                    className="hover:text-luxury-gold transition-colors text-left cursor-pointer"
                  >
                    {d.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="space-y-3 text-xs">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest">
              Explore
            </h3>
            <ul className="space-y-2 text-stone-300">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/ai-planner"
                  onClick={(e) => handleLinkClick(e, 'ai-planner')}
                  className="hover:text-luxury-gold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <AIIcon className="w-3 h-3 text-white" />
                  <span>AI Trip Studio</span>
                </a>
              </li>
              <li>
                <a
                  href="/packages"
                  onClick={(e) => handleLinkClick(e, 'packages')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Curated Holiday Packages
                </a>
              </li>
              <li>
                <a
                  href="/winter-tour-packages"
                  onClick={(e) => handleLinkClick(e, 'winter-tour-packages')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Winter &amp; Snow Packages
                </a>
              </li>
              <li>
                <a
                  href="/honeymoon-packages"
                  onClick={(e) => handleLinkClick(e, 'honeymoon-packages')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Honeymoon Packages
                </a>
              </li>
              <li>
                <a
                  href="/family-tour-packages"
                  onClick={(e) => handleLinkClick(e, 'family-tour-packages')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Family Tour Packages
                </a>
              </li>
              <li>
                <a
                  href="/weekend-getaways"
                  onClick={(e) => handleLinkClick(e, 'weekend-getaways')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Weekend Getaways
                </a>
              </li>
              <li>
                <a
                  href="/spiritual-yatra-packages"
                  onClick={(e) => handleLinkClick(e, 'spiritual-yatra-packages')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Spiritual &amp; Yatra Packages
                </a>
              </li>
              <li>
                <a
                  href="/international-tour-packages"
                  onClick={(e) => handleLinkClick(e, 'international-tour-packages')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  International Packages
                </a>
              </li>
              <li>
                <a
                  href="/cab-service"
                  onClick={(e) => handleLinkClick(e, 'cab-service')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Outstation Cab Service
                </a>
              </li>
              <li>
                <a
                  href="/tempo-traveller"
                  onClick={(e) => handleLinkClick(e, 'tempo-traveller')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Tempo Traveller Rental
                </a>
              </li>
              <li>
                <a
                  href="/sightseeing-tours"
                  onClick={(e) => handleLinkClick(e, 'sightseeing-tours')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  City Sightseeing Tours
                </a>
              </li>
              <li>
                <a
                  href="/guides"
                  onClick={(e) => handleLinkClick(e, 'guides')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Travel Guides & Insights
                </a>
              </li>
              <li>
                <a
                  href="/about-us"
                  onClick={(e) => handleLinkClick(e, 'why-us')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Why SafarTrails
                </a>
              </li>
              {/* Contact Us left the header nav when it was cut from seven
                  links to three. /contact-us is in SITE_NAV_LINKS and so is
                  prerendered on every page; this is the React link that keeps
                  that honest. */}
              <li>
                <a
                  href="/contact-us"
                  onClick={(e) => handleLinkClick(e, 'contact-us')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Concierge */}
          <div className="space-y-3 text-xs">
            <h3 className="text-[11px] font-bold text-white uppercase tracking-widest">
              Contact Concierge
            </h3>
            <ul className="space-y-2.5 text-stone-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-luxury-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic leading-relaxed">{DISPLAY_ADDRESS}</address>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-luxury-gold flex-shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${PRIMARY_PHONE}`}
                  onClick={() => trackPhoneCallClick('footer')}
                  className="hover:text-luxury-gold transition-colors"
                >
                  {PRIMARY_PHONE_DISPLAY} <span className="text-stone-400">(24/7 helpline)</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-luxury-gold flex-shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${PRIMARY_EMAIL}`}
                  className="hover:text-luxury-gold transition-colors break-all"
                >
                  {PRIMARY_EMAIL}
                </a>
              </li>
              <li className="pt-2">
                <div className="inline-block px-3 py-1.5 rounded-xl bg-white/5 text-stone-300 text-[11px] font-medium border border-white/10">
                  ⚡ Average WhatsApp Response: <strong className="text-white">Under 3 mins</strong>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Verified Platforms & Business Listings Trust Bar */}
        <div className="py-6 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-stone-400 shrink-0">
              Verified &amp; Listed On
            </span>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {[
                { label: 'Google Business (4.9★)', href: 'https://g.page/r/CTW1s_2ahEdtEBM/review' },
                { label: 'Justdial Verified (4.9★)', href: 'https://www.justdial.com/Delhi/Safar-Trails-Pillar-No-876-Dwarka-More/011PXX11-XX11-260905140822-I4P6_BZDET' },
                { label: 'TripAdvisor', href: 'https://www.tripadvisor.in/Attraction_Review-g304551-d34865759-Reviews-Safar_Trails-New_Delhi_National_Capital_Territory_of_Delhi.html' },
                { label: 'IndiaMART Verified', href: 'https://www.indiamart.com/' },
                { label: 'Sulekha Live', href: 'https://www.sulekha.com/' },
                { label: 'Pinterest', href: 'https://in.pinterest.com/infosafartrails/' },
                { label: 'YouTube', href: 'https://www.youtube.com/@safartrails_india' },
                { label: 'Instagram', href: 'https://www.instagram.com/thesafartrails/' },
                { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594559510760' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-stone-200 hover:text-luxury-gold transition-colors text-[11px] font-semibold"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 border-t border-white/5">
          <div>
            © {new Date().getFullYear()} SafarTrails Private Limited. All rights reserved. •{' '}
            <span className="italic">{BRAND_TAGLINE} — AI plans. Experts perfect.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => onOpenPolicyModal('privacy')}
              className="hover:text-luxury-gold transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenPolicyModal('terms')}
              className="hover:text-luxury-gold transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <span>•</span>
            <button
              onClick={() => onOpenPolicyModal('cancellation')}
              className="hover:text-luxury-gold transition-colors cursor-pointer"
            >
              Booking & Cancellation
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
