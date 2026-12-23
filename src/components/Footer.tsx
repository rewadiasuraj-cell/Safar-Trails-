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
  Instagram,
  Youtube
} from 'lucide-react';
import { AIIcon } from './AIIcon';
import { NewsletterSignup } from './NewsletterSignup';
import { trackPhoneCallClick } from '../lib/analytics';
import {
  BRAND_TAGLINE,
  DISPLAY_ADDRESS,
  GST_NUMBER,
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
              <ShieldCheck className="w-4 h-4 text-luxury-gold shrink-0" />
              <span>GST Registered • GSTIN: {GST_NUMBER}</span>
            </div>

            {/* Verified social & directory platform profiles */}
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-widest text-stone-400 mb-2.5">
                Find Us &amp; Verified Profiles
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_PROFILES.map((href) => {
                  const getPlatform = (url: string) => {
                    if (url.includes('instagram')) {
                      return {
                        label: 'Instagram',
                        badgeClass: 'hover:border-pink-400/60 hover:bg-pink-500/15',
                        icon: <Instagram className="w-5 h-5 text-pink-400 shrink-0" aria-hidden="true" />,
                      };
                    }
                    if (url.includes('youtube')) {
                      return {
                        label: 'YouTube',
                        badgeClass: 'hover:border-red-400/60 hover:bg-red-500/15',
                        icon: <Youtube className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />,
                      };
                    }
                    if (url.includes('justdial')) {
                      return {
                        label: 'Justdial',
                        badgeClass: 'hover:border-amber-400/60 hover:bg-amber-500/15',
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                            <rect width="24" height="24" rx="5" fill="#F97316" />
                            <text x="12" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="sans-serif">
                              Jd
                            </text>
                          </svg>
                        ),
                      };
                    }
                    if (url.includes('tripadvisor')) {
                      return {
                        label: 'TripAdvisor',
                        badgeClass: 'hover:border-emerald-400/60 hover:bg-emerald-500/15',
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                            <circle cx="12" cy="12" r="11" fill="#34E0A1" />
                            <circle cx="8.5" cy="12.5" r="3" fill="#FFFFFF" stroke="#041D33" strokeWidth="1.3" />
                            <circle cx="15.5" cy="12.5" r="3" fill="#FFFFFF" stroke="#041D33" strokeWidth="1.3" />
                            <circle cx="8.5" cy="12.5" r="1.1" fill="#041D33" />
                            <circle cx="15.5" cy="12.5" r="1.1" fill="#041D33" />
                            <path d="M12 13.8l-1.4 2h2.8z" fill="#041D33" />
                          </svg>
                        ),
                      };
                    }
                    if (url.includes('pinterest')) {
                      return {
                        label: 'Pinterest',
                        badgeClass: 'hover:border-rose-400/60 hover:bg-rose-500/15',
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                            <circle cx="12" cy="12" r="11" fill="#E60023" />
                            <path
                              d="M12.2 6.5c-3.1 0-4.9 2.1-4.9 4.2 0 1 .5 2 1.4 2.4.2.1.3 0 .3-.2l.2-.8c0-.1 0-.2-.1-.3-.3-.4-.5-.9-.5-1.5 0-1.5 1.1-2.8 3-2.8 1.6 0 2.6 1 2.6 2.5 0 1.7-.9 2.9-2 2.9-.6 0-1.1-.5-.9-1.2.2-.8.5-1.6.5-2.1 0-.5-.3-.9-.8-.9-.7 0-1.2.7-1.2 1.6 0 .6.2 1 .2 1l-.8 3.4c-.2.9-.1 2.1 0 2.2 0 .1.1.1.2 0 .1-.1 1-1.3 1.3-2.3l.4-1.5c.3.5 1 .9 1.7.9 2.2 0 3.7-2 3.7-4.5 0-2.3-1.9-4-4.3-4z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        ),
                      };
                    }
                    if (url.includes('trustpilot')) {
                      return {
                        label: 'Trustpilot',
                        badgeClass: 'hover:border-emerald-400/60 hover:bg-emerald-500/15',
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                            <rect width="24" height="24" rx="5" fill="#00B67A" />
                            <path
                              d="M12 4.8l1.95 5.95h6.25l-5.05 3.68 1.93 5.97L12 16.72 6.92 20.4l1.93-5.97L3.8 10.75h6.25z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        ),
                      };
                    }
                    if (url.includes('indiamart')) {
                      return {
                        label: 'IndiaMART',
                        badgeClass: 'hover:border-teal-400/60 hover:bg-teal-500/15',
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                            <rect width="24" height="24" rx="5" fill="#2E3192" />
                            <text x="12" y="16.2" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">
                              IM
                            </text>
                          </svg>
                        ),
                      };
                    }
                    if (url.includes('medium.com')) {
                      return {
                        label: 'Medium',
                        badgeClass: 'hover:border-stone-300/60 hover:bg-white/20',
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                            <rect width="24" height="24" rx="5" fill="#111827" />
                            <circle cx="7.5" cy="12" r="4.2" fill="#FFFFFF" />
                            <ellipse cx="14.5" cy="12" rx="2.2" ry="4" fill="#FFFFFF" />
                            <ellipse cx="18.7" cy="12" rx="0.95" ry="3.6" fill="#FFFFFF" />
                          </svg>
                        ),
                      };
                    }
                    if (url.includes('quora.com')) {
                      return {
                        label: 'Quora',
                        badgeClass: 'hover:border-red-400/60 hover:bg-red-500/15',
                        icon: (
                          <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                            <rect width="24" height="24" rx="5" fill="#B92B27" />
                            <text x="12" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily="Georgia, serif">
                              Q
                            </text>
                          </svg>
                        ),
                      };
                    }
                    return {
                      label: 'Facebook',
                      badgeClass: 'hover:border-sky-400/60 hover:bg-sky-500/15',
                      icon: <Facebook className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />,
                    };
                  };

                  const platform = getPlatform(href);
                  return (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Safar Trails on ${platform.label}`}
                      title={`Safar Trails on ${platform.label}`}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-white transition-all ${platform.badgeClass}`}
                    >
                      {platform.icon}
                      <span>{platform.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-5">
              <NewsletterSignup />
            </div>
          </div>

          {/* Column 2 & 3: Destinations & Explore side-by-side on mobile */}
          <div className="grid grid-cols-2 gap-6 md:contents">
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
                  href="/kashmir-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'kashmir-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Kashmir Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/manali-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'manali-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Manali Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/auli-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'auli-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Auli Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/jaisalmer-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'jaisalmer-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Jaisalmer Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/tempo-traveller-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'tempo-traveller-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Group &amp; Tempo Tours from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/shimla-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'shimla-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Shimla Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/uttarakhand-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'uttarakhand-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Uttarakhand Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/rajasthan-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'rajasthan-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Rajasthan Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/kerala-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'kerala-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Kerala Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/dubai-tour-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'dubai-tour-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Dubai Packages from Delhi
                </a>
              </li>
              <li>
                <a
                  href="/chardham-yatra-packages-from-delhi"
                  onClick={(e) => handleLinkClick(e, 'chardham-yatra-packages-from-delhi')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Chardham Yatra from Delhi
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
                  href="/flight-booking"
                  onClick={(e) => handleLinkClick(e, 'flight-booking')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Flight Ticket Booking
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
                  href="/cab-fare-calculator"
                  onClick={(e) => handleLinkClick(e, 'cab-fare-calculator')}
                  className="hover:text-luxury-gold transition-colors cursor-pointer"
                >
                  Cab Fare Calculator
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
        <div className="py-7 border-t border-white/10">
          <div className="flex flex-col gap-3.5">
            <span className="text-xs font-bold uppercase tracking-widest text-stone-300">
              Verified &amp; Listed On
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                {
                  label: 'Google Business (4.9★)',
                  href: 'https://g.page/r/CTW1s_2ahEdtEBM/review',
                  hover: 'hover:border-blue-400/60 hover:bg-blue-500/15',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
                      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z" />
                      <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z" />
                      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c.9-2.9 3.6-4.9 6.8-4.9z" />
                    </svg>
                  ),
                },
                {
                  label: 'Justdial Verified (4.9★)',
                  href: 'https://www.justdial.com/Delhi/Safar-Trails-Pillar-No-876-Dwarka-More/011PXX11-XX11-260905140822-I4P6_BZDET',
                  hover: 'hover:border-amber-400/60 hover:bg-amber-500/15',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                      <rect width="24" height="24" rx="5" fill="#F97316" />
                      <text x="12" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="sans-serif">
                        Jd
                      </text>
                    </svg>
                  ),
                },
                {
                  label: 'TripAdvisor',
                  href: 'https://www.tripadvisor.in/Attraction_Review-g304551-d34865759-Reviews-Safar_Trails-New_Delhi_National_Capital_Territory_of_Delhi.html',
                  hover: 'hover:border-emerald-400/60 hover:bg-emerald-500/15',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                      <circle cx="12" cy="12" r="11" fill="#34E0A1" />
                      <circle cx="8.5" cy="12.5" r="3" fill="#FFFFFF" stroke="#041D33" strokeWidth="1.3" />
                      <circle cx="15.5" cy="12.5" r="3" fill="#FFFFFF" stroke="#041D33" strokeWidth="1.3" />
                      <circle cx="8.5" cy="12.5" r="1.1" fill="#041D33" />
                      <circle cx="15.5" cy="12.5" r="1.1" fill="#041D33" />
                      <path d="M12 13.8l-1.4 2h2.8z" fill="#041D33" />
                    </svg>
                  ),
                },
                {
                  label: 'IndiaMART Verified',
                  href: 'https://www.indiamart.com/',
                  hover: 'hover:border-indigo-400/60 hover:bg-indigo-500/15',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                      <rect width="24" height="24" rx="5" fill="#2E3192" />
                      <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
                        IM
                      </text>
                    </svg>
                  ),
                },
                {
                  label: 'Sulekha Live',
                  href: 'https://www.sulekha.com/',
                  hover: 'hover:border-orange-400/60 hover:bg-orange-500/15',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                      <circle cx="12" cy="12" r="11" fill="#E11D48" />
                      <text x="12" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">
                        S
                      </text>
                    </svg>
                  ),
                },
                {
                  label: 'Pinterest',
                  href: 'https://in.pinterest.com/infosafartrails/',
                  hover: 'hover:border-rose-400/60 hover:bg-rose-500/15',
                  icon: (
                    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                      <circle cx="12" cy="12" r="11" fill="#E60023" />
                      <path
                        d="M12.2 6.5c-3.1 0-4.9 2.1-4.9 4.2 0 1 .5 2 1.4 2.4.2.1.3 0 .3-.2l.2-.8c0-.1 0-.2-.1-.3-.3-.4-.5-.9-.5-1.5 0-1.5 1.1-2.8 3-2.8 1.6 0 2.6 1 2.6 2.5 0 1.7-.9 2.9-2 2.9-.6 0-1.1-.5-.9-1.2.2-.8.5-1.6.5-2.1 0-.5-.3-.9-.8-.9-.7 0-1.2.7-1.2 1.6 0 .6.2 1 .2 1l-.8 3.4c-.2.9-.1 2.1 0 2.2 0 .1.1.1.2 0 .1-.1 1-1.3 1.3-2.3l.4-1.5c.3.5 1 .9 1.7.9 2.2 0 3.7-2 3.7-4.5 0-2.3-1.9-4-4.3-4z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  ),
                },
                {
                  label: 'YouTube',
                  href: 'https://www.youtube.com/@safartrails_india',
                  hover: 'hover:border-red-400/60 hover:bg-red-500/15',
                  icon: <Youtube className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />,
                },
                {
                  label: 'Instagram',
                  href: 'https://www.instagram.com/thesafartrails/',
                  hover: 'hover:border-pink-400/60 hover:bg-pink-500/15',
                  icon: <Instagram className="w-5 h-5 text-pink-400 shrink-0" aria-hidden="true" />,
                },
                {
                  label: 'Facebook',
                  href: 'https://www.facebook.com/profile.php?id=61594559510760',
                  hover: 'hover:border-sky-400/60 hover:bg-sky-500/15',
                  icon: <Facebook className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white transition-all text-xs sm:text-[13px] font-bold ${item.hover}`}
                >
                  {item.icon}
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
