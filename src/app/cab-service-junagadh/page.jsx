import { SITE_CONFIG } from '@/config/site';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import CityHubDetails from '@/components/CityHubDetails';
import { formatWhatsAppCity } from '@/utils/whatsapp';
import { Phone, MessageCircle, MapPin, CheckCircle2, Landmark, Compass, Trees } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/cab-service-junagadh/`,
  },
  title: 'Cab Service in Junagadh | Girnar Ropeway & Sasan Gir Safari Taxi - Rajvee Cab',
  description: `Book trusted cab service in Junagadh with Rajvee Cab. Clean AC taxis for Girnar Ropeway, Bhavnath, Sasan Gir Lion Safari, Somnath Jyotirlinga, and Rajkot outstation drops. Call ${SITE_CONFIG.phoneDisplay}.`,
  keywords: [
    'cab service in Junagadh',
    'taxi service Junagadh',
    'Girnar ropeway taxi',
    'Junagadh to Sasan Gir cab',
    'Junagadh to Somnath taxi',
    'Junagadh to Rajkot cab',
    'car rental Junagadh',
  ],
};

export default function JunagadhCabPage() {
  const junagadhSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Rajvee Cab Junagadh',
    serviceType: 'Cab and Taxi Service in Junagadh',
    url: `${SITE_CONFIG.domain}/cab-service-junagadh/`,
    description: 'Premier cab service in Junagadh covering Girnar Ropeway, Bhavnath Taleti, Sasan Gir, Somnath Temple, and Rajkot highway travel.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Rajvee Cab',
      telephone: SITE_CONFIG.phoneE164,
      address: {
      '@type': 'PostalAddress',
      addressLocality: 'Junagadh',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
      geo: {
      '@type': 'GeoCoordinates',
      latitude: 21.5222,
      longitude: 70.4579,
    },
    },
    areaServed: {
      '@type': 'City',
      name: 'Junagadh',
    },
  };


  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Gujarat Cities', item: `${SITE_CONFIG.domain}/#coverage` },
      { '@type': 'ListItem', position: 3, name: 'Cab Service in Junagadh', item: `${SITE_CONFIG.domain}/cab-service-junagadh/` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book a cab in Junagadh with Rajvee Cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Booking a cab in Junagadh is instantaneous. Simply call our 24x7 desk at ${SITE_CONFIG.phoneDisplay} or message on WhatsApp. Share your pickup address, travel date, and destination for immediate chauffeur and vehicle details.`
        }
      },
      {
        '@type': 'Question',
        name: 'Are one-way outstation cabs available from Junagadh without return fare?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! With Rajvee Cab One-Way drop service, you pay only for the one-sided journey from Junagadh. There are zero return kilometer charges across all destinations in Gujarat.'
        }
      },
      {
        '@type': 'Question',
        name: 'What types of cars are available for hire in Junagadh?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our commercial fleet in Junagadh includes: Swift Dzire and Hyundai Aura (Sedan 4+1 @ ₹11-12/KM), Maruti Ertiga (SUV 6+1 @ ₹14-15/KM), and Toyota Innova Crysta (Luxury 7+1 @ ₹18-20/KM) with verified chauffeurs.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do you provide airport and railway station pickup in Junagadh?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide 24 hours guaranteed doorstep pickup from Girnar Ropeway & Uparkot and all major residential and corporate zones with live flight tracking.'
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(junagadhSchema) }}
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
                <span className="truncate sm:whitespace-normal">Junagadh & Girnar Foothills - 24x7 Cab Service</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Tour & Pilgrimage <span className="text-amber-700">Cab Service in Junagadh</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
                Experience holy Junagadh and Asiatic Lion country with Rajvee Cab. Early morning pickups for the Girnar Ropeway, Bhavnath Mahadev, safari transfers to Sasan Gir, and smooth one-way rides to Rajkot and Somnath.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-6 sm:mb-8 text-xs font-bold text-slate-700">
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Girnar Ropeway Drops</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Sasan Gir Lion Safari</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Junagadh to Somnath</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Rajkot One-Way Drop</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Bhavnath & Uparkot</span></div>
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-lg border border-slate-200 text-slate-800 shadow-sm min-w-0"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" /><span className="truncate">Ertiga & Innova Cabs</span></div>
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
                  href={formatWhatsAppCity('Junagadh')}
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
              <BookingForm defaultPickup="Junagadh" defaultDrop="Somnath" />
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
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Girnar Ropeway & Bhavnath</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Early morning 5:00 AM hotel pickup to Asia's longest ropeway at Mount Girnar, Bhavnath Taleti, and ancient Jain temples.
              </p>
            </div>

            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Trees className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Sasan Gir Wildlife Safari</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Comfortable 1-hour drive to Gir National Park Sinh Sadan, Devalia Safari Park, and forest jungle resorts with experienced local drivers.
              </p>
            </div>

            <div className="p-5 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50 hover:border-amber-500 transition">
              <Compass className="w-8 h-8 sm:w-10 sm:h-10 text-amber-700 mb-4" />
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">Junagadh to Somnath & Diu</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Direct one-way and same-day return cabs connecting Junagadh to Somnath Jyotirlinga, Veraval beach, and Diu Island.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CityHubDetails
        cityName="Junagadh"
        faqs={faqSchema.mainEntity}
        quickAnswer="Rajvee Cab provides 24x7 cab booking in Junagadh covering Girnar Taleti ropeway base, Moti Baug, and Junagadh Railway Station. Direct taxis to Sasan Gir National Park, Somnath Jyotirlinga, Virpur, and Rajkot Hirasar Airport start at ₹11–₹12/KM with verified local drivers."
      />

      <FleetSection />
    </>
  );
}
