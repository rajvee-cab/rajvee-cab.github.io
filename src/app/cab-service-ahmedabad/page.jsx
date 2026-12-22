import { SITE_CONFIG } from '@/config/site';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import CityHubDetails from '@/components/CityHubDetails';
import HyperLocalSection from '@/components/HyperLocalSection';
import { formatWhatsAppCity } from '@/utils/whatsapp';
import { Phone, MessageCircle, MapPin, CheckCircle2, Plane, Building2, Train } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/cab-service-ahmedabad/`,
  },
  title: 'Cab Service & Car Rental in Ahmedabad | Rent Taxi, SVPI Airport Cab & Car Hire - Rajvee Cab',
  description: `Book top-rated cab service & car rental in Ahmedabad with Rajvee Cab. Rent Dzire, Ertiga & Innova Crysta with driver. 24x7 local, SVPI Airport drops & outstation taxi. Call ${SITE_CONFIG.phoneDisplay}.`,
  keywords: [
    'cab service in Ahmedabad',
    'taxi service Ahmedabad',
    'car rental in Ahmedabad',
    'rent car Ahmedabad',
    'rent cab Ahmedabad',
    'rent taxi Ahmedabad',
    'Innova Crysta on rent in Ahmedabad',
    'Ertiga on rent Ahmedabad',
    'Ahmedabad airport taxi',
    'car hire with driver Ahmedabad',
    'Ahmedabad to Rajkot cab',
    'Ahmedabad to Surat taxi',
    'SG highway taxi Ahmedabad',
  ],
};

export default function AhmedabadCabPage() {
  const ahmedabadSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Rajvee Cab Ahmedabad',
    serviceType: 'Cab Service, Taxi Booking, and Car Rental with Driver in Ahmedabad',
    url: `${SITE_CONFIG.domain}/cab-service-ahmedabad/`,
    description: 'Premier cab service, taxi booking, and car rental with driver in Ahmedabad covering SVPI Airport, SG Highway, Kalupur Railway Station, Bopal, Prahlad Nagar, and outstation trips.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Rajvee Cab',
      telephone: SITE_CONFIG.phoneE164,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 23.0225,
        longitude: 72.5714,
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Ahmedabad' },
      { '@type': 'AdministrativeArea', name: 'SG Highway, Ahmedabad' },
      { '@type': 'AdministrativeArea', name: 'Bopal & South Bopal, Ahmedabad' },
      { '@type': 'AdministrativeArea', name: 'Satellite & Vastrapur, Ahmedabad' },
      { '@type': 'AdministrativeArea', name: 'SVPI Airport Terminal 1 & 2' },
      { '@type': 'AdministrativeArea', name: 'Kalupur Railway Station, Ahmedabad' },
      { '@type': 'AdministrativeArea', name: 'GIFT City, Gandhinagar' },
      { '@type': 'AdministrativeArea', name: 'Sanand & Changodar GIDC' },
      { '@type': 'AdministrativeArea', name: 'Maninagar & Kankaria, Ahmedabad' },
    ],
  };


  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Gujarat Cities', item: `${SITE_CONFIG.domain}/#coverage` },
      { '@type': 'ListItem', position: 3, name: 'Cab Service in Ahmedabad', item: `${SITE_CONFIG.domain}/cab-service-ahmedabad/` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book a cab in Ahmedabad with Rajvee Cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Booking a cab in Ahmedabad is instantaneous. Simply call our 24x7 desk at ${SITE_CONFIG.phoneDisplay} or message on WhatsApp. Share your pickup address, travel date, and destination for immediate chauffeur and vehicle details.`
        }
      },
      {
        '@type': 'Question',
        name: 'Are one-way outstation cabs available from Ahmedabad without return fare?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! With Rajvee Cab One-Way drop service, you pay only for the one-sided journey from Ahmedabad. There are zero return kilometer charges across all destinations in Gujarat.'
        }
      },
      {
        '@type': 'Question',
        name: 'What types of cars are available for hire in Ahmedabad?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our commercial fleet in Ahmedabad includes: Swift Dzire and Hyundai Aura (Sedan 4+1 @ ₹11-12/KM), Maruti Ertiga (SUV 6+1 @ ₹14-15/KM), and Toyota Innova Crysta (Luxury 7+1 @ ₹18-20/KM) with verified chauffeurs.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you provide airport and railway station pickup in Ahmedabad?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide 24 hours guaranteed doorstep pickup from SVPI Airport & Kalupur Railway Station and all major residential and corporate zones with live flight tracking.'
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ahmedabadSchema) }}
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
                <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="truncate">Ahmedabad Operational Hub - 24x7 Cab & Car Rental</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Best Cab Service & <span className="text-amber-600">Car Rental in Ahmedabad</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
                Seamless taxi rides to Ahmedabad SVPI International Airport, Kalupur Railway Station, SG Highway, GIFT City Gandhinagar, and outstation routes across Gujarat and Mumbai.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8 text-[11px] sm:text-xs font-bold text-slate-700">
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" /> <span className="truncate">SVPI Airport</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" /> <span className="truncate">Kalupur Station</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" /> <span className="truncate">SG Highway / Bopal</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" /> <span className="truncate">Rajkot One-Way</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" /> <span className="truncate">Surat & Vadodara</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 sm:p-2.5 rounded-xl border border-slate-200 shadow-sm"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" /> <span className="truncate">Statue of Unity</span></div>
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
                  href={formatWhatsAppCity('Ahmedabad')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 w-full">
              <BookingForm defaultPickup="Ahmedabad" defaultDrop="Rajkot" />
            </div>
          </div>
        </div>
      </section>

      {/* Ahmedabad Key Features */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            <div className="p-5 sm:p-6 lg:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Plane className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600 mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">SVPI Airport Transfers</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Guaranteed on-time pickups and drop-offs for Domestic Terminal 1 and International Terminal 2 with fixed upfront rates.
              </p>
            </div>

            <div className="p-5 sm:p-6 lg:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Train className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600 mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Kalupur Railway Station</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Safe, comfortable pickups for Vande Bharat and Rajdhani express passengers heading to SG Highway, Bopal, or Gandhinagar.
              </p>
            </div>

            <div className="p-5 sm:p-6 lg:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-amber-600 mb-3 sm:mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Corporate & GIFT City</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Reliable executive sedans and SUVs for business executives traveling to GIFT City, Prahlad Nagar, and Sanand industrial hub.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HyperLocalSection cityKey="ahmedabad" />

      <CityHubDetails
        cityName="Ahmedabad"
        faqs={faqSchema.mainEntity}
        quickAnswer="Rajvee Cab provides 24x7 doorstep cab service across Ahmedabad including SVPI Airport (Terminal 1 & 2), SG Highway, Prahlad Nagar, Bopal, Vastrapur, GIFT City, and Kalupur Railway Station. One-way AC Sedan taxis start at ₹11–₹12/KM (zero return fare) to Rajkot (from ₹2,299), Vadodara (from ₹1,499), and Surat (from ₹3,499)."
      />

      <FleetSection />
    </>
  );
}
