import { SITE_CONFIG } from '@/config/site';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import CityHubDetails from '@/components/CityHubDetails';
import HyperLocalSection from '@/components/HyperLocalSection';
import { formatWhatsAppCity } from '@/utils/whatsapp';
import { Phone, MessageCircle, MapPin, CheckCircle2, Plane, Building2, Landmark } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/cab-service-vadodara/`,
  },
  title: 'Cab Service & Car Rental in Vadodara | Rent Taxi, Airport Cab & Statue of Unity Tour - Rajvee Cab',
  description: `Book top-rated cab service & car rental in Vadodara with Rajvee Cab. Rent Dzire, Ertiga & Innova Crysta with driver. 24x7 local, airport taxi & Statue of Unity tours. Call ${SITE_CONFIG.phoneDisplay}.`,
  keywords: [
    'cab service in Vadodara',
    'taxi service in Vadodara',
    'car rental Vadodara',
    'car on rent in Vadodara',
    'Vadodara to Statue of Unity cab',
    'Vadodara to Nilkanth Dham Poicha cab',
    'wedding car rental Vadodara',
    'Vadodara to Udaipur cab',
    'car hire with driver Vadodara',
    'Vadodara airport taxi',
    'Ertiga on rent Vadodara',
    'Innova Crysta rental Vadodara',
    'Baroda taxi booking',
  ],
};

export default function VadodaraCabPage() {
  const vadodaraSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Rajvee Cab Vadodara',
    serviceType: 'Cab Service, Taxi Booking, and Car Rental with Driver in Vadodara',
    url: `${SITE_CONFIG.domain}/cab-service-vadodara/`,
    description: 'Premier 24x7 cab service and car rental with driver in Vadodara covering Alkapuri, Vadodara Airport, Railway Station, Statue of Unity, and expressway rides to Ahmedabad and Surat.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Rajvee Cab',
      telephone: SITE_CONFIG.phoneE164,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Vadodara',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 22.3072,
        longitude: 73.1812,
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Vadodara' },
      { '@type': 'AdministrativeArea', name: 'Alkapuri & RC Dutt Road, Vadodara' },
      { '@type': 'AdministrativeArea', name: 'Vadodara Airport (Harni)' },
      { '@type': 'AdministrativeArea', name: 'Vadodara Railway Station' },
      { '@type': 'AdministrativeArea', name: 'Gotri & Vasna-Bhayli Road, Vadodara' },
      { '@type': 'AdministrativeArea', name: 'Makarpura GIDC, Vadodara' },
      { '@type': 'AdministrativeArea', name: 'Waghodia Road & Ajwa Road, Vadodara' },
    ],
  };


  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Gujarat Cities', item: `${SITE_CONFIG.domain}/#coverage` },
      { '@type': 'ListItem', position: 3, name: 'Cab Service in Vadodara', item: `${SITE_CONFIG.domain}/cab-service-vadodara/` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book a cab in Vadodara with Rajvee Cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Booking a cab in Vadodara is instantaneous. Simply call our 24x7 desk at ${SITE_CONFIG.phoneDisplay} or message on WhatsApp. Share your pickup address, travel date, and destination for immediate chauffeur and vehicle details.`
        }
      },
      {
        '@type': 'Question',
        name: 'Are one-way outstation cabs available from Vadodara without return fare?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! With Rajvee Cab One-Way drop service, you pay only for the one-sided journey from Vadodara. There are zero return kilometer charges across all destinations in Gujarat.'
        }
      },
      {
        '@type': 'Question',
        name: 'What types of cars are available for hire in Vadodara?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our commercial fleet in Vadodara includes: Swift Dzire and Hyundai Aura (Sedan 4+1 @ ₹11-12/KM), Maruti Ertiga (SUV 6+1 @ ₹14-15/KM), and Toyota Innova Crysta (Luxury 7+1 @ ₹18-20/KM) with verified chauffeurs.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you provide airport and railway station pickup in Vadodara?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide 24 hours guaranteed doorstep pickup from Alkapuri & Vadodara Junction and all major residential and corporate zones with live flight tracking.'
        }
      },
      {
        '@type': 'Question',
        name: 'Can we book a Vadodara cab to Statue of Unity, Nilkanth Dham Poicha & Udaipur (or weddings)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! From Vadodara, our drivers regularly cover Statue of Unity (closed Mondays; open Tue–Sun) combined with Nilkanth Dham Poicha (~65 km), wedding & luxury Innova Crysta chauffeur rentals, and outstation highway trips to Udaipur.'
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vadodaraSchema) }}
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
                <span className="truncate sm:whitespace-normal">Vadodara Central Hub - 24x7 Cab & Car Rental</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Best Cab Service & <span className="text-amber-700">Car Rental in Vadodara</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
                Book sanitized AC cabs for Vadodara Airport transfers, Alkapuri, Gotri, Manjalpur, and direct day packages for the Statue of Unity (Kevadia). Smooth highway connectivity to Ahmedabad via NE-1 Expressway.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8 text-xs font-bold text-slate-700">
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Statue of Unity Trip</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Vadodara Airport Taxi</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Ahmedabad NE-1 Express</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Surat & Mumbai Cabs</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Alkapuri Doorstep Pickup</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Zero Return Fare</span></div>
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
                  href={formatWhatsAppCity('Vadodara')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition transform hover:-translate-y-0.5 text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BookingForm defaultPickup="Vadodara" defaultDrop="Statue of Unity" />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Landmark className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Statue of Unity Package</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Special round-trip packages from Vadodara to Kevadia (Statue of Unity, Valley of Flowers, Laser Show) with waiting options and courteous drivers.
              </p>
            </div>

            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Plane className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Vadodara Airport & Station</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Always on time for flights at Harni Airport (BDQ) and train connections at Vadodara Junction. AC sedans and Ertiga SUVs ready 24x7.
              </p>
            </div>

            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Industrial Corridor (Halol & Savli)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Dedicated corporate cabs for visits to Halol GIDC, Savli Industrial Area, Nandesari, and Makarpura at predictable contract rates.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HyperLocalSection cityKey="vadodara" />

      <CityHubDetails
        cityName="Vadodara"
        faqs={faqSchema.mainEntity}
        quickAnswer="Rajvee Cab delivers 24x7 cab service in Vadodara covering Alkapuri, Gotri, Waghodia, Makarpura GIDC, Vadodara Airport (BDQ), and Railway Station. Book one-way cabs to Ahmedabad (from ₹1,499), Statue of Unity (Kevadia), Surat, and Rajkot starting at ₹11–₹12/KM with zero return fare."
      />

      <FleetSection />
    </>
  );
}
