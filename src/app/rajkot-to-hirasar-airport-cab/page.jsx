import { SITE_CONFIG } from '@/config/site';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import ConnectedRoutesSilo from '@/components/ConnectedRoutesSilo';
import { formatWhatsAppRoute, formatWhatsAppRouteCar, formatWhatsAppGeneral } from '@/utils/whatsapp';
import { Phone, MessageCircle, Plane, Clock, MapPin, CheckCircle2, ShieldCheck, Car, ChevronRight, HelpCircle, Navigation, Sparkles, AlertCircle } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/rajkot-to-hirasar-airport-cab/`,
  },
  title: 'Rajkot to Hirasar Airport Cab @ ₹699 Fixed | Taxi Service & Airport Drop - Rajvee Cab',
  description: `Book Rajkot to Hirasar Airport Cab & taxi service starting @ ₹699 fixed fare. 24x7 doorstep flight pickup & drop at Rajkot International Airport (HSR) with live flight tracking. Clean AC Dzire, Ertiga, and Innova Crysta. Call ${SITE_CONFIG.phoneDisplay}.`,
  keywords: [
    'Rajkot to Hirasar airport cab',
    'rajkot hirasar airport taxi service',
    'hirasar airport taxi service',
    'rajkot to hirasar airport taxi',
    'Hirasar airport taxi Rajkot',
    'Rajkot international airport cab booking',
    'Hirasar taxi fare',
    'cab to Hirasar airport',
    'Rajkot airport pickup taxi',
    'Hirasar to Rajkot city taxi',
    'rajkot airport cab service',
  ],
};

export default function RajkotToHirasarAirportPage() {
  const routeSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Rajkot to Hirasar Airport Cab & Taxi Service - Rajvee Cab',
    url: `${SITE_CONFIG.domain}/rajkot-to-hirasar-airport-cab/`,
    telephone: SITE_CONFIG.phoneE164,
    priceRange: '₹₹',
    image: `${SITE_CONFIG.domain}/frontend/imgs/logo-w.png`,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Rajvee Cab',
      telephone: SITE_CONFIG.phoneE164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Greenland Chokdi',
        addressLocality: 'Rajkot',
        addressRegion: 'Gujarat',
        postalCode: '360003',
        addressCountry: 'IN',
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Rajkot' },
      { '@type': 'Airport', name: 'Rajkot International Airport (Hirasar - HSR)' },
      { '@type': 'AdministrativeArea', name: 'Gujarat' },
    ],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: '699',
      availability: 'https://schema.org/InStock',
      description: 'Fixed rate cab from Rajkot city to Hirasar International Airport',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_CONFIG.domain}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Routes',
        item: `${SITE_CONFIG.domain}/routes/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Rajkot to Hirasar Airport Cab',
        item: `${SITE_CONFIG.domain}/rajkot-to-hirasar-airport-cab/`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How much is the taxi fare from Rajkot city to Hirasar Airport?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Taxi fare from Rajkot city to Rajkot Hirasar International Airport (HSR) starts at a fixed upfront price of ₹699 for AC Sedan (Swift Dzire / Hyundai Aura) with zero surge pricing.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the distance and travel time to Hirasar Airport?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Hirasar International Airport is approximately 30 KM from Rajkot city center, taking around 30 to 35 minutes via National Highway 27.',
        },
      },
      {
        '@type': 'Question',
        name: 'What happens if my incoming flight is delayed?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We track all incoming flights to Rajkot (HSR). In case of flight delays, our driver adjusts pickup timing automatically with zero extra waiting charges.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you provide early morning and midnight flight transfers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! We operate 24 hours a day, 365 days a year. Whether your flight departs at 5:00 AM or arrives at midnight, our chauffeur will be ready at your doorstep.',
        },
      },
      {
        '@type': 'Question',
        name: 'Should I take the Rajkot to Hirasar Airport bus or book a private cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'While airport buses run on fixed schedules from designated bus stops, a private Rajvee Cab AC Sedan costs ₹699 flat with 24x7 doorstep pickup anywhere in Rajkot (and direct onward transfers to Morbi or Jamnagar), luggage help, and free waiting if your flight is delayed.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I book a cab for Hirasar Airport?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `You can book immediately by calling ${SITE_CONFIG.phoneDisplay} or messaging on WhatsApp. Share your pickup address and flight timing for instant confirmation.`,
        },
      },
    ],
  };

  const faqs = faqSchema.mainEntity;

  const rajkotPickupAreas = [
    '150 Feet Ring Road',
    'Kalawad Road & Kotecha Chowk',
    'Greenland Chokdi (Closest point)',
    'Mavdi & Mavdi Main Road',
    'Raiya Road & Raiya Circle',
    'Madhapar Chokdi & Jamnagar Road',
    'University Road & Indira Circle',
    'Gondal Road & Kothariya',
    'Bhaktinagar & Dhebar Road',
    'Rajkot Junction Railway Station',
    'Yagnik Road & Trikon Baug',
    'Shapar-Veraval Industrial Area',
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(routeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-amber-50/60 via-slate-50/40 to-white text-slate-900 pt-8 sm:pt-10 pb-12 sm:pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6 font-medium">
            <Link href="/" className="hover:text-amber-700 transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/routes/" className="hover:text-amber-700 transition">Routes</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-amber-700 font-bold">Rajkot to Hirasar Airport</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold mb-4 sm:mb-6">
                <Plane className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="truncate sm:whitespace-normal">Dedicated Airport Shuttle - Flight On-Time Guarantee</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Rajkot to Hirasar Airport <span className="text-amber-700">Cab & Taxi Service</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed font-normal">
                Catch your flight on time without anxiety. Rajvee Cab delivers prompt doorstep pickup from any corner of Rajkot City directly to Hirasar International Airport (HSR) terminal gates in ~30 minutes starting @ ₹699 fixed fare.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 mb-4 sm:mb-6">
                <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[11px] sm:text-xs text-slate-600 font-semibold">Highway Distance</div>
                  <div className="text-base sm:text-lg font-black text-slate-900">~30 KM</div>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[11px] sm:text-xs text-slate-600 font-semibold">Est. Time</div>
                  <div className="text-base sm:text-lg font-black text-slate-900">~30-35 Min</div>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[11px] sm:text-xs text-slate-600 font-semibold">Fixed Sedan Fare</div>
                  <div className="text-base sm:text-lg font-black text-amber-700">₹699 Flat</div>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[11px] sm:text-xs text-slate-600 font-semibold">Flight Delay</div>
                  <div className="text-base sm:text-lg font-black text-emerald-700">Free Waiting</div>
                </div>
              </div>

              {/* AEO Quick Route Answer Box */}
              <div className="p-3.5 bg-amber-50/90 rounded-xl border border-amber-200 text-xs text-slate-800 leading-relaxed mb-6">
                <span className="font-extrabold text-slate-900 block mb-0.5">Quick Airport Taxi Answer:</span>
                Rajkot to Hirasar International Airport (HSR) taxi fare is <strong>₹699 flat fixed</strong> for AC Sedan (Swift Dzire/Aura) and <strong>₹1,199</strong> for 6-seater Ertiga SUV with zero surge pricing. Distance is <strong>30 KM</strong> via NH 27 (~30-35 mins). We provide 24x7 doorstep flight pickups & drops with live flight tracking and free waiting if your flight is delayed.
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={`tel:${SITE_CONFIG.phoneE164}`}
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-black text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition transform hover:-translate-y-0.5 text-center min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call: {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={formatWhatsAppRoute({ from: 'Rajkot', to: 'Hirasar Airport', fare: '₹699' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition transform hover:-translate-y-0.5 text-center min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BookingForm defaultPickup="Rajkot" defaultDrop="Rajkot Hirasar Airport" />
            </div>

          </div>
        </div>
      </section>

      {/* Fare Comparison Table / Cards */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Rajkot ⇄ Hirasar Airport (HSR) Tariff Chart
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Flat fixed rate with zero surge pricing, free flight delay waiting, and luggage assistance.
            </p>
          </div>

          {/* Mobile Card View (For Phones - Clean & No Horizontal Scroll) */}
          <div className="block md:hidden space-y-3.5">
            {[
              {
                car: 'Maruti Swift Dzire / Aura (AC)',
                shortName: 'Dzire',
                capacity: '4 + 1 Passengers',
                dropFare: '₹699 Flat',
                roundFare: '₹1,399 Round Trip',
              },
              {
                car: 'Maruti Ertiga (SUV)',
                shortName: 'Ertiga',
                capacity: '6 + 1 Passengers',
                dropFare: '₹1,199 Flat',
                roundFare: '₹2,299 Round Trip',
              },
              {
                car: 'Toyota Innova Crysta',
                shortName: 'Innova',
                capacity: '7 + 1 Passengers',
                dropFare: '₹1,799 Flat',
                roundFare: '₹3,499 Round Trip',
              },
            ].map((v, i) => (
              <div key={i} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 shadow-sm flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                      <Car className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{v.car}</span>
                    </h3>
                    <span className="text-xs text-slate-600 font-semibold">{v.capacity}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black text-emerald-700 block">{v.dropFare}</span>
                    <span className="text-[11px] font-bold text-slate-600">{v.roundFare}</span>
                  </div>
                </div>
                <a
                  href={formatWhatsAppRouteCar({ from: 'Rajkot', to: 'Hirasar Airport', car: v.car, fare: v.dropFare })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition min-h-[42px]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Book {v.shortName} via WhatsApp</span>
                </a>
              </div>
            ))}
          </div>

          {/* Desktop/Tablet Table View */}
          <div className="hidden md:block overflow-x-auto shadow-sm rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-900 text-white text-xs uppercase font-bold tracking-wider">
                <tr>
                  <th className="p-4">Vehicle Model</th>
                  <th className="p-4">Capacity</th>
                  <th className="p-4">One-Way Airport Drop</th>
                  <th className="p-4">Round-Trip Pickup</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                    <Car className="w-4 h-4 text-amber-500" />
                    <span>Maruti Swift Dzire / Aura (AC)</span>
                  </td>
                  <td className="p-4">4 + 1 Driver</td>
                  <td className="p-4 font-bold text-emerald-700">₹699 Flat</td>
                  <td className="p-4 font-bold text-slate-900">₹1,399 Both Ways</td>
                  <td className="p-4 text-center">
                    <a
                      href={formatWhatsAppRouteCar({ from: 'Rajkot', to: 'Hirasar Airport', car: 'Maruti Swift Dzire', fare: '₹699' })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-700 text-white font-bold text-xs inline-block"
                    >
                      Book Now
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 bg-amber-50/20">
                  <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                    <Car className="w-4 h-4 text-amber-500" />
                    <span>Maruti Ertiga (SUV)</span>
                  </td>
                  <td className="p-4">6 + 1 Driver</td>
                  <td className="p-4 font-bold text-emerald-700">₹1,199 Flat</td>
                  <td className="p-4 font-bold text-slate-900">₹2,299 Both Ways</td>
                  <td className="p-4 text-center">
                    <a
                      href={formatWhatsAppRouteCar({ from: 'Rajkot', to: 'Hirasar Airport', car: 'Maruti Ertiga', fare: '₹1,199' })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-700 text-white font-bold text-xs inline-block"
                    >
                      Book Now
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                    <Car className="w-4 h-4 text-amber-500" />
                    <span>Toyota Innova Crysta</span>
                  </td>
                  <td className="p-4">7 + 1 Driver</td>
                  <td className="p-4 font-bold text-emerald-700">₹1,799 Flat</td>
                  <td className="p-4 font-bold text-slate-900">₹3,499 Both Ways</td>
                  <td className="p-4 text-center">
                    <a
                      href={formatWhatsAppRouteCar({ from: 'Rajkot', to: 'Hirasar Airport', car: 'Toyota Innova Crysta', fare: '₹1,799' })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-700 text-white font-bold text-xs inline-block"
                    >
                      Book Now
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Hyper-Local Pickup Zones + Bus vs Cab Comparison */}
      <section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Doorstep Pickup Anywhere in Rajkot, Morbi &amp; Jamnagar
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Driver arrives 15 minutes before your scheduled departure time — direct terminal transfers also available for Morbi and Jamnagar.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs font-semibold text-slate-700">
              {rajkotPickupAreas.map((area, i) => (
                <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="truncate">{area}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3">
              Private AC Cab vs Rajkot to Hirasar Airport Bus
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="font-extrabold text-emerald-900 mb-1.5">Rajvee Cab Private AC Taxi (₹699 Flat)</p>
                <ul className="space-y-1 text-slate-700 list-disc pl-4 m-0">
                  <li>24x7 pickup directly from your home, office, Morbi, or Jamnagar</li>
                  <li>30–35 min direct NH-27 drop right at Hirasar terminal gate</li>
                  <li>Ample luggage boot + free waiting on incoming flight delays</li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="font-extrabold text-slate-800 mb-1.5">Airport Shuttle / Public Bus</p>
                <ul className="space-y-1 text-slate-600 list-disc pl-4 m-0">
                  <li>Fixed departure schedule; requires separate auto to bus pickup stop</li>
                  <li>Multiple highway halts &amp; awkward with family or multiple suitcases</li>
                  <li>Limited midnight / early-morning options for red-eye flights</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Airport Specific FAQs */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
              <span>Airport Travel Help</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Rajkot to Hirasar Airport FAQs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Important details regarding airport pickups, drops, flight schedules, and luggage.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                    Q
                  </span>
                  <span>{faq.name}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-8.5 m-0 font-normal">
                  {faq.acceptedAnswer.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href={formatWhatsAppGeneral('Hirasar Airport Cab Urgent Booking')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider transition shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Urgent Airport Booking on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <ConnectedRoutesSilo currentSlug="rajkot-to-hirasar-airport-cab" />
      <FleetSection />
    </>
  );
}
