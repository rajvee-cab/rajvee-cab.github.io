import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site';
import { ShieldCheck, Phone, Mail, ArrowLeft } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/privacy-policy/`,
  },
  title: 'Privacy Policy | Rajvee Cab Gujarat',
  description:
    'Privacy Policy of Rajvee Cab explaining how booking inquiries, phone numbers, travel dates, WhatsApp requests, and website analytics data are handled safely under Indian data protection standards.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-amber-700 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6 text-slate-700 text-sm leading-relaxed">
          <div className="border-b border-slate-200 pb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>Data Protection &amp; Privacy</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Privacy Policy — Rajvee Cab
            </h1>
            <p className="text-xs text-slate-500 mt-2">
              Effective Date: December 2026 • Official Domain: {SITE_CONFIG.domain}
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">1. Information We Collect</h2>
            <p>
              When you submit a cab booking inquiry, click a WhatsApp/Call button, or contact Rajvee Cab directly, we may collect only the travel details you voluntarily share, including your pickup location, drop destination, travel date, preferred vehicle type, and mobile phone number.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">2. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To calculate accurate trip fares and confirm your cab &amp; chauffeur dispatch via phone or WhatsApp.</li>
              <li>To send driver and vehicle details prior to pickup and provide trip customer support.</li>
              <li>We <strong>never sell, rent, or trade</strong> customer phone numbers or trip histories to third-party marketing agencies or spam callers.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">3. Cookies, Analytics &amp; Mobile App (PWA)</h2>
            <p>
              Our website uses Google Analytics 4 (`G-Q158Y8TLVZ`) to measure anonymous traffic trends, popular Gujarat routes, and Progressive Web App (PWA) install/open events so we can improve route coverage and loading speed. Optional browser storage (`localStorage`) may remember the phone number you entered in the booking box on your own device for faster future inquiries.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">4. Data Security &amp; Retention</h2>
            <p>
              Booking inquiries are transmitted over HTTPS encryption and stored in access-controlled operational systems solely for trip dispatch, customer support, and lawful accounting compliance under Indian law (including the Digital Personal Data Protection Act, 2023).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">5. Your Rights &amp; Grievance Contact</h2>
            <p>
              You may request correction or deletion of your inquiry phone number or travel record at any time by contacting our Rajkot operations desk:
            </p>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm font-semibold text-slate-800">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-700" />
                <span>Helpline: {SITE_CONFIG.phoneDisplay}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-700" />
                <span>Email: {SITE_CONFIG.email}</span>
              </div>
              <p className="text-xs text-slate-600 m-0 pt-1">
                Office: Greenland Chokdi, National Highway 27, Rajkot, Gujarat 360003, India
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
