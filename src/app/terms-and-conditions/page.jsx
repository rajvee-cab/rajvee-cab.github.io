import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site';
import { FileText, ArrowLeft, ShieldAlert } from 'lucide-react';

export const metadata = {
  alternates: {
    canonical: `${SITE_CONFIG.domain}/terms-and-conditions/`,
  },
  title: 'Terms & Conditions, Fare Policy & Disclaimer | Rajvee Cab Gujarat',
  description:
    'Read Rajvee Cab booking terms, one-way fare transparency, toll & parking charges, cancellation policy, commercial permit standards, and independent service disclaimer.',
};

export default function TermsConditionsPage() {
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
              <FileText className="w-4 h-4" />
              <span>Service Terms &amp; Transparency</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Terms &amp; Conditions — Rajvee Cab
            </h1>
            <p className="text-xs text-slate-500 mt-2">
              Effective Date: December 2026 • Rajvee Cab (Rajkot, Gujarat)
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">1. Booking Confirmation &amp; Fare Estimates</h2>
            <p>
              Fares displayed on website route pages represent standard indicative starting prices for AC Sedans, SUVs, and Innova Crysta based on highway distance. Exact final trip quotes (including fixed all-inclusive or base + actual toll/tax options) are confirmed transparently via Phone or WhatsApp ({SITE_CONFIG.phoneDisplay}) before cab dispatch.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">2. Tolls, State Tax, Parking &amp; Extra Usage</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Unless explicitly quoted as an &ldquo;All-Inclusive Fixed Fare&rdquo;, highway Fastag tolls, airport parking fees, and inter-state border taxes (such as Maharashtra / Rajasthan / Diu / Daman / Kutch Rann permit fees) are payable at actuals with valid receipts.</li>
              <li>One-way drops include single pickup and single drop point within city limits. Additional city detours, extra stops, or waiting exceeding 30 minutes beyond agreed pickup time may incur nominal extra km/waiting charges informed beforehand.</li>
              <li>For multi-day round trips, standard minimum daily kilometer billing (e.g., 250–300 km/day) and driver allowance apply as confirmed at booking.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">3. Cancellation &amp; Rescheduling</h2>
            <p>
              Customers may reschedule or cancel bookings by informing our 24x7 dispatch desk ({SITE_CONFIG.phoneDisplay}) at least 4 hours prior to scheduled pickup at zero cancellation charge (unless a special peak-season advance booking term was agreed). Airport flight delays are tracked free of extra waiting charges when the flight number is shared at booking.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">4. Passenger Safety, Luggage &amp; Conduct</h2>
            <p>
              All vehicles dispatched carry valid commercial tourist permits and highway insurance. Carrying illegal/contraband items, alcohol across Gujarat prohibition zones, or exceeding safe passenger/luggage limits is strictly prohibited. AC may be turned off briefly only on steep uphill gradients if required for engine safety.
            </p>
          </section>

          <section className="p-4 sm:p-5 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-700" />
              <span>5. Official Disclaimer</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 m-0">
              Rajvee Cab is an independent private cab booking and car rental operator based in Rajkot, Gujarat. We are not affiliated with GSRTC, Gujarat Tourism, Rann Utsav Tent City official management, or any government airport authority. All trademarks, airport names, and destination names belong to their respective owners and are used strictly for route information.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
