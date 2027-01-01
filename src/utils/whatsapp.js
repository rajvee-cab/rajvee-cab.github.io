/**
 * Generates clean, professional, and readable WhatsApp inquiry URLs for Rajvee Cab
 */

import { getActiveSiteSettings } from '@/utils/siteRuntime';

function getWhatsAppBaseUrl() {
  const active = getActiveSiteSettings();
  return `https://wa.me/${active.whatsappDigits}`;
}

/**
 * Converts a 24-hour "HH:MM" input value into a clear 12-hour label (e.g. "10:30 AM").
 */
export function formatPickupTime12h(rawTime) {
  const trimmed = String(rawTime || '').trim();
  if (!trimmed) return '';
  const match = /^(\d{1,2}):(\d{2})$/.exec(trimmed);
  if (!match) return trimmed;
  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  if (Number.isNaN(hours) || hours < 0 || hours > 23) return trimmed;
  const period = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${String(hours).padStart(2, '0')}:${minutes} ${period}`;
}

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatReadableDate(rawDate) {
  const clean = String(rawDate || '').trim();
  if (!clean) return '';
  return clean.replace(/(\d{4})-(\d{2})-(\d{2})/g, (_, y, m, d) => {
    const mi = parseInt(m, 10) - 1;
    const di = parseInt(d, 10);
    if (mi < 0 || mi > 11 || Number.isNaN(di)) return `${y}-${m}-${d}`;
    return `${di} ${SHORT_MONTHS[mi]} ${y}`;
  });
}

/**
 * Combines travel date and pickup time into one clean string for Sheets, MySQL, and Admin display.
 */
export function combineDateAndTime(date, time) {
  const cleanDate = formatReadableDate(date);
  const formattedTime = formatPickupTime12h(time);
  if (cleanDate && formattedTime) return `${cleanDate} • ${formattedTime}`;
  if (formattedTime) return `Today • ${formattedTime}`;
  if (cleanDate) return cleanDate;
  return 'Immediate / Today';
}

export function formatWhatsAppBooking({
  tripType = 'One Way',
  carType = 'Swift Dzire (Sedan)',
  pickup = 'Rajkot',
  drop = 'Ahmedabad',
  date = 'Immediate / Today',
  time = '',
  phone = '',
}) {
  const formattedDate = formatReadableDate(date) || 'Immediate / Today';
  const formattedTime = formatPickupTime12h(time);
  const parts = [
    '🚕 *RAJVEE CAB - CAB BOOKING INQUIRY*',
    '',
    `📍 *Pickup:* ${pickup}`,
    `🏁 *Drop:* ${drop}`,
    `🚗 *Vehicle:* ${carType}`,
    `🧭 *Trip Type:* ${tripType}`,
    `📅 *Date:* ${formattedDate}`,
  ];

  if (formattedTime) {
    parts.push(`⏰ *Pickup Time:* ${formattedTime}`);
  }

  if (phone && phone !== 'WhatsApp Lead') {
    parts.push(`📞 *Customer Phone:* ${phone}`);
  }

  parts.push('');
  parts.push('Hello Rajvee Cab! Please share the best fare quote and confirm cab availability. Thank you!');

  return `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(parts.join('\n'))}`;
}

export function formatWhatsAppRoute({ from, to, fare = '' }) {
  const parts = [
    '🚕 *RAJVEE CAB - ROUTE INQUIRY*',
    '',
    `📍 *Pickup:* ${from}`,
    `🏁 *Destination:* ${to}`,
  ];

  if (fare) {
    parts.push(`🏷️ *Estimated Fare:* ${fare}`);
  }

  parts.push('');
  parts.push(`Hello! I want to inquire about a cab from ${from} to ${to}. Please share available car options and final rate.`);

  return `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(parts.join('\n'))}`;
}

export function formatWhatsAppCar({ name, category = '', rate = '' }) {
  const parts = [
    '🚕 *RAJVEE CAB - CAR BOOKING*',
    '',
    `🚗 *Vehicle:* ${name}${category ? ` (${category})` : ''}`,
  ];

  if (rate) {
    parts.push(`🏷️ *Tariff:* ${rate}`);
  }

  parts.push('');
  parts.push(`Hello! I want to book ${name}. Please confirm availability and share fare details.`);

  return `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(parts.join('\n'))}`;
}

export function formatWhatsAppCity(cityName) {
  const parts = [
    '🚕 *RAJVEE CAB - CITY INQUIRY*',
    '',
    `📍 *Location:* ${cityName}, Gujarat`,
    '🕒 *Service:* 24x7 Doorstep Cab & Airport Transfer',
    '',
    `Hello Rajvee Cab! I need a cab in/from ${cityName}. Please share available routes and fare details.`,
  ];

  return `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(parts.join('\n'))}`;
}

export function formatWhatsAppGeneral(purpose = 'Cab Booking') {
  const parts = [
    '🚕 *RAJVEE CAB - 24x7 DESK*',
    '',
    `Hello Rajvee Cab! I want to inquire about ${purpose}.`,
    'Please connect me with your 24x7 booking desk.',
  ];

  return `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(parts.join('\n'))}`;
}

export function formatWhatsAppRouteCar({ from, to, car, fare = '' }) {
  const parts = [
    '🚕 *RAJVEE CAB - ROUTE BOOKING*',
    '',
    `📍 *Route:* ${from} ➔ ${to}`,
    `🚗 *Vehicle:* ${car}`,
  ];

  if (fare) {
    parts.push(`🏷️ *Tariff / Fare:* ${fare}`);
  }

  parts.push('');
  parts.push(`Hello Rajvee Cab! I want to book a ${car} from ${from} to ${to}. Please confirm cab availability and total fare.`);

  return `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(parts.join('\n'))}`;
}

