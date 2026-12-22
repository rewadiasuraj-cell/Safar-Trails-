import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Car,
  Users,
  Calendar,
  MapPin,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Phone,
} from 'lucide-react';
import { PRIMARY_PHONE, PRIMARY_PHONE_DISPLAY, WHATSAPP_NUMBER } from '../lib/seo/siteConfig';
import { trackPhoneCallClick, trackWhatsAppClick } from '../lib/analytics';

export interface VehicleOption {
  id: string;
  name: string;
  shortName: string;
  seats: number;
  seatsLabel: string;
  ratePerKm: number;
  driverAllowance: number;
  category: 'cab' | 'tempo';
  tag: string;
}

export interface RoutePreset {
  id: string;
  label: string;
  oneWayKm: number;
  defaultDays: number;
  localKm: number;
  guideSlug?: string;
}

export const VEHICLES: VehicleOption[] = [
  { id: 'sedan', name: 'AC Sedan (Dzire / Aura)', shortName: 'AC Sedan', seats: 4, seatsLabel: '4 Guests', ratePerKm: 11, driverAllowance: 300, category: 'cab', tag: 'Most Popular' },
  { id: 'ertiga', name: 'AC SUV (Maruti Ertiga)', shortName: 'Ertiga SUV', seats: 6, seatsLabel: '6 Guests', ratePerKm: 14, driverAllowance: 400, category: 'cab', tag: 'Small Family' },
  { id: 'crysta', name: 'Toyota Innova Crysta', shortName: 'Innova Crysta', seats: 7, seatsLabel: '6–7 Guests', ratePerKm: 18, driverAllowance: 500, category: 'cab', tag: 'Best for Hills' },
  { id: 'tempo-9', name: '9-Seater Maharaja Tempo', shortName: '9S Tempo', seats: 9, seatsLabel: '9 Guests', ratePerKm: 22, driverAllowance: 500, category: 'tempo', tag: 'Maharaja Seats' },
  { id: 'tempo-12', name: '12-Seater Pushback Tempo', shortName: '12S Tempo', seats: 12, seatsLabel: '12 Guests', ratePerKm: 24, driverAllowance: 500, category: 'tempo', tag: 'Group Favourite' },
  { id: 'tempo-17', name: '17-Seater AC Tempo Traveller', shortName: '17S Tempo', seats: 17, seatsLabel: '17 Guests', ratePerKm: 26, driverAllowance: 600, category: 'tempo', tag: 'Large Group' },
  { id: 'tempo-20', name: '20-Seater AC Tempo Traveller', shortName: '20S Tempo', seats: 20, seatsLabel: '20 Guests', ratePerKm: 30, driverAllowance: 700, category: 'tempo', tag: 'Yatra / Corporate' },
  { id: 'urbania', name: 'Force Urbania Luxury (12/17S)', shortName: 'Force Urbania', seats: 12, seatsLabel: '12–17 Guests', ratePerKm: 34, driverAllowance: 700, category: 'tempo', tag: 'VIP Luxury' },
];

