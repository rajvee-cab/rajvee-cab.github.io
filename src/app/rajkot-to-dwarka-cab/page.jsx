import { SITE_CONFIG } from '@/config/site';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import ConnectedRoutesSilo from '@/components/ConnectedRoutesSilo';
import { formatWhatsAppRoute, formatWhatsAppRouteCar, formatWhatsAppGeneral } from '@/utils/whatsapp';
import { Phone, MessageCircle, ArrowRightLeft, Clock, MapPin, CheckCircle2, ShieldCheck, Car, ChevronRight, HelpCircle, Navigation, Sparkles, Compass, Sun } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/rajkot-to-dwarka-cab/`,
  },
  title: 'Rajkot to Dwarka Cab @ ₹2,899 | One-Way Taxi Fare & Dwarkadhish Darshan - Rajvee Cab',
  description: `Book Rajkot to Dwarka Cab & one-way taxi starting @ ₹2,899. Transparent taxi fare, AC Dzire, Ertiga & Innova. Jamnagar stop, Bet Dwarka, Nageshwar Jyotirlinga, 24x7 doorstep pickup & zero return fare. Call ${SITE_CONFIG.phoneDisplay}.`,
  keywords: [
    'Rajkot to Dwarka cab',
    'Rajkot to Dwarka taxi fare',
    'one way cab Rajkot to Dwarka',
    'taxi from Rajkot to Dwarka',
    'Rajkot to Dwarka taxi',
    'Dwarka to Rajkot cab',
    'Dwarka to Rajkot taxi',
    'Rajkot to Dwarka car rental',
    'Dwarkadhish temple taxi from Rajkot',
    'Bet Dwarka cab from Rajkot',
    'Nageshwar Jyotirlinga taxi',
    'Rajkot to Dwarka Ertiga taxi',
    'Rajkot to Dwarka Innova cab',
  ],
};

export default function RajkotToDwarkaPage() {
  const routeSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Rajkot to Dwarka Cab & Taxi Service - Rajvee Cab',
    url: `${SITE_CONFIG.domain}/rajkot-to-dwarka-cab/`,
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
      { '@type': 'City', name: 'Dwarka' },
      { '@type': 'City', name: 'Jamnagar' },
      { '@type': 'AdministrativeArea', name: 'Gujarat' },
    ],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: '2899',
      availability: 'https://schema.org/InStock',
      description: 'One way sedan taxi from Rajkot to Dwarkadhish Jagat Mandir',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Routes', item: `${SITE_CONFIG.domain}/routes/` },
      { '@type': 'ListItem', position: 3, name: 'Rajkot to Dwarka Cab', item: `${SITE_CONFIG.domain}/rajkot-to-dwarka-cab/` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the taxi fare from Rajkot to Dwarka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'One-way AC Sedan taxi (Swift Dzire / Hyundai Aura) from Rajkot to Dwarka starts at ₹2,899 to ₹3,200. For family groups, 6-seater Maruti Ertiga starts at ₹4,200 and Toyota Innova Crysta starts at ₹5,500. Fares are transparent with zero return charges.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the travel distance and duration between Rajkot and Dwarka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The highway distance from Rajkot to Dwarka is approximately 225 KM via NH 927D and NH 151A passing through Dhrol, Jamnagar, and Khambhalia, taking around 4 to 4.5 hours of smooth driving.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can we visit Bet Dwarka, Nageshwar Jyotirlinga, and Shivrajpur Beach?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! We provide complete Dwarka pilgrimage packages covering Dwarkadhish Jagat Mandir, Okha jetty for Bet Dwarka, Nageshwar Jyotirlinga, Rukmini Devi Temple, and Shivrajpur Blue Flag Beach.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can we stop in Jamnagar for Bala Hanuman Temple darshan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Our chauffeurs gladly provide an optional stop in Jamnagar at the world-renowned Shri Bala Hanuman Temple (famous for non-stop Ram Dhun since 1964) or for highway tea and breakfast at no extra hassle.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the Ertiga and Innova cab rate from Rajkot to Dwarka for families?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'For family pilgrimage trips, a 6-passenger AC Maruti Ertiga is ₹4,200 to ₹4,500, and a 7-passenger Toyota Innova Crysta is ₹5,500. Both provide plenty of luggage capacity and superior comfort for senior citizens.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you provide direct hotel drops in Dwarka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide 100% doorstep drops directly at your hotel, dharamshala, or near the Dwarkadhish Temple main gate without walking with heavy luggage.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I have to pay return charges for a one-way cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, you pay only for the one-sided journey from Rajkot to Dwarka. There are zero hidden fees or return kms.',
        },
      },
      {
        '@type': 'Question',
        name: 'What are Dwarkadhish & Beyt Dwarka temple darshan timings, and how far is Somnath via Madhavpur Beach?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Dwarkadhish Temple typically opens 6:30 AM–1:00 PM and 5:00 PM–9:30 PM (Beyt Dwarka ~9:00 AM–1:00 PM & 5:00 PM–7:00 PM; verify festival schedules locally). From Dwarka to Somnath by road is ~235 KM (~4.5 hours) via Porbandar and scenic Madhavpur Beach — all easily covered in one Rajvee Cab family package.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I book a cab from Rajkot to Dwarka?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Instant booking is available by calling ${SITE_CONFIG.phoneDisplay} or messaging on WhatsApp for immediate vehicle confirmation.`,
        },
      },
    ],
  };

  const faqs = faqSchema.mainEntity;

  const highwayStops = [
    {
      km: '0 KM',
      name: 'Rajkot City',
      detail: 'Free doorstep pickup across Rajkot (150ft Ring Rd, Kalawad Rd, Greenland Chokdi, Mavdi, Raiya Rd).',
    },
    {
      km: '50 KM',
      name: 'Dhrol Chokdi',
      detail: 'Bhudhar Mori historic battlefield region and highway refreshment stops.',
    },
    {
      km: '90 KM',
      name: 'Jamnagar Bypass',
      detail: 'World-famous city of Brass, Lakhota Lake, and Bala Hanuman Temple (continuous Ram Dhun).',
    },
    {
      km: '150 KM',
      name: 'Khambhalia',
      detail: 'Famous for pure Desi Ghee and regional Saurashtra food points.',
    },
    {
      km: '225 KM',
      name: 'Dwarkadhish Temple',
      detail: 'Sacred Mokshapuri Dham, Gomti Ghat, and coastal gateway to Bet Dwarka & Nageshwar.',
    },
  ];

  const rajkotPickupAreas = [
    '150 Feet Ring Road',
    'Kalawad Road',
    'Greenland Chokdi',
    'Mavdi & Mavdi Main Road',
    'Raiya Road & Raiya Chokdi',
    'Madhapar Chokdi',
    'University Road',
    'Gondal Road & Kothariya',
    'Bhaktinagar & Kotecha Chokdi',
    'Rajkot Railway Junction',
    'Hirasar Airport',
  ];

  const dwarkaDropAreas = [
    'Dwarkadhish Jagat Mandir Main Gate',
    'Gomti Ghat & Sudama Setu',
    'Dwarka Dharamshalas & Circuit House',
    'Okha Ferry Jetty (for Bet Dwarka)',
    'Nageshwar Jyotirlinga Temple',
    'Rukmini Devi Temple',
    'Shivrajpur Blue Flag Beach',
    'Dwarka Railway Station',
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
      <section className="bg-gradient-to-b from-amber-50/60 via-slate-50/40 to-white text-slate-900 pt-8 pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6 font-medium">
            <Link href="/" className="hover:text-amber-700 transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href="/routes/" className="hover:text-amber-700 transition">Routes</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-amber-700 font-bold">Rajkot to Dwarka Cab</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold mb-4 sm:mb-6 max-w-full truncate">
                <Sun className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="truncate">Sacred Dwarkadhish Mokshapuri Dham - 24x7 Guaranteed Dispatch</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Rajkot to Dwarka <br />
                <span className="text-amber-700">Cab & One-Way Taxi</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed font-normal">
                Travel comfortably to Lord Krishna’s holy kingdom of Dwarka. Doorstep pickup across Rajkot, chilled AC cars, professional drivers, optional Jamnagar stop, Bet Dwarka tour, and zero return fare.
              </p>

              {/* Route Quick Stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-4 bg-white rounded-xl border border-slate-200 shadow-sm mb-4 sm:mb-6 text-center">
                <div>
                  <span className="block text-[10px] sm:text-xs text-slate-600 font-semibold">Highway Distance</span>
                  <span className="text-sm sm:text-base lg:text-lg font-black text-slate-900">~225 KM (NH 927D)</span>
                </div>
                <div>
                  <span className="block text-[10px] sm:text-xs text-slate-600 font-semibold">Travel Duration</span>
                  <span className="text-sm sm:text-base lg:text-lg font-black text-slate-900">4 - 4.5 Hrs</span>
                </div>
                <div>
                  <span className="block text-[10px] sm:text-xs text-slate-600 font-semibold">Starting One-Way</span>
                  <span className="text-sm sm:text-base lg:text-lg font-black text-emerald-700">From ₹2,899</span>
                </div>
              </div>

              {/* AEO Quick Route Answer Box */}
              <div className="p-3.5 bg-amber-50/90 rounded-xl border border-amber-200 text-xs text-slate-800 leading-relaxed mb-6">
                <span className="font-extrabold text-slate-900 block mb-0.5">Quick Route Answer:</span>
                Rajkot to Dwarka taxi fare starts at <strong>₹2,899</strong> (one-way AC Sedan Dzire/Aura) and <strong>₹4,200</strong> (6-seater Ertiga SUV). Highway distance is <strong>225 KM</strong> via NH 927D (Dhrol–Jamnagar–Khambhalia), taking <strong>4 to 4.5 hours</strong>. 100% doorstep pickup anywhere in Rajkot and direct hotel/temple drop in Dwarka with zero return charges.
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={`tel:${SITE_CONFIG.phoneE164}`}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-black text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Call: {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={formatWhatsAppRoute({ from: 'Rajkot', to: 'Dwarka', fare: '₹2,899' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Book via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 w-full">
              <BookingForm defaultPickup="Rajkot" defaultDrop="Dwarka" />
            </div>
          </div>
        </div>
      </section>

      {/* Fare Comparison Table / Cards */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Rajkot ⇄ Dwarka Tariff & Fare Chart
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Transparent upfront pricing for pilgrim families with zero return fare charges.
            </p>
          </div>

          {/* Mobile Card View (For Phones - Clean & No Horizontal Scroll) */}
          <div className="block md:hidden space-y-3.5">
            {[
              {
                car: 'Maruti Swift Dzire / Aura',
                shortName: 'Dzire',
                capacity: '4 + 1 Passengers',
                fare: '₹2,899 - ₹3,200',
                rate: '₹11 / KM',
              },
              {
                car: 'Maruti Ertiga (SUV)',
                shortName: 'Ertiga',
                capacity: '6 + 1 Passengers',
                fare: '₹4,200 - ₹4,500',
                rate: '₹14 / KM',
              },
              {
                car: 'Toyota Innova Crysta',
                shortName: 'Innova',
                capacity: '7 + 1 Passengers',
                fare: '₹5,500 - ₹5,900',
                rate: '₹18 / KM',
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
                    <span className="text-base font-black text-emerald-700 block">{v.fare}</span>
                    <span className="text-[11px] font-bold text-slate-600">{v.rate}</span>
                  </div>
                </div>
                <a
                  href={formatWhatsAppRouteCar({ from: 'Rajkot', to: 'Dwarka', car: v.car, fare: v.fare })}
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
                  <th className="p-4">Seating Capacity</th>
                  <th className="p-4">One-Way Fare</th>
                  <th className="p-4">Round-Trip Rate</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                    <Car className="w-4 h-4 text-amber-500" />
                    <span>Maruti Swift Dzire / Aura</span>
                  </td>
                  <td className="p-4">4 + 1 Driver</td>
                  <td className="p-4 font-bold text-emerald-700">₹2,899 - ₹3,200</td>
                  <td className="p-4 font-bold text-slate-900">₹11 / KM</td>
                  <td className="p-4 text-center">
                    <a
                      href={formatWhatsAppRouteCar({ from: 'Rajkot', to: 'Dwarka', car: 'Maruti Swift Dzire', fare: '₹2,899 - ₹3,200' })}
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
                  <td className="p-4 font-bold text-emerald-700">₹4,200 - ₹4,500</td>
                  <td className="p-4 font-bold text-slate-900">₹14 / KM</td>
                  <td className="p-4 text-center">
                    <a
                      href={formatWhatsAppRouteCar({ from: 'Rajkot', to: 'Dwarka', car: 'Maruti Ertiga', fare: '₹4,200 - ₹4,500' })}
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
                  <td className="p-4 font-bold text-emerald-700">₹5,500 - ₹5,900</td>
                  <td className="p-4 font-bold text-slate-900">₹18 / KM</td>
                  <td className="p-4 text-center">
                    <a
                      href={formatWhatsAppRouteCar({ from: 'Rajkot', to: 'Dwarka', car: 'Toyota Innova Crysta', fare: '₹5,500 - ₹5,900' })}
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

      {/* Highway Route, Stops & Pilgrim Milestones */}
      <section className="py-12 sm:py-16 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Navigation className="w-3.5 h-3.5" />
              <span>Coastal Pilgrimage Highway</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Rajkot to Dwarka Route & Holy Shrines
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl mx-auto">
              Comfortable Saurashtra highway via Jamnagar, Khambhalia, and the Arabian sea coastline.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                <Compass className="w-5 h-5 text-amber-400" />
                <span>Highway Route Timeline</span>
              </h3>
              <div className="relative pl-6 border-l-2 border-amber-500/30 space-y-6">
                {highwayStops.map((stop, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-slate-900" />
                    <div className="bg-slate-800/70 p-4 rounded-xl border border-slate-700/60">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-white text-sm sm:text-base">{stop.name}</span>
                        <span className="px-2 py-0.5 rounded bg-amber-400/10 text-amber-400 text-xs font-mono font-bold">{stop.km}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed m-0">{stop.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>Dwarka Pilgrimage Tour Add-ons</span>
              </h3>
              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-400 uppercase font-bold tracking-wider">Bet Dwarka & Okha Jetty</h4>
                    <p className="text-xs text-slate-300 m-0">Seamless cab transfer to Okha jetty for the holy island of Bet Dwarka.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400 shrink-0">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs text-slate-400 uppercase font-bold tracking-wider">Nageshwar Jyotirlinga</h4>
                    <p className="text-xs text-slate-300 m-0">Visit the ancient sacred Jyotirlinga shrine located ~17 KM from Dwarka.</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-700">
                  <a
                    href={`tel:${SITE_CONFIG.phoneE164}`}
                    className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Helpline: {SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hyper-Local Coverage (Rajkot Pickups & Dwarka Drops) */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Pickup Anywhere in Rajkot ➔ Direct Drop in Dwarka
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Free doorstep pickup across Rajkot and direct drop at Dwarka hotels, dharamshalas, and temple gates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-700" />
                <span>Rajkot Pickup Zones (24x7)</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                {rajkotPickupAreas.map((area, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200/70">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span className="truncate">{area}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-200 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span>Dwarka & Coastal Drop Points</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                {dwarkaDropAreas.map((area, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200/70">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span className="truncate">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Cab vs Bus Comparison */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Rajvee Cab vs GSRTC Bus for Dwarkadhish Yatra
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-white uppercase text-[11px] font-bold tracking-wider">
                <tr>
                  <th className="p-3.5 sm:p-4">Feature</th>
                  <th className="p-3.5 sm:p-4 text-amber-400">Rajvee Cab (Private AC)</th>
                  <th className="p-3.5 sm:p-4 text-slate-400">GSRTC Bus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-3.5 sm:p-4 font-bold text-slate-900">Doorstep Pickup</td>
                  <td className="p-3.5 sm:p-4 font-bold text-emerald-700">Yes, from your home in Rajkot</td>
                  <td className="p-3.5 sm:p-4">Travel to Shastri Maidan bus station</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-3.5 sm:p-4 font-bold text-slate-900">Travel Time</td>
                  <td className="p-3.5 sm:p-4 font-bold text-emerald-700">4 Hours direct</td>
                  <td className="p-3.5 sm:p-4">6+ Hours with local stops</td>
                </tr>
                <tr>
                  <td className="p-3.5 sm:p-4 font-bold text-slate-900">Bet Dwarka & Nageshwar</td>
                  <td className="p-3.5 sm:p-4 font-bold text-emerald-700">Complete sight-seeing flexibility</td>
                  <td className="p-3.5 sm:p-4">Must hire local autos separately</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-3.5 sm:p-4 font-bold text-slate-900">Senior Citizens & Luggage</td>
                  <td className="p-3.5 sm:p-4 font-bold text-emerald-700">100% comfortable, dedicated boot</td>
                  <td className="p-3.5 sm:p-4">Crowded, difficult with elderly</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions (Rajkot to Dwarka Cab)
            </h2>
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
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${SITE_CONFIG.phoneE164}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Call Helpline: {SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={formatWhatsAppGeneral('Rajkot to Dwarka Pilgrim Cab Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ConnectedRoutesSilo currentSlug="rajkot-to-dwarka-cab" />
      <FleetSection />
    </>
  );
}
