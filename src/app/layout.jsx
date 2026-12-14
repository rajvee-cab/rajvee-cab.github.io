import './globals.css';
import { Outfit } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MobileStickyBar from '@/components/MobileStickyBar';
import GlobalWhatsAppTracker from '@/components/GlobalWhatsAppTracker';

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f172a',
};

export const metadata = {
  metadataBase: new URL('https://rajvee-cab.github.io'),
  title: 'Rajvee Cab | 24x7 Cab Booking & Car Rental in Rajkot, Ahmedabad, Gujarat Taxi Hire',
  description: 'Book 24x7 cab service & car rental with driver across Rajkot, Ahmedabad, Surat, Vadodara & Gujarat with Rajvee Cab. Best rates for One-Way taxi, rent Ertiga, Innova Crysta & Dzire. Call/WhatsApp +91 97378 72972.',
  alternates: {
    canonical: 'https://rajvee-cab.github.io/',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/icon-192.png',
  },
  manifest: '/manifest.json',
  keywords: [
    'Rajvee Cab',
    'cab service Rajkot',
    'taxi service Ahmedabad',
    'car rental in Rajkot',
    'rent car Ahmedabad',
    'rent cab Gujarat',
    'rent taxi Rajkot',
    'car hire with driver',
    'Rajkot to Ahmedabad cab',
    'Ahmedabad to Rajkot taxi',
    'Hirasar airport cab Rajkot',
    'one way cab Gujarat',
    'Innova Crysta rental Rajkot',
    'Ertiga on rent in Rajkot',
    'Swift Dzire cab rental',
    'Rajvee Travels',
  ],
  authors: [{ name: 'Rajvee Cab' }],
  creator: 'Rajvee Cab',
  publisher: 'Rajvee Cab',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Rajvee Cab | Best Cab Service & Car Rental in Rajkot, Ahmedabad & Gujarat',
    description: 'Safe, sanitized, budget-friendly cabs and car rental with driver in Rajkot, Ahmedabad, and outstation routes. Instant booking on WhatsApp & Call!',
    url: 'https://rajvee-cab.github.io/',
    siteName: 'Rajvee Cab',
    images: [
      {
        url: 'https://rajvee-cab.github.io/images/welcome.jpg',
        width: 1200,
        height: 630,
        alt: 'Rajvee Cab Gujarat',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rajvee Cab | 24x7 Cab Service & Car Rental in Gujarat',
    description: 'Book One-Way & Round Trip Cabs across Gujarat at the best rates. Rent Swift Dzire, Ertiga, Innova Crysta.',
    images: ['https://rajvee-cab.github.io/images/welcome.jpg'],
  },
  other: {
    'geo.region': 'IN-GJ',
    'geo.placename': 'Rajkot, Gujarat, India',
    'geo.position': '22.3039;70.8022',
    'ICBM': '22.3039, 70.8022',
    'coverage': 'Gujarat, India',
    'distribution': 'Local',
    'rating': 'General',
  },
};

export default function RootLayout({ children }) {
  const schemaTaxiService = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'AutoRental'],
    '@id': 'https://rajvee-cab.github.io/#business',
    name: 'Rajvee Cab',
    alternateName: 'Rajvee Travels',
    serviceType: 'Cab Service, Taxi Booking, and Car Rental with Driver',
    url: 'https://rajvee-cab.github.io/',
    logo: 'https://rajvee-cab.github.io/frontend/imgs/logo-w.png',
    image: 'https://rajvee-cab.github.io/images/welcome.jpg',
    telephone: '+919737872972',
    email: 'rajveecab@gmail.com',
    priceRange: '₹₹',
    description: 'Rajvee Cab provides professional, on-time, and budget-friendly outstation, one-way, round-trip, and airport taxi services and car rental across Rajkot, Ahmedabad, Surat, Vadodara, and all 33 districts of Gujarat.',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+919737872972',
      contactType: 'reservations',
      areaServed: 'IN-GJ',
      availableLanguage: ['English', 'Gujarati', 'Hindi'],
    },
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
    sameAs: [
      'https://www.facebook.com/rajveecab/',
      'https://www.instagram.com/rajveecab/',
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    knowsAbout: [
      'One-way outstation taxi service in Gujarat',
      'Rajkot Hirasar International Airport (HSR) cab transfers',
      'Ahmedabad SVPI Airport transfers',
      'Saurashtra pilgrimage cab tours to Dwarka and Somnath',
      'Chauffeur-driven car rental in Rajkot',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Rajvee Cab Fleet & Popular Intercity Fares',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'AC Sedan (Swift Dzire / Hyundai Aura)',
          priceCurrency: 'INR',
          price: '11',
          description: 'Outstation AC Sedan (4+1) starting ₹11 - ₹12 per km',
        },
        {
          '@type': 'Offer',
          name: 'AC 7-Seater SUV (Maruti Ertiga)',
          priceCurrency: 'INR',
          price: '14',
          description: 'Outstation AC SUV (6+1) starting ₹14 - ₹15 per km',
        },
        {
          '@type': 'Offer',
          name: 'Luxury SUV (Toyota Innova Crysta)',
          priceCurrency: 'INR',
          price: '18',
          description: 'Executive AC MUV (7+1) starting ₹18 - ₹20 per km',
        },
        {
          '@type': 'Offer',
          name: 'Rajkot to Hirasar Airport Cab',
          priceCurrency: 'INR',
          price: '699',
          url: 'https://rajvee-cab.github.io/rajkot-to-hirasar-airport-cab/',
          description: 'Fixed one-way AC Sedan transfer to Rajkot Hirasar International Airport (HSR)',
        },
        {
          '@type': 'Offer',
          name: 'Rajkot to Ahmedabad One-Way Cab',
          priceCurrency: 'INR',
          price: '2299',
          url: 'https://rajvee-cab.github.io/rajkot-to-ahmedabad-cab/',
          description: 'One-way AC Sedan cab from Rajkot to Ahmedabad via NH-47',
        },
      ],
    },
    areaServed: [
      { '@type': 'City', name: 'Rajkot' },
      { '@type': 'City', name: 'Ahmedabad' },
      { '@type': 'City', name: 'Surat' },
      { '@type': 'City', name: 'Vadodara' },
      { '@type': 'City', name: 'Jamnagar' },
      { '@type': 'City', name: 'Bhavnagar' },
      { '@type': 'City', name: 'Junagadh' },
      { '@type': 'City', name: 'Gandhinagar' },
      { '@type': 'City', name: 'Morbi' },
      { '@type': 'City', name: 'Somnath' },
      { '@type': 'City', name: 'Dwarka' },
      { '@type': 'City', name: 'Bhuj' },
      { '@type': 'City', name: 'Bharuch' },
      { '@type': 'City', name: 'Anand' },
      { '@type': 'City', name: 'Vapi' },
      { '@type': 'City', name: 'Valsad' },
      { '@type': 'City', name: 'Porbandar' },
      { '@type': 'City', name: 'Sasan Gir' },
      { '@type': 'City', name: 'Statue of Unity Kevadia' },
      { '@type': 'State', name: 'Gujarat' },
      { '@type': 'City', name: 'Mumbai' },
    ],
  };

  const schemaWebSite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://rajvee-cab.github.io/#website',
    name: 'Rajvee Cab',
    alternateName: ['Rajvee Cab Rajkot', 'RajveeCab', 'Rajvee Travels'],
    url: 'https://rajvee-cab.github.io/',
    publisher: {
      '@id': 'https://rajvee-cab.github.io/#business',
    },
  };

  return (
    <html lang="en-IN">
      <head>
        <link rel="alternate" type="text/plain" title="LLMs Context" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="LLMs Full Context" href="/llms-full.txt" />
        {/* Google Site Name Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaWebSite) }}
        />
        {/* Taxi Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaTaxiService) }}
        />
        {/* Google Analytics (gtag.js) - Reliable Asynchronous Tracking */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-Q158Y8TLVZ" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', 'G-Q158Y8TLVZ', {
                page_path: window.location.pathname,
              });
              if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function(){});
                });
              }
            `,
          }}
        />
      </head>
      <body className={`${outfit.className} bg-white text-slate-900 antialiased min-h-screen flex flex-col pb-16 md:pb-0`}>
        <GlobalWhatsAppTracker />
        <Navbar />
        <main className="flex-grow pt-[68px] sm:pt-[76px]">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}