export const ROUTE_PRESETS: RoutePreset[] = [
  { id: 'kainchi-dham', label: 'Delhi → Kainchi Dham & Nainital', oneWayKm: 320, defaultDays: 2, localKm: 40, guideSlug: '/guides/delhi-to-kainchi-dham-neem-karoli-baba-nainital-cab-cost' },
  { id: 'khatu-shyam', label: 'Delhi → Khatu Shyam & Salasar', oneWayKm: 275, defaultDays: 2, localKm: 120, guideSlug: '/guides/delhi-to-khatu-shyam-ji-salasar-balaji-tour-package-cab-cost' },
  { id: 'mehandipur', label: 'Delhi → Mehandipur Balaji', oneWayKm: 265, defaultDays: 1, localKm: 20, guideSlug: '/guides/delhi-to-mehandipur-balaji-cab-cost-darshan-guide' },
  { id: 'mathura-vrindavan', label: 'Delhi → Mathura, Vrindavan & Barsana', oneWayKm: 165, defaultDays: 2, localKm: 70, guideSlug: '/guides/delhi-to-prem-mandir-barsana-govardhan-parikrama-cab-cost' },
  { id: 'haridwar-rishikesh', label: 'Delhi → Haridwar & Rishikesh', oneWayKm: 240, defaultDays: 2, localKm: 50, guideSlug: '/guides/delhi-to-haridwar-rishikesh-cab-fare-tour-package-cost' },
  { id: 'agra', label: 'Delhi → Agra Taj Mahal', oneWayKm: 230, defaultDays: 1, localKm: 30, guideSlug: '/guides/delhi-to-agra-taj-mahal-same-day-tour-package-cab-cost' },
  { id: 'jaipur', label: 'Delhi → Jaipur Pink City', oneWayKm: 280, defaultDays: 2, localKm: 60 },
  { id: 'manali', label: 'Delhi → Manali & Solang Valley', oneWayKm: 530, defaultDays: 4, localKm: 80, guideSlug: '/guides/delhi-to-manali-tour-package-price-distance-guide' },
  { id: 'shimla', label: 'Delhi → Shimla & Kufri', oneWayKm: 350, defaultDays: 3, localKm: 60 },
  { id: 'amritsar', label: 'Delhi → Amritsar Golden Temple', oneWayKm: 455, defaultDays: 3, localKm: 60, guideSlug: '/guides/delhi-to-amritsar-golden-temple-wagah-border-tour-cost' },
  { id: 'ayodhya-varanasi', label: 'Delhi → Ayodhya & Varanasi', oneWayKm: 690, defaultDays: 4, localKm: 250, guideSlug: '/guides/delhi-to-ayodhya-ram-mandir-varanasi-tour-package-cost' },
  { id: 'custom', label: 'Custom Outstation Route', oneWayKm: 300, defaultDays: 2, localKm: 30 },
];

const MIN_KM_PER_DAY = 250;

interface CabFareCalculatorProps {
  defaultVehicleId?: string;
  defaultRouteId?: string;
  compact?: boolean;
  onRequestQuote?: (summary: string, destination?: string) => void;
}

