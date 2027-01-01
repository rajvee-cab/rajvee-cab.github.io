'use client';
import { SITE_CONFIG } from '@/config/site';
import { useState, useEffect } from 'react';
import { Send, MapPin, Navigation, Calendar, Clock, Car, Phone, ShieldCheck, Zap, ArrowUpDown, ChevronDown } from 'lucide-react';
import { formatWhatsAppBooking, combineDateAndTime } from '@/utils/whatsapp';
import { trackLeadSubmission } from '@/utils/analytics';
import { recordLeadToGoogleSheet } from '@/utils/leads';
import { getCachedUserGeo, requestUserGeo } from '@/utils/geo';

export default function BookingBoxRenax({ defaultPickup = 'Rajkot', defaultDrop = 'Ahmedabad' } = {}) {
  const [carType, setCarType] = useState('Swift Dzire (Sedan 4+1)');
  const [tripType, setTripType] = useState('one_way');
  const [pickup, setPickup] = useState(defaultPickup);
  const [drop, setDrop] = useState(defaultDrop);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [contactNo, setContactNo] = useState('');

  const [canPickContact, setCanPickContact] = useState(false);
  const [geoStatus, setGeoStatus] = useState('');

  useEffect(() => {
    try {
      const savedPhone = localStorage.getItem('rajvee_user_phone');
      if (savedPhone) setContactNo(savedPhone);
    } catch (_) {}
    if (typeof navigator !== 'undefined' && 'contacts' in navigator && 'ContactsManager' in window) {
      setCanPickContact(true);
    }
    const existing = getCachedUserGeo();
    if (existing && existing.lat) {
      setGeoStatus(existing.locationLabel ? `📍 ${existing.locationLabel}` : '📍 GPS Ready');
    }
  }, []);

  const handleEnableGps = async () => {
    setGeoStatus('Detecting...');
    const res = await requestUserGeo({ force: true, resolveCity: true });
    if (res && res.lat) {
      setGeoStatus(res.locationLabel ? `📍 ${res.locationLabel}` : '📍 GPS Ready');
    } else {
      setGeoStatus('');
    }
  };

  const handlePickContact = async () => {
    try {
      if (navigator.contacts) {
        const contacts = await navigator.contacts.select(['tel'], { multiple: false });
        if (contacts && contacts[0] && contacts[0].tel && contacts[0].tel[0]) {
          const cleanNum = contacts[0].tel[0].replace(/\D/g, '').slice(-10);
          if (cleanNum) {
            setContactNo(cleanNum);
            try { localStorage.setItem('rajvee_user_phone', cleanNum); } catch (_) {}
          }
        }
      }
    } catch (_) {}
  };

  const tripOptions = [
    { id: 'one_way', label: 'One Way' },
    { id: 'return', label: 'Round Trip' },
    { id: 'airport', label: 'Airport' },
    { id: 'city_local', label: 'Hourly' },
  ];

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSwap = () => {
    const temp = pickup;
    setPickup(drop);
    setDrop(temp);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const tripLabel = tripOptions.find((t) => t.id === tripType)?.label || tripType;

    const payload = {
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      tripType: tripLabel,
      carType,
      pickup,
      drop,
      date: combineDateAndTime(date, time),
      contactNo: contactNo || 'WhatsApp Lead',
      pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    };

    // 1. Record lead to Google Sheet (Google Excel)
    recordLeadToGoogleSheet(payload);

    // 2. Track lead event in Google Analytics
    trackLeadSubmission({
      tripType: tripLabel,
      carType,
      pickup,
      drop,
    });

    // 3. Open WhatsApp with clean, readable booking format
    const whatsappUrl = formatWhatsAppBooking({
      tripType: tripLabel,
      carType,
      pickup,
      drop,
      date,
      time,
      phone: contactNo,
    });

    window.open(whatsappUrl, '_blank');
    setIsSubmitting(false);
  };

  const citiesList = [
    'Rajkot', 'Ahmedabad', 'Surat', 'Vadodara',
    'Rajkot Hirasar Airport', 'Ahmedabad SVPI Airport',
    'Jamnagar', 'Bhavnagar', 'Junagadh', 'Gandhinagar',
    'Morbi', 'Somnath', 'Dwarka', 'Sasan Gir', 'Porbandar',
    'Bhuj', 'Anand', 'Bharuch', 'Vapi', 'Valsad', 'Statue of Unity', 'Mumbai'
  ];

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-7 shadow-2xl border border-slate-200/80 text-slate-900 w-full max-w-full overflow-hidden">
      
      {/* Header */}
      <div className="mb-3 sm:mb-4">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-1">
          <Zap className="w-3 h-3 text-amber-700" />
          <span>Quick Fare & Booking</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight m-0">
          Book Your Journey
        </h2>
        <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 m-0">
          Upfront transparent pricing with zero surge charges.
        </p>
      </div>

      {/* Trip Type Tabs - Single sleek row for mobile and desktop */}
      <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-xl mb-3.5">
        {tripOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTripType(opt.id)}
            className={`py-2 px-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all text-center truncate cursor-pointer ${
              tripType === opt.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Form Fields */}
      <form onSubmit={handleBooking} autoComplete="on" className="space-y-3">
        
        {/* Pickup & Drop with Swap Button */}
        <div className="relative space-y-2.5 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-3">
          {/* Pickup Input */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <label htmlFor="bookingPickup" className="text-[10px] sm:text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                Pickup City / Area
              </label>
              <button
                type="button"
                onClick={handleEnableGps}
                className="text-[10px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200 transition cursor-pointer truncate max-w-[130px]"
                title="Share your current GPS / city location"
              >
                {geoStatus || '📍 Use GPS'}
              </button>
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
              <input
                id="bookingPickup"
                name="pickup"
                type="text"
                list="corporate-cities"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="e.g. Rajkot"
                required
                className="w-full pl-9 pr-3 py-2 sm:py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition"
              />
            </div>
          </div>

          {/* Swap Button (Mobile & Desktop) */}
          <div className="sm:hidden flex justify-center -my-1 relative z-10">
            <button
              type="button"
              onClick={handleSwap}
              className="w-8 h-8 rounded-full bg-white border border-slate-300 shadow-sm text-slate-600 hover:text-amber-700 flex items-center justify-center transition active:rotate-180 cursor-pointer"
              title="Swap pickup and drop"
              aria-label="Swap pickup and drop cities"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Drop Input */}
          <div>
            <label htmlFor="bookingDrop" className="block text-[10px] sm:text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              Destination / Drop City
            </label>
            <div className="relative">
              <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-700" />
              <input
                id="bookingDrop"
                name="drop"
                type="text"
                list="corporate-cities"
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                placeholder="e.g. Ahmedabad"
                required
                className="w-full pl-9 pr-3 py-2 sm:py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition"
              />
            </div>
          </div>
        </div>

        <datalist id="corporate-cities">
          {citiesList.map((c, i) => (
            <option key={i} value={c} />
          ))}
        </datalist>

        {/* Quick Route Shortcuts for Mobile */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">Quick:</span>
          <button
            type="button"
            onClick={() => { setPickup('Rajkot'); setDrop('Ahmedabad'); }}
            aria-label="Rajkot ➔ Ahmd — Quick fill Rajkot to Ahmedabad route"
            className="text-[11px] font-semibold bg-slate-100 hover:bg-amber-100 text-slate-800 hover:text-amber-900 px-2.5 py-1.5 min-h-[28px] rounded-md border border-slate-200 transition cursor-pointer"
          >
            Rajkot ➔ Ahmd
          </button>
          <button
            type="button"
            onClick={() => { setPickup('Rajkot City'); setDrop('Rajkot Hirasar Airport'); }}
            aria-label="Hirasar Airport — Quick fill Rajkot to Hirasar Airport route"
            className="text-[11px] font-semibold bg-slate-100 hover:bg-amber-100 text-slate-800 hover:text-amber-900 px-2.5 py-1.5 min-h-[28px] rounded-md border border-slate-200 transition cursor-pointer"
          >
            Hirasar Airport
          </button>
          <button
            type="button"
            onClick={() => { setPickup('Ahmedabad'); setDrop('Surat'); }}
            aria-label="Ahmd ➔ Surat — Quick fill Ahmedabad to Surat route"
            className="text-[11px] font-semibold bg-slate-100 hover:bg-amber-100 text-slate-800 hover:text-amber-900 px-2.5 py-1.5 min-h-[28px] rounded-md border border-slate-200 transition cursor-pointer"
          >
            Ahmd ➔ Surat
          </button>
        </div>

        {/* Car Selection, Travel Date & Pickup Time */}
        <div className="space-y-3 pt-1">
          <div>
            <label htmlFor="bookingCarType" className="block text-[10px] sm:text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              Vehicle Type
            </label>
            <div className="relative">
              <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                id="bookingCarType"
                name="carType"
                value={carType}
                onChange={(e) => setCarType(e.target.value)}
                className="w-full pl-9 pr-8 py-2 sm:py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition appearance-none cursor-pointer"
              >
                <option value="Swift Dzire (Sedan 4+1)">Swift Dzire (Sedan 4+1)</option>
                <option value="Hyundai Aura (Sedan 4+1)">Hyundai Aura (Sedan 4+1)</option>
                <option value="Maruti Ertiga (SUV 6+1)">Maruti Ertiga (SUV 6+1)</option>
                <option value="Toyota Innova Crysta (Luxury 7+1)">Toyota Innova Crysta (Luxury 7+1)</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div>
              <label htmlFor="bookingTravelDate" className="block text-[10px] sm:text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Travel Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="bookingTravelDate"
                  name="travelDate"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-9 pr-2.5 py-2 sm:py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="bookingPickupTime" className="block text-[10px] sm:text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Pickup Time
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="bookingPickupTime"
                  name="pickupTime"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  aria-label="Pickup Time"
                  className="w-full pl-9 pr-2.5 py-2 sm:py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contact Phone with Native Mobile Auto-Fill */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="phone" className="block text-[10px] sm:text-[11px] font-bold text-slate-700 uppercase tracking-wider">
              Your Phone (Auto-Detect / 1-Tap Fill)
            </label>
            {canPickContact && (
              <button
                type="button"
                onClick={handlePickContact}
                className="text-[10px] font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-2 py-0.5 rounded border border-amber-300 transition cursor-pointer"
              >
                1-Tap Auto-Fill
              </button>
            )}
          </div>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              autoCapitalize="off"
              autoCorrect="off"
              maxLength={10}
              value={contactNo}
              onChange={(e) => {
                setContactNo(e.target.value);
                try {
                  localStorage.setItem('rajvee_user_phone', e.target.value);
                } catch (_) {}
              }}
              placeholder={`e.g. ${SITE_CONFIG.phoneShort} (Auto-fill ready)`}
              className="w-full pl-9 pr-3 py-2 sm:py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-900 outline-none focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer border border-amber-600/20 disabled:opacity-80"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>{isSubmitting ? 'Recording Booking...' : 'Check Fare & Book on WhatsApp'}</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-slate-600 pt-0.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span>No prepayment required • Direct payment to driver</span>
        </div>

      </form>
    </div>
  );
}
