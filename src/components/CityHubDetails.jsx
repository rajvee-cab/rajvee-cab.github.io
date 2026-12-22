import { SITE_CONFIG } from '@/config/site';
import Link from 'next/link';
import {
  Car,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { allRoutesData } from '@/data/allRoutesData';
import { formatWhatsAppCar, formatWhatsAppCity } from '@/utils/whatsapp';

const fleetTariffs = [
  {
    car: 'Maruti Swift Dzire / Hyundai Aura',
    shortName: 'Dzire / Aura',
    category: 'AC Sedan (4+1)',
    outstationRate: '₹11 - ₹12 / KM',
    oneWayNote: 'Zero Return Fare',
    idealFor: 'Solo commuters, couples, railway & airport drops',
  },
  {
    car: 'Maruti Suzuki Ertiga',
    shortName: 'Ertiga SUV',
    category: 'AC Family SUV (6+1)',
    outstationRate: '₹14 - ₹15 / KM',
    oneWayNote: 'Zero Return Fare',
    idealFor: 'Family tours, pilgrimage trips & medium luggage',
  },
  {
    car: 'Toyota Innova Crysta',
    shortName: 'Innova Crysta',
    category: 'Luxury SUV (7+1)',
    outstationRate: '₹18 - ₹20 / KM',
    oneWayNote: 'Corporate & VIP',
    idealFor: 'Corporate travel, executives & long highway tours',
  },
];

/**
 * Shared AEO summary, transparent city tariff chart, popular route corridors,
 * and visible FAQ section rendered across all 12 Gujarat city hub pages.
 */
export default function CityHubDetails({
  cityName,
  faqs = [],
  quickAnswer = '',
}) {
  const normalizedCity = cityName.toLowerCase();

  const outboundRoutes = allRoutesData.filter(
    (r) => r.origin.toLowerCase() === normalizedCity
  );
  const inboundRoutes = allRoutesData.filter(
    (r) =>
      r.destination.toLowerCase() === normalizedCity &&
      r.origin.toLowerCase() !== normalizedCity
  );

  // Prioritize dedicated static routes first, then popular Gujarat corridors
  const prioritizedOutbound = [
    ...outboundRoutes.filter((r) => r.isExistingFolder),
    ...outboundRoutes.filter((r) => !r.isExistingFolder),
  ];
  const prioritizedInbound = [
    ...inboundRoutes.filter((r) => r.isExistingFolder),
    ...inboundRoutes.filter((r) => !r.isExistingFolder),
  ];

  const cityRoutes = [...prioritizedOutbound, ...prioritizedInbound].slice(0, 8);

  const resolvedQuickAnswer =
    quickAnswer ||
    `Rajvee Cab provides 24x7 doorstep taxi service and car rental with driver in ${cityName}, Gujarat. One-way outstation AC Sedan cabs start at ₹11–₹12/KM, 6-seater Ertiga SUV at ₹14–₹15/KM, and Toyota Innova Crysta at ₹18–₹20/KM with zero return kilometer charges. Instant booking is available via ${SITE_CONFIG.phoneDisplay} or WhatsApp.`;

  return (
    <>
      {/* 1. AEO Quick Answer & City Tariff Chart */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quick Answer Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-50 border border-amber-200 shadow-sm mb-10">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mb-1.5">
                  Quick Guide: Cab Service &amp; Taxi Rates in {cityName}
                </h2>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed m-0">
                  {resolvedQuickAnswer}
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {cityName} Cab Tariff &amp; Car Rental Rates
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Transparent per-KM outstation rates from {cityName} with verified chauffeurs and clean AC vehicles.
            </p>
          </div>

          {/* Mobile Card Tariff View */}
          <div className="block md:hidden space-y-3.5">
            {fleetTariffs.map((v, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                      <Car className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{v.car}</span>
                    </h3>
                    <span className="text-xs text-slate-600 font-semibold block">
                      {v.category} • {v.oneWayNote}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-black text-emerald-700 block">
                      {v.outstationRate}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mb-3">{v.idealFor}</p>
                <a
                  href={formatWhatsAppCar({
                    name: `${v.car} in ${cityName}`,
                    category: v.category,
                    rate: v.outstationRate,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition min-h-[42px]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Book {v.shortName} in {cityName}</span>
                </a>
              </div>
            ))}
          </div>

          {/* Desktop/Tablet Table View */}
          <div className="hidden md:block overflow-x-auto shadow-sm rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-900 text-white text-xs uppercase font-bold tracking-wider">
                <tr>
                  <th className="p-4">Vehicle Model</th>
                  <th className="p-4">Capacity</th>
                  <th className="p-4">Rate Per KM</th>
                  <th className="p-4">One-Way Policy</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {fleetTariffs.map((v, i) => (
                  <tr key={i} className={`hover:bg-slate-50 ${i === 1 ? 'bg-amber-50/20' : ''}`}>
                    <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                      <Car className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{v.car}</span>
                    </td>
                    <td className="p-4">{v.category}</td>
                    <td className="p-4 font-bold text-emerald-700">{v.outstationRate}</td>
                    <td className="p-4 text-xs font-semibold text-slate-700">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        {v.oneWayNote}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <a
                        href={formatWhatsAppCar({
                          name: `${v.car} in ${cityName}`,
                          category: v.category,
                          rate: v.outstationRate,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-700 text-white font-bold text-xs inline-block transition"
                      >
                        Book Now
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. Popular Intercity Cab Routes from/to City */}
      {cityRoutes.length > 0 && (
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
                <Navigation className="w-3.5 h-3.5 text-amber-700" />
                <span>Verified Intercity Corridors</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Popular One-Way Taxi Routes for {cityName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Explore fixed one-way fares, highway travel times, and instant cab dispatch connected with {cityName}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {cityRoutes.map((route) => (
                <Link
                  key={route.slug}
                  href={`/${route.slug}/`}
                  prefetch={false}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-amber-50/40 hover:border-amber-400 transition group flex flex-col justify-between"
                >
                  <div>
                    <div className="text-sm font-extrabold text-slate-900 group-hover:text-amber-700 transition leading-snug mb-1">
                      {route.origin} to {route.destination} Cab
                    </div>
                    <div className="text-xs text-slate-500 font-medium mb-2.5">
                      ~{route.distanceKm} KM • {route.durationText}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-slate-200/80 text-xs">
                    <span className="font-black text-emerald-700">From {route.fares.sedan}</span>
                    <span className="text-slate-600 group-hover:text-amber-700 font-bold inline-flex items-center gap-0.5">
                      View <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/routes/"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-extrabold uppercase tracking-wider transition"
              >
                <span>Explore All 500+ Gujarat Cab Routes</span>
                <ChevronRight className="w-4 h-4 text-amber-400" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 3. Visible City-Specific FAQ Section (Matches FAQPage Schema 1-to-1) */}
      {faqs.length > 0 && (
        <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200" id="city-faq">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
                <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
                <span>Questions &amp; Answers</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Frequently Asked Questions — {cityName} Cab Service
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Direct answers regarding doorstep pickup, one-way pricing, and vehicle availability in {cityName}.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm"
                >
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      Q
                    </span>
                    <span>{faq.name}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-8 m-0 font-normal">
                    {faq.acceptedAnswer?.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-xs sm:text-sm text-slate-600 mb-3 font-medium">
                Need an immediate taxi in {cityName} or custom outstation quote?
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`tel:${SITE_CONFIG.phoneE164}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={formatWhatsAppCity(cityName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Book {cityName} Cab on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
