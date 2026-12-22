import { SITE_CONFIG } from '@/config/site';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import CityHubDetails from '@/components/CityHubDetails';
import HyperLocalSection from '@/components/HyperLocalSection';
import { formatWhatsAppCity } from '@/utils/whatsapp';
import { Phone, MessageCircle, MapPin, CheckCircle2, Plane, Building2, Train } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/cab-service-surat/`,
  },
  title: 'Cab Service & Car Rental in Surat | Rent Taxi, Airport Cab & Car Hire - Rajvee Cab',
  description: `Book top-rated cab service & car rental in Surat with Rajvee Cab. Rent Dzire, Ertiga & Innova Crysta with driver. 24x7 local, Surat Airport & Mumbai drops. Call ${SITE_CONFIG.phoneDisplay}.`,
  keywords: [
    'cab service in Surat',
    'taxi service Surat',
    'car rental Surat',
    'rent car Surat',
    'rent cab Surat',
    'rent taxi Surat',
    'Surat airport cab',
    'Surat to Mumbai cab',
    'car hire with driver Surat',
    'one way cab Surat',
    'Ertiga on rent Surat',
    'Innova Crysta rental Surat',
  ],
};

export default function SuratCabPage() {
  const suratSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Rajvee Cab Surat',
    serviceType: 'Cab Service, Taxi Booking, and Car Rental with Driver in Surat',
    url: `${SITE_CONFIG.domain}/cab-service-surat/`,
    description: 'Premier 24x7 cab service and car rental with driver in Surat covering Surat Airport, Surat Railway Station, Varachha, Ring Road, Dumas, and outstation trips to Mumbai and Ahmedabad.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Rajvee Cab',
      telephone: SITE_CONFIG.phoneE164,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Surat',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 21.1702,
        longitude: 72.8311,
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Surat' },
      { '@type': 'AdministrativeArea', name: 'Varachha & Katargam, Surat' },
      { '@type': 'AdministrativeArea', name: 'Ring Road Textile Market, Surat' },
      { '@type': 'AdministrativeArea', name: 'Vesu & VIP Road, Surat' },
      { '@type': 'AdministrativeArea', name: 'Surat International Airport' },
      { '@type': 'AdministrativeArea', name: 'Hazira Industrial Belt, Surat' },
      { '@type': 'AdministrativeArea', name: 'Adajan & Pal, Surat' },
    ],
  };


  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Gujarat Cities', item: `${SITE_CONFIG.domain}/#coverage` },
      { '@type': 'ListItem', position: 3, name: 'Cab Service in Surat', item: `${SITE_CONFIG.domain}/cab-service-surat/` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book a cab in Surat with Rajvee Cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Booking a cab in Surat is instantaneous. Simply call our 24x7 desk at ${SITE_CONFIG.phoneDisplay} or message on WhatsApp. Share your pickup address, travel date, and destination for immediate chauffeur and vehicle details.`
        }
      },
      {
        '@type': 'Question',
        name: 'Are one-way outstation cabs available from Surat without return fare?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! With Rajvee Cab One-Way drop service, you pay only for the one-sided journey from Surat. There are zero return kilometer charges across all destinations in Gujarat.'
        }
      },
      {
        '@type': 'Question',
        name: 'What types of cars are available for hire in Surat?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our commercial fleet in Surat includes: Swift Dzire and Hyundai Aura (Sedan 4+1 @ ₹11-12/KM), Maruti Ertiga (SUV 6+1 @ ₹14-15/KM), and Toyota Innova Crysta (Luxury 7+1 @ ₹18-20/KM) with verified chauffeurs.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you provide airport and railway station pickup in Surat?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide 24 hours guaranteed doorstep pickup from Surat Diamond Bourse & Railway Station and all major residential and corporate zones with live flight tracking.'
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(suratSchema) }}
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
                <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="truncate sm:whitespace-normal">Surat Operational Hub - 24x7 Cab & Car Rental</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Best Cab Service & <span className="text-amber-600">Car Rental in Surat</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
                Enjoy hassle-free cab booking in Surat. Affordable one-way and round-trip taxi service for Surat Airport transfers, Mumbai Airport drops, Ahmedabad, Vadodara, and South Gujarat industrial corridors.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8 text-xs font-bold text-slate-700">
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /><span className="truncate">Surat Airport Taxi</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /><span className="truncate">Surat to Mumbai Drop</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /><span className="truncate">Ahmedabad One-Way</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /><span className="truncate">Diamond Bourse Trips</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /><span className="truncate">Navsari & Vapi Cabs</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /><span className="truncate">Clean AC Fleet</span></div>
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
                  href={formatWhatsAppCity('Surat')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition transform hover:-translate-y-0.5 text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BookingForm defaultPickup="Surat" defaultDrop="Mumbai" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Plane className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Surat & Mumbai Airport Taxi</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Punctual airport pick-and-drop service for Surat International Airport and direct highway trips to Mumbai Chhatrapati Shivaji Maharaj International Airport (BOM).
              </p>
            </div>

            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Surat Diamond Bourse</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Executive cabs tailored for diamond merchants, textile businessmen, and corporate travelers across Surat, Hazira, and Sachin GIDC.
              </p>
            </div>

            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Train className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Railway Station & Local Drops</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Instant doorstep pickups at Surat Railway Station, Adajan, Vesu, Pal, and Varachha with transparent per-KM billing and zero surge rates.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HyperLocalSection cityKey="surat" />

      <CityHubDetails
        cityName="Surat"
        faqs={faqSchema.mainEntity}
        quickAnswer="Rajvee Cab offers 24x7 cab booking and car rental in Surat across Vesu, Adajan, Varachha, Piplod, Surat Airport (STV), and Hazira GIDC. Book one-way AC Sedan cabs to Mumbai (from ₹4,499), Ahmedabad (from ₹3,499), Vadodara, and Rajkot (from ₹4,699) with zero return charges."
      />

      <FleetSection />
    </>
  );
}
