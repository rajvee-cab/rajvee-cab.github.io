import { SITE_CONFIG } from '@/config/site';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import CityHubDetails from '@/components/CityHubDetails';
import HyperLocalSection from '@/components/HyperLocalSection';
import { formatWhatsAppCity } from '@/utils/whatsapp';
import { Phone, MessageCircle, MapPin, CheckCircle2, Plane, Building2, Train } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/cab-service-rajkot/`,
  },
  title: 'Cab Service & Car Rental in Rajkot | Rent Taxi, Airport Cab & Car Hire - Rajvee Cab',
  description: `Book top-rated cab service & car rental in Rajkot with Rajvee Cab. Rent Dzire, Ertiga & Innova Crysta with verified driver. 24x7 local, Hirasar Airport & outstation drops. Call ${SITE_CONFIG.phoneDisplay}.`,
  keywords: [
    'cab service in Rajkot',
    'taxi service Rajkot',
    'car rental in Rajkot',
    'rent car Rajkot',
    'rent cab in Rajkot',
    'rent taxi Rajkot',
    'Ertiga on rent in Rajkot',
    'Innova Crysta rental Rajkot',
    'Swift Dzire rent Rajkot',
    'Hirasar airport taxi contact number',
    'car hire with driver Rajkot',
    'cheap cab in Rajkot',
    'Greenland chokdi cab Rajkot',
    'Kalawad road taxi Rajkot',
  ],
};

export default function RajkotCabPage() {
  const rajkotSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Rajvee Cab Rajkot',
    serviceType: 'Cab Service, Taxi Booking, and Car Rental with Driver in Rajkot',
    url: `${SITE_CONFIG.domain}/cab-service-rajkot/`,
    description: 'Premier cab service, taxi booking, and car rental with driver in Rajkot covering Hirasar Airport, Kalawad Road, Greenland Chokdi, and outstation trips.',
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
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 22.3039,
        longitude: 70.8022,
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Rajkot' },
      { '@type': 'AdministrativeArea', name: 'Kalawad Road, Rajkot' },
      { '@type': 'AdministrativeArea', name: '150 Feet Ring Road, Rajkot' },
      { '@type': 'AdministrativeArea', name: 'Greenland Chokdi, Rajkot' },
      { '@type': 'AdministrativeArea', name: 'Yagnik Road, Rajkot' },
      { '@type': 'AdministrativeArea', name: 'Metoda GIDC, Rajkot' },
      { '@type': 'AdministrativeArea', name: 'Shapar-Veraval GIDC, Rajkot' },
      { '@type': 'AdministrativeArea', name: 'Hirasar International Airport' },
      { '@type': 'AdministrativeArea', name: 'Rajkot Junction Railway Station' },
      { '@type': 'AdministrativeArea', name: 'Railnagar, Rajkot' },
      { '@type': 'AdministrativeArea', name: 'Kuvadva Road, Rajkot' },
    ],
  };


  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Gujarat Cities', item: `${SITE_CONFIG.domain}/#coverage` },
      { '@type': 'ListItem', position: 3, name: 'Cab Service in Rajkot', item: `${SITE_CONFIG.domain}/cab-service-rajkot/` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book a cab in Rajkot with Rajvee Cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Booking a cab in Rajkot is instantaneous. Simply call our 24x7 desk at ${SITE_CONFIG.phoneDisplay} or message on WhatsApp. Share your pickup address, travel date, and destination for immediate chauffeur and vehicle details.`
        }
      },
      {
        '@type': 'Question',
        name: 'Are one-way outstation cabs available from Rajkot without return fare?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! With Rajvee Cab One-Way drop service, you pay only for the one-sided journey from Rajkot. There are zero return kilometer charges across all destinations in Gujarat.'
        }
      },
      {
        '@type': 'Question',
        name: 'What types of cars are available for hire in Rajkot?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our commercial fleet in Rajkot includes: Swift Dzire and Hyundai Aura (Sedan 4+1 @ ₹11-12/KM), Maruti Ertiga (SUV 6+1 @ ₹14-15/KM), and Toyota Innova Crysta (Luxury 7+1 @ ₹18-20/KM) with verified chauffeurs.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you provide airport and railway station pickup in Rajkot?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide 24 hours guaranteed doorstep pickup from Greenland Chokdi & Hirasar Airport and all major residential and corporate zones with live flight tracking.'
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rajkotSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />


      {/* Light Hero */}
      <section className="bg-gradient-to-b from-amber-50/60 via-slate-50/40 to-white text-slate-900 pt-8 sm:pt-12 pb-12 sm:pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold mb-4 sm:mb-6 max-w-full truncate">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="truncate">Rajkot Main Headquarters - 24x7 Cab & Car Rental</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Best Cab Service & <span className="text-amber-700">Car Rental in Rajkot</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
                Whether you need a quick ride across Rajkot city, a transfer to Hirasar International Airport, or an outstation taxi to Ahmedabad, Somnath, or Dwarka — Rajvee Travels guarantees clean cars and on-time pickup.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8 text-[11px] sm:text-xs font-bold text-slate-700">
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" /> <span className="truncate">Greenland Chokdi</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" /> <span className="truncate">Hirasar Airport</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" /> <span className="truncate">Kalawad Road</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" /> <span className="truncate">150ft Ring Road</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" /> <span className="truncate">Somnath-Dwarka</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" /> <span className="truncate">Ahmedabad Drops</span></div>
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
                  href={formatWhatsAppCity('Rajkot')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 w-full">
              <BookingForm defaultPickup="Rajkot" defaultDrop="Ahmedabad" />
            </div>
          </div>
        </div>
      </section>

      {/* Rajkot Key Features */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            <div className="p-5 sm:p-6 lg:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Plane className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Hirasar Airport Taxi</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                24x7 fixed-fare transfers to and from Rajkot Hirasar International Airport. Never miss a flight with our punctuality guarantee.
              </p>
            </div>

            <div className="p-5 sm:p-6 lg:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Train className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Railway Station Pickup</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Direct transfers from Rajkot Junction and Bhaktinagar Station with generous luggage assistance and clean AC sedans.
              </p>
            </div>

            <div className="p-5 sm:p-6 lg:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Greenland Chokdi Hub</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Centrally stationed cabs on National Highway for rapid departures to Morbi, Jamnagar, Junagadh, and Ahmedabad.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HyperLocalSection cityKey="rajkot" />

      <CityHubDetails
        cityName="Rajkot"
        faqs={faqSchema.mainEntity}
        quickAnswer="Rajvee Cab is headquartered at Greenland Chokdi, Rajkot, offering 24x7 doorstep taxi pickup across Kalawad Road, 150ft Ring Road, Yagnik Road, and Metoda/Shapar GIDC. Fixed Rajkot to Hirasar Airport (HSR) drops start at ₹699, Rajkot to Ahmedabad one-way Sedan cabs start at ₹2,299, and outstation per-KM rates start at ₹11–₹12/KM with zero return fare."
      />

      <FleetSection />
    </>
  );
}