export const CabFareCalculator: React.FC<CabFareCalculatorProps> = ({
  defaultVehicleId = 'sedan',
  defaultRouteId = 'kainchi-dham',
  compact = false,
  onRequestQuote,
}) => {
  const initialRoute = ROUTE_PRESETS.find((r) => r.id === defaultRouteId) ?? ROUTE_PRESETS[0];

  const [routeId, setRouteId] = useState<string>(initialRoute.id);
  const [customDest, setCustomDest] = useState<string>('');
  const [oneWayKm, setOneWayKm] = useState<number>(initialRoute.oneWayKm);
  const [tripType, setTripType] = useState<'round' | 'oneway'>('round');
  const [days, setDays] = useState<number>(initialRoute.defaultDays);
  const [vehicleId, setVehicleId] = useState<string>(defaultVehicleId);

  const selectedRoute = ROUTE_PRESETS.find((r) => r.id === routeId) ?? ROUTE_PRESETS[0];
  const selectedVehicle = VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0];

  const handleSelectRoute = (preset: RoutePreset) => {
    setRouteId(preset.id);
    if (preset.id !== 'custom') {
      setOneWayKm(preset.oneWayKm);
      setDays(preset.defaultDays);
    }
  };

  const estimate = useMemo(() => {
    const safeKm = Math.max(50, Math.min(5000, Number(oneWayKm) || 250));
    const safeDays = Math.max(1, Math.min(20, Number(days) || 1));
    const localKm = routeId === 'custom' ? 30 : selectedRoute.localKm;

    // For round trips, actual running = (2 * oneWayKm) + local sightseeing; billed at min 250 km/day.
    // For one-way drops, standard outstation return-empty minimum applies (approx 1.6x one-way or 250 km min).
    const estimatedRunningKm =
      tripType === 'round'
        ? safeKm * 2 + localKm
        : Math.round(Math.max(safeKm * 1.5, MIN_KM_PER_DAY));
    const minBillableKm = safeDays * MIN_KM_PER_DAY;
    const billableKm = tripType === 'round' ? Math.max(estimatedRunningKm, minBillableKm) : estimatedRunningKm;

    const baseFare = billableKm * selectedVehicle.ratePerKm;
    const driverAllowanceTotal = safeDays * selectedVehicle.driverAllowance;
    const totalFare = baseFare + driverAllowanceTotal;
    const perPerson = Math.round(totalFare / selectedVehicle.seats);

    return {
      safeKm,
      safeDays,
      billableKm,
      minApplied: tripType === 'round' && minBillableKm > estimatedRunningKm,
      baseFare,
      driverAllowanceTotal,
      totalFare,
      perPerson,
    };
  }, [oneWayKm, days, tripType, routeId, selectedRoute.localKm, selectedVehicle]);

  const routeLabel =
    routeId === 'custom'
      ? customDest.trim()
        ? `Delhi → ${customDest.trim()}`
        : `Delhi Outstation (${estimate.safeKm} km one-way)`
      : selectedRoute.label;

  const summaryText = `${routeLabel} | ${selectedVehicle.name} | ${tripType === 'round' ? 'Round Trip' : 'One-Way Drop'} | ${estimate.safeDays} Day${estimate.safeDays > 1 ? 's' : ''} | Est. ₹${estimate.totalFare.toLocaleString('en-IN')}`;

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Safar Trails! I used your Cab Fare Calculator and would like an exact all-inclusive quote:\n\n• Route: ${routeLabel}\n• Vehicle: ${selectedVehicle.name}\n• Trip Type: ${tripType === 'round' ? 'Round Trip' : 'One-Way Drop'}\n• Duration: ${estimate.safeDays} Day(s)\n• Approx. Billable KM: ${estimate.billableKm} km\n• Calculator Estimate: ₹${estimate.totalFare.toLocaleString('en-IN')} (+ tolls/state tax at actuals)\n\nPlease share final best rate & vehicle availability.`
  )}`;

  return (
    <div className="rounded-3xl border border-stone-200 bg-white shadow-lg overflow-hidden">
      {/* Header strip */}
      <div className="bg-gradient-to-r from-midnight-blue via-deep-emerald to-emerald-900 px-5 sm:px-7 py-5 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-luxury-gold/20 border border-luxury-gold/40 flex items-center justify-center text-luxury-gold shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight leading-tight">
              Instant Cab &amp; Tempo Traveller Fare Calculator
            </h2>
            <p className="text-xs sm:text-sm text-stone-200 mt-0.5">
              Transparent Delhi NCR per-km estimate in 3 seconds — zero hidden charges
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 border border-white/20 text-luxury-gold">
          <ShieldCheck className="w-3.5 h-3.5" />
          250 km/day Standard Billing
        </span>
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'lg:grid-cols-[1.25fr_0.9fr]' : 'lg:grid-cols-[1.3fr_0.85fr]'} gap-6 p-5 sm:p-7`}>
        {/* Left: Controls */}
        <div className="space-y-5">
          {/* Popular Route Presets */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
              1. Select Popular Delhi Route (or Custom KM)
            </label>
            <div className="flex flex-wrap gap-2">
              {ROUTE_PRESETS.map((preset) => {
                const active = preset.id === routeId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectRoute(preset)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-midnight-blue text-white border-midnight-blue shadow-sm'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-midnight-blue/40 hover:bg-stone-100'
                    }`}
                  >
                    {preset.label.replace('Delhi → ', '')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom route name + One-way distance + Days + Trip type */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="calc-km" className="block text-xs font-bold text-stone-700 mb-1.5">
                One-Way Distance (km)
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="calc-km"
                  type="number"
                  min={50}
                  max={3000}
                  step={10}
                  value={oneWayKm}
                  onChange={(e) => {
                    setOneWayKm(Number(e.target.value));
                    if (routeId !== 'custom') setRouteId('custom');
                  }}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold text-midnight-blue focus:outline-none focus:ring-2 focus:ring-deep-emerald"
                />
              </div>
            </div>

            <div>
              <label htmlFor="calc-days" className="block text-xs font-bold text-stone-700 mb-1.5">
                Trip Duration (Days)
              </label>
              <div className="flex items-center rounded-xl border border-stone-300 overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => setDays((d) => Math.max(1, d - 1))}
                  className="px-3.5 py-2.5 text-sm font-bold text-stone-700 hover:bg-stone-100 cursor-pointer"
                  aria-label="Decrease days"
                >
                  −
                </button>
                <div className="flex-1 text-center text-sm font-bold text-midnight-blue flex items-center justify-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-stone-400" />
                  <span>{days} {days === 1 ? 'Day' : 'Days'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDays((d) => Math.min(15, d + 1))}
                  className="px-3.5 py-2.5 text-sm font-bold text-stone-700 hover:bg-stone-100 cursor-pointer"
                  aria-label="Increase days"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold text-stone-700 mb-1.5">Trip Type</span>
              <div className="grid grid-cols-2 rounded-xl border border-stone-300 p-1 bg-stone-50">
                <button
                  type="button"
                  onClick={() => setTripType('round')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    tripType === 'round' ? 'bg-midnight-blue text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Round Trip
                </button>
                <button
                  type="button"
                  onClick={() => setTripType('oneway')}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    tripType === 'oneway' ? 'bg-midnight-blue text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  One-Way
                </button>
              </div>
            </div>
          </div>

          {routeId === 'custom' && (
            <div>
              <label htmlFor="calc-dest" className="block text-xs font-bold text-stone-700 mb-1.5">
                Destination City / Temple Name (Optional)
              </label>
              <input
                id="calc-dest"
                type="text"
                placeholder="e.g., Mussoorie, Jim Corbett, Udaipur, Kasol..."
                value={customDest}
                onChange={(e) => setCustomDest(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm text-midnight-blue focus:outline-none focus:ring-2 focus:ring-deep-emerald"
              />
            </div>
          )}

          {/* Vehicle Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
              2. Choose Vehicle (Cab or Tempo Traveller)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {VEHICLES.map((v) => {
                const active = v.id === vehicleId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVehicleId(v.id)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'border-deep-emerald bg-emerald-50/70 ring-2 ring-deep-emerald/25 shadow-sm'
                        : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-extrabold text-midnight-blue leading-tight">
                        {v.shortName}
                      </span>
                      {v.category === 'tempo' ? (
                        <Users className="w-3.5 h-3.5 text-deep-emerald shrink-0" />
                      ) : (
                        <Car className="w-3.5 h-3.5 text-deep-emerald shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1">{v.seatsLabel}</p>
                    <p className="text-xs font-bold text-deep-emerald mt-1">₹{v.ratePerKm}/km</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Estimate Output Card */}
        <div className="rounded-2xl bg-stone-50 border border-stone-200 p-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2 border-b border-stone-200 pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                  Estimated Total Fare
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-midnight-blue mt-0.5 tracking-tight">
                  ₹{estimate.totalFare.toLocaleString('en-IN')}
                </p>
                <p className="text-xs font-semibold text-emerald-700 mt-1">
                  ≈ ₹{estimate.perPerson.toLocaleString('en-IN')} / person (for {selectedVehicle.seats} guests)
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold uppercase tracking-wide shrink-0">
                {selectedVehicle.tag}
              </span>
            </div>

            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-stone-700">
                <span>Route</span>
                <span className="font-bold text-midnight-blue text-right">{routeLabel}</span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span>Vehicle</span>
                <span className="font-bold text-midnight-blue text-right">{selectedVehicle.name}</span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span>
                  Running ({estimate.billableKm} km × ₹{selectedVehicle.ratePerKm})
                </span>
                <span className="font-semibold text-stone-900">
                  ₹{estimate.baseFare.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-stone-700">
                <span>
                  Driver Allowance ({estimate.safeDays}d × ₹{selectedVehicle.driverAllowance})
                </span>
                <span className="font-semibold text-stone-900">
                  ₹{estimate.driverAllowanceTotal.toLocaleString('en-IN')}
                </span>
              </div>
              {estimate.minApplied && (
                <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                  Includes standard 250 km/day minimum outstation billing ({estimate.safeDays} days = {estimate.safeDays * MIN_KM_PER_DAY} km).
                </p>
              )}
            </div>

            <div className="space-y-1.5 text-[11px] text-stone-600 pt-2 border-t border-stone-200">
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Fuel, verified highway driver &amp; clean AC vehicle included
              </p>
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Tolls, state border tax &amp; parking at actuals (or ask for fixed quote)
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('cab_fare_calculator', routeLabel)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Exact Quote on WhatsApp</span>
            </a>

            {onRequestQuote && (
              <button
                type="button"
                onClick={() => onRequestQuote(summaryText, routeLabel)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-midnight-blue hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>Request All-Inclusive Callback</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <a
              href={`tel:${PRIMARY_PHONE}`}
              onClick={() => trackPhoneCallClick('cab_fare_calculator')}
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-midnight-blue pt-1"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Or call directly: {PRIMARY_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
