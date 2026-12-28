import { SITE_CONFIG } from '@/config/site';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import FleetSection from '@/components/FleetSection';
import { formatWhatsAppRoute } from '@/utils/whatsapp';
import { Phone, MessageCircle, Landmark, Clock, MapPin, CheckCircle2, ShieldCheck, Car, AlertCircle, HelpCircle } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/ahmedabad-to-statue-of-unity-cab/`,
  },
  title: 'Ahmedabad to Statue of Unity Cab @ ₹2,999 | Tour Package & Poicha - Rajvee Cab',
  description: 'Book Ahmedabad to Statue of Unity (Ekta Nagar / Kevadia) cab tour package starting @ ₹2,999 one-way / ₹3,299 round-trip. Includes Monday closed alert, Nilkanth Dham Poicha option, AC Dzire, Ertiga & Innova Crysta.',
  keywords: [
    'Ahmedabad to Statue of Unity cab',
    'Statue of Unity tour package from Ahmedabad',
    'Statue of Unity taxi from Ahmedabad',
    'Ahmedabad to Statue of Unity distance',
    'is Statue of Unity open on Monday',
    'Statue of Unity closed on which day',
    'Ahmedabad to Nilkanth Dham Poicha cab',
    'car rental Ahmedabad to Kevadia',
    'Innova Crysta Statue of Unity tour',
  ],
};

export default function AhmedabadToStatueOfUnityPage() {
  const routeSchema = {
    '@context': 'https://schema.org',
    '@type': 'TaxiService',
    name: 'Ahmedabad to Statue of Unity Cab Service - Rajvee Cab',
    url: `${SITE_CONFIG.domain}/ahmedabad-to-statue-of-unity-cab/`,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Rajvee Cab',
      telephone: SITE_CONFIG.phoneE164,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Ahmedabad',
        addressRegion: 'Gujarat',
      },
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: '3299',
      description: 'One way sedan cab from Ahmedabad to Statue of Unity Kevadia',
    },
  };


  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Routes', item: `${SITE_CONFIG.domain}/routes/` },
      { '@type': 'ListItem', position: 3, name: 'Ahmedabad to Statue of Unity Cab', item: `${SITE_CONFIG.domain}/ahmedabad-to-statue-of-unity-cab/` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the taxi fare from Ahmedabad to Statue of Unity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'One-way AC Sedan taxi from Ahmedabad to Statue of Unity starts at ₹2,999 with zero return fare charges. SUVs like Maruti Ertiga and Innova Crysta are also available.'
        }
      },
      {
        '@type': 'Question',
        name: 'What is the travel distance from Ahmedabad to Statue of Unity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The approximate highway distance from Ahmedabad to Statue of Unity is ~195 KM, taking around 3.5 - 4 Hours of comfortable driving.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do I have to pay return charges for a one-way cab?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, you pay only for the one-sided journey from Ahmedabad to Statue of Unity. There are zero hidden fees or return kms.'
        }
      },
      {
        '@type': 'Question',
        name: 'Is Statue of Unity open on Monday or closed on which day?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The Statue of Unity (Ekta Nagar / Kevadia) is strictly CLOSED every Monday for weekly maintenance. It is open Tuesday to Sunday from 8:00 AM to 6:00 PM, with the evening Light & Sound Show around 7:00 PM.'
        }
      },
      {
        '@type': 'Question',
        name: 'Can we visit Nilkanth Dham Poicha on the same Ahmedabad to Statue of Unity cab trip?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Nilkanth Dham Swaminarayan Temple (Poicha) lies near the Narmada corridor and can easily be added as an optional stop on your Statue of Unity round-trip cab from Ahmedabad or Vadodara.'
        }
      },
      {
        '@type': 'Question',
        name: 'How do I book a cab from Ahmedabad to Statue of Unity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Instant booking is available by calling ${SITE_CONFIG.phoneDisplay} or messaging on WhatsApp for immediate vehicle confirmation.`
        }
      }
    ]
  };

  const faqs = faqSchema.mainEntity;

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


      <section className="bg-gradient-to-b from-amber-50/60 via-slate-50/40 to-white text-slate-900 pt-8 sm:pt-10 pb-12 sm:pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold mb-4 sm:mb-6">
                <Landmark className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="truncate sm:whitespace-normal">World’s Tallest Statue - Full Day Package</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900 mb-4 sm:mb-6">
                Ahmedabad to Statue of Unity <span className="text-amber-700">Cab & Tour Package</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
                Visit Sardar Vallabhbhai Patel's grand memorial at Kevadia with family. Seamless round-trip packages covering Statue Viewing Gallery, Valley of Flowers, Sardar Sarovar Dam, Jungle Safari, and the mesmerizing evening Light & Sound Show.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 mb-6 sm:mb-8">
                <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[11px] sm:text-xs text-slate-500 font-semibold">Distance</div>
                  <div className="text-base sm:text-lg font-black text-slate-900">~195 KM</div>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[11px] sm:text-xs text-slate-500 font-semibold">Est. Time</div>
                  <div className="text-base sm:text-lg font-black text-slate-900">~3.5 Hours</div>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[11px] sm:text-xs text-slate-500 font-semibold">Sedan Fare</div>
                  <div className="text-base sm:text-lg font-black text-amber-700">₹3,299 Onwards</div>
                </div>
                <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[11px] sm:text-xs text-slate-500 font-semibold">Sightseeing</div>
                  <div className="text-base sm:text-lg font-black text-emerald-700">Waiting Incl.</div>
                </div>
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
                  href={formatWhatsAppRoute({ from: 'Ahmedabad', to: 'Statue of Unity', fare: '₹3,299' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition transform hover:-translate-y-0.5 text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BookingForm defaultPickup="Ahmedabad" defaultDrop="Statue of Unity" />
            </div>
          </div>
        </div>
      </section>

      {/* Important Visitor Alert, Poicha Combo & FAQs */}
      <section className="py-10 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-amber-50 border border-amber-200">
              <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm sm:text-base mb-2">
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
                <span>Important: Closed Every Monday</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed m-0">
                Statue of Unity (Ekta Nagar) remains <strong>closed every Monday</strong> for maintenance. Open <strong>Tuesday to Sunday (8:00 AM – 6:00 PM)</strong>. Always pre-book Viewing Gallery tickets online before departing Ahmedabad.
              </p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm sm:text-base mb-2">
                <Landmark className="w-5 h-5 text-amber-700 shrink-0" />
                <span>Add Nilkanth Dham Poicha Stop</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed m-0">
                Want a spiritual stop? Our drivers can include <Link href="/ahmedabad-to-poicha-nilkanthdham-cab/" className="font-bold text-amber-700 underline">Nilkanth Dham Temple (Poicha)</Link> along with Valley of Flowers, Jungle Safari, and the evening Light &amp; Sound Show.
              </p>
            </div>
          </div>

          <div>
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
                <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
                <span>Visitor &amp; Cab FAQs</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Ahmedabad to Statue of Unity Tour FAQs
              </h2>
            </div>
            <div className="space-y-3.5">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1.5">{faq.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">{faq.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FleetSection />
    </>
  );
}
