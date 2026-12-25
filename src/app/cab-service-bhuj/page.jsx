import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import CityHubDetails from '@/components/CityHubDetails';
import { formatWhatsAppCity } from '@/utils/whatsapp';
import { Phone, MessageCircle, MapPin, CheckCircle2, Compass, Sun, Ship } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/cab-service-bhuj/`,
  },
  title: 'Cab Service in Bhuj | Rann of Kutch & Mandvi Beach Taxi - Rajvee Cab',
  description: `Book reliable cab service in Bhuj & Kutch with Rajvee Cab. Clean AC taxis for Rann Utsav (White Desert), Mandvi Beach, Kandla/Mundra Port, Bhuj Airport, and outstation drops to Rajkot and Ahmedabad. Call ${SITE_CONFIG.phoneDisplay}.`,
  keywords: [
    'cab service in Bhuj',
    'taxi service Bhuj',
    'Rann of Kutch taxi',
    'Rann Utsav cab booking',
    'Bhuj to Mandvi cab',
    'Bhuj to Rajkot taxi',
    'car rental Bhuj',
  ],
};

export default function BhujCabPage() {
  const bhujSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Rajvee Cab Bhuj Kutch',
    serviceType: 'Cab and Taxi Service in Bhuj',
    url: `${SITE_CONFIG.domain}/cab-service-bhuj/`,
    description: 'Premier cab service in Bhuj and Kutch covering White Desert Dhordo, Mandvi Beach, Gandhidham, Mundra Port, and Rajkot outstation highway trips.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Rajvee Cab',
      telephone: SITE_CONFIG.phoneE164,
      address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bhuj',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
      geo: {
      '@type': 'GeoCoordinates',
      latitude: 23.2420,
      longitude: 69.6669,
    },
    },
    areaServed: {
      '@type': 'City',
      name: 'Bhuj',
    },
  };


  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Gujarat Cities', item: `${SITE_CONFIG.domain}/#coverage` },
      { '@type': 'ListItem', position: 3, name: 'Cab Service in Bhuj', item: `${SITE_CONFIG.domain}/cab-service-bhuj/` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book a cab in Bhuj with Rajvee Cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Booking a cab in Bhuj is instantaneous. Simply call our 24x7 desk at ${SITE_CONFIG.phoneDisplay} or message on WhatsApp. Share your pickup address, travel date, and destination for immediate chauffeur and vehicle details.`
        }
      },
      {
        '@type': 'Question',
        name: 'Are one-way outstation cabs available from Bhuj without return fare?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! With Rajvee Cab One-Way drop service, you pay only for the one-sided journey from Bhuj. There are zero return kilometer charges across all destinations in Gujarat.'
        }
      },
      {
        '@type': 'Question',
        name: 'What types of cars are available for hire in Bhuj?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our commercial fleet in Bhuj includes: Swift Dzire and Hyundai Aura (Sedan 4+1 @ ₹11-12/KM), Maruti Ertiga (SUV 6+1 @ ₹14-15/KM), and Toyota Innova Crysta (Luxury 7+1 @ ₹18-20/KM) with verified chauffeurs.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you provide airport and railway station pickup in Bhuj?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide 24 hours guaranteed doorstep pickup from Kutch Rann Utsav & Bhuj Airport and all major residential and corporate zones with live flight tracking.'
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bhujSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />


      <section className="bg-gradient-to-b from-amber-50/60 via-slate-50/40 to-white text-slate-900 pt-8 sm:pt-10 pb-12 sm:pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold mb-4 sm:mb-6">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="truncate sm:whitespace-normal">Bhuj & Kutch Gateway - 24x7 Cab Service</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Explore Kutch with <span className="text-amber-700">Rajvee Cab Bhuj</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
                Experience the magic of the Great Rann of Kutch with comfortable, chilled AC sedans and spacious SUVs. Prompt pickups for Bhuj Airport, Rann Utsav tent city Dhordo, Mandvi Vijay Vilas Palace, and outstation trips to Rajkot & Ahmedabad.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8 text-xs font-bold text-slate-700">
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">White Rann & Dhordo Taxi</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Mandvi Beach & Palace</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Bhuj to Rajkot Drop</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Gandhidham Rides</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Bhuj Airport Drop</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Experienced Drivers</span></div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={`tel:${SITE_CONFIG.phoneE164}`}
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-black text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition transform hover:-translate-y-0.5 text-center"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call: {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={formatWhatsAppCity('Bhuj')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition transform hover:-translate-y-0.5 text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquiry</span>
                </a>
                <Link
                  href="/blog/kutch-rann-utsav-dhordo-cab-tour-guide/"
                  className="px-5 py-3.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 font-extrabold text-sm flex items-center justify-center gap-2 transition text-center"
                >
                  <Compass className="w-4 h-4 text-amber-700" />
                  <span>Rann Utsav 2026–27 Guide</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BookingForm defaultPickup="Bhuj" defaultDrop="White Rann Dhordo" />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
            <div className="p-5 sm:p-8 rounded-2xl border border-amber-300 bg-amber-50/40 hover:border-amber-500 transition">
              <Sun className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Rann Utsav, Dhordo &amp; Road to Heaven</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                2-Day &amp; 3-Day private cab packages for Dhordo White Rann (Sunset &amp; Full Moon), Road to Heaven Dholavira, Kala Dungar &amp; Smritivan Bhuj.
              </p>
              <Link href="/blog/kutch-rann-utsav-dhordo-cab-tour-guide/" className="text-xs font-extrabold text-amber-700 hover:underline">
                View Complete Rann Utsav Itinerary →
              </Link>
            </div>

            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Compass className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Mandvi Beach & Heritage</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Scenic coastal drive to Mandvi Wind Farm Beach, Vijay Vilas Palace, and 400-year-old shipbuilding yard with friendly local guides.
              </p>
            </div>

            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Ship className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Gandhidham & Mundra Port</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Swift corporate transfers for shipping executives and logistics personnel traveling between Bhuj, Gandhidham, Kandla, and Adani Mundra Port.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CityHubDetails
        cityName="Bhuj"
        faqs={faqSchema.mainEntity}
        quickAnswer="Rajvee Cab provides 24x7 taxi service across Bhuj, White Rann of Kutch (Dhordo), Mandvi Beach, Gandhidham, and Mundra Port. Reliable AC Sedan, Ertiga SUV, and Innova Crysta cabs are available for Bhuj Airport (BHJ) transfers, Rann Utsav packages, and one-way trips to Rajkot or Ahmedabad."
      />

      <FleetSection />
    </>
  );
}
