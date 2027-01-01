'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getActiveSiteSettings } from '@/utils/siteRuntime';
import { formatWhatsAppBooking, combineDateAndTime } from '@/utils/whatsapp';
import { recordLeadToGoogleSheet } from '@/utils/leads';
import { getCachedUserGeo } from '@/utils/geo';
import { trackLeadSubmission, trackWhatsAppClick, trackCallClick } from '@/utils/analytics';

const CHAT_LOGS_STORAGE_KEY = 'rajvee_local_chat_logs';
const CHAT_SID_STORAGE_KEY = 'rajvee_chat_sid_v1';
const CHAT_TEASER_DISMISSED_KEY = 'rajvee_teaser_dismissed_v1';
const TEASER_PREFIX = 'Hi! 👋 I am ';
const TEASER_NAME = 'Rajvee';
const TEASER_SUFFIX = ' from Rajvee Cab. How can I help you?';
const TEASER_CHARS = Array.from(`${TEASER_PREFIX}${TEASER_NAME}${TEASER_SUFFIX}`);
const TEASER_PREFIX_LEN = Array.from(TEASER_PREFIX).length;
const TEASER_NAME_END = TEASER_PREFIX_LEN + Array.from(TEASER_NAME).length;

function getChatSessionId() {
  if (typeof window === 'undefined') return 'chat_' + Date.now();
  try {
    let sid = window.sessionStorage.getItem(CHAT_SID_STORAGE_KEY);
    if (!sid) {
      sid = 'chat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
      window.sessionStorage.setItem(CHAT_SID_STORAGE_KEY, sid);
    }
    return sid;
  } catch (_) {
    return 'chat_' + Date.now();
  }
}

function saveLocalChatLog(entry) {
  if (typeof window === 'undefined') return;
  try {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || window.location.protocol === 'file:') {
      const raw = window.localStorage.getItem(CHAT_LOGS_STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.unshift({ id: Date.now(), ...entry });
      window.localStorage.setItem(CHAT_LOGS_STORAGE_KEY, JSON.stringify(list.slice(0, 250)));
    }
  } catch (_) {}
}

const LANG_CONFIG = {
  gu: {
    label: 'ગુજરાતી',
    greeting:
      'હા જી, હું રાજવી બોલું છું 😊\nબોલો, તમારે ક્યાંથી ક્યાં જવું છે, અને કઈ તારીખ અને કેટલા વાગ્યાનો પ્લાન છે?',
    typing: 'રાજવી ટાઈપ કરે છે...',
    placeholder: 'અહીં મેસેજ લખો...',
    savedMsg: 'વિગત નોંધી લીધી છે! હમણાં જ તમને કોલ/WhatsApp કરું છું.',
    prompts: [
      'રાજકોટ થી અમદાવાદ ભાડું?',
      'દ્વારકા – સોમનાથ ૩ દિવસ?',
      'હીરાસર એરપોર્ટ પિકઅપ',
      'Ertiga નો રેટ શું છે?',
    ],
  },
  hi: {
    label: 'हिन्दी',
    greeting:
      'हाँ जी, मैं राजवी बोल रही हूँ 😊\nबताइए, आपको कहाँ से कहाँ जाना है, और किस तारीख व कितने बजे कैब चाहिए?',
    typing: 'राजवी टाइप कर रही हैं...',
    placeholder: 'यहाँ लिखें...',
    savedMsg: 'डिटेल्स नोट कर ली हैं! मैं अभी आपको कॉल/WhatsApp करती हूँ।',
    prompts: [
      'सूरत से मुंबई किराया कितना होगा?',
      'द्वारका – सोमनाथ 3 दिन का टूर',
      'हीरासर एयरपोर्ट पिकअप',
      'Ertiga का रेट क्या है?',
    ],
  },
  en: {
    label: 'English',
    greeting:
      "Hey! Rajvee here 😊\nTell me your pickup, drop city, date & pickup time — where are you planning to go?",
    typing: 'Rajvee is typing...',
    placeholder: 'Type your message...',
    savedMsg: 'Noted! I will call or WhatsApp you shortly.',
    prompts: [
      'Rajkot to Ahmedabad fare?',
      'Dwarka – Somnath 3-day trip',
      'Hirasar Airport pickup rate?',
      'Ertiga vs Dzire rates',
    ],
  },
};

export default function AiCabAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [teaserPhase, setTeaserPhase] = useState('idle'); // 'idle' | 'typing' | 'writing' | 'done'
  const [typedCount, setTypedCount] = useState(0);
  const [selectedLang, setSelectedLang] = useState('');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'model',
      text: 'Hi! 👋 I am Rajvee from Rajvee Cab. How can I help you today?\nPlease choose your language below:',
      extracted: null,
    },
  ]);

  const savedLeadKeysRef = useRef(new Set());
  const scrollEndRef = useRef(null);

  const dismissTeaser = () => {
    setShowTeaser(false);
    try {
      window.sessionStorage.setItem(CHAT_TEASER_DISMISSED_KEY, '1');
    } catch (_) {}
  };

  useEffect(() => {
    if (isOpen || typeof window === 'undefined') return undefined;
    try {
      if (window.sessionStorage.getItem(CHAT_TEASER_DISMISSED_KEY) === '1') {
        return undefined;
      }
    } catch (_) {}

    let writeTimer = null;
    let intervalId = null;

    const popTimer = window.setTimeout(() => {
      setShowTeaser(true);
      setTeaserPhase('typing');
      setTypedCount(0);

      writeTimer = window.setTimeout(() => {
        setTeaserPhase('writing');
        let idx = 0;
        intervalId = window.setInterval(() => {
          idx += 1;
          setTypedCount(idx);
          if (idx >= TEASER_CHARS.length) {
            window.clearInterval(intervalId);
            intervalId = null;
            setTeaserPhase('done');
          }
        }, 24);
      }, 750);
    }, 1800);

    return () => {
      window.clearTimeout(popTimer);
      if (writeTimer) window.clearTimeout(writeTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && scrollEndRef.current) {
      scrollEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, loading, selectedLang]);

  const handleSelectLanguage = (langKey) => {
    const cfg = LANG_CONFIG[langKey];
    if (!cfg) return;
    setSelectedLang(langKey);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: cfg.label, extracted: null },
      { role: 'model', text: cfg.greeting, extracted: null },
    ]);
  };

  const detectLangFromInput = (txt) => {
    if (/[\u0A80-\u0AFF]/.test(txt)) return 'gu';
    if (/[\u0900-\u097F]/.test(txt)) return 'hi';
    return selectedLang || '';
  };

  const sendMessage = async (rawText) => {
    const text = String(rawText || input).trim();
    if (!text || loading) return;

    const effectiveLang = selectedLang || detectLangFromInput(text);
    if (!selectedLang && effectiveLang) {
      setSelectedLang(effectiveLang);
    }

    setInput('');
    const nextHistory = [...messages, { role: 'user', text, extracted: null }];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const apiBase = SITE_CONFIG.backendApiBase || '/api';
      const sessionId = getChatSessionId();
      const geo = getCachedUserGeo();
      const pageUrl = typeof window !== 'undefined' ? window.location.href : '';

      const res = await fetch(`${apiBase}/ai.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          sessionId,
          message: text,
          preferredLang: effectiveLang,
          userLocation: (geo && geo.locationLabel) || '',
          history: messages.slice(-8).map((m) => ({ role: m.role, text: m.text })),
          pageTitle: typeof document !== 'undefined' ? document.title : 'Rajvee Cab',
          pageUrl,
        }),
      });

      const startTime = Date.now();
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Unavailable');
      }

      // Natural human typing pause (at least ~750ms) so replies don't pop instantly like a bot
      const elapsed = Date.now() - startTime;
      if (elapsed < 750) {
        await new Promise((r) => setTimeout(r, 750 - elapsed));
      }

      const ext = json.extracted || {};
      let autoSaved = false;

      if (ext.pickup && ext.drop) {
        const cleanPhone = ext.phone && ext.phone.length >= 10 ? ext.phone.slice(-10) : '';
        const combinedDateTime = combineDateAndTime(ext.travelDate, ext.pickupTime);
        const dedupKey = `${cleanPhone || 'nophone'}|${ext.pickup}|${ext.drop}|${combinedDateTime}`;
        if (!savedLeadKeysRef.current.has(dedupKey)) {
          savedLeadKeysRef.current.add(dedupKey);
          if (cleanPhone) {
            try {
              localStorage.setItem('rajvee_user_phone', cleanPhone);
            } catch (_) {}
          }
          recordLeadToGoogleSheet({
            leadSource: 'AI Chat',
            chatSessionId: sessionId,
            tripType: ext.tripType || 'One Way',
            carType: ext.carType || 'Swift Dzire (Sedan)',
            pickup: ext.pickup,
            drop: ext.drop,
            date: combinedDateTime,
            contactNo: cleanPhone || 'AI Chat Inquiry',
            notes: ext.estimatedFare ? `Via Rajvee Chat (Est: ${ext.estimatedFare})` : 'Via Rajvee Chat',
            pageUrl,
          });
          if (cleanPhone) {
            trackLeadSubmission({
              tripType: ext.tripType || 'AI Chat Lead',
              carType: ext.carType || 'Swift Dzire',
              pickup: ext.pickup,
              drop: ext.drop,
            });
            autoSaved = true;
          }
        }
      }

      const showActionCard = Boolean(autoSaved || ext.readyToBook);
      const replyStr = json.reply || 'Please share your pickup, drop city, date, and pickup time so I can check the fare.';

      saveLocalChatLog({
        session_id: sessionId,
        lang: effectiveLang || 'auto',
        user_message: text,
        reply_message: replyStr,
        pickup: ext.pickup || '',
        drop_location: ext.drop || '',
        car_type: ext.carType || '',
        estimated_fare: ext.estimatedFare || '',
        phone: ext.phone ? ext.phone.slice(-10) : '',
        user_location: (geo && geo.locationLabel) || '',
        page_url: pageUrl,
        created_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      });

      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: replyStr,
          extracted: showActionCard && ext.pickup && ext.drop ? { ...ext, autoSaved } : null,
        },
      ]);
    } catch (_) {
      const active = getActiveSiteSettings();
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: `માફ કરજો, નેટવર્ક થોડું ધીમું છે. તમે સીધા ${active.phoneDisplay} પર Call અથવા WhatsApp કરી શકો છો!`,
          extracted: { pickup: 'Rajkot', drop: 'Gujarat Outstation', fallback: true },
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const activeSettings = getActiveSiteSettings();
  const activeLangCfg = LANG_CONFIG[selectedLang] || LANG_CONFIG.gu;

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-[76px] right-3 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-24px)]">
          {showTeaser && (
            <div className="rajvee-teaser-pop relative bg-slate-950/95 backdrop-blur-md text-white border-2 border-amber-400/85 rounded-2xl rounded-br-sm shadow-[0_14px_34px_-6px_rgba(2,6,23,0.7),0_0_20px_rgba(245,158,11,0.22)] px-3.5 py-2.5 flex items-start gap-2.5 max-w-[272px]">
              <button
                type="button"
                onClick={() => {
                  dismissTeaser();
                  setIsOpen(true);
                }}
                className="text-left text-[11.5px] font-semibold leading-snug text-slate-100 hover:text-amber-200 cursor-pointer flex-1 min-w-0"
              >
                {teaserPhase === 'typing' ? (
                  <span className="inline-flex items-center gap-1.5 py-0.5 text-amber-300 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 rajvee-typing-dot" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 rajvee-typing-dot" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 rajvee-typing-dot" style={{ animationDelay: '300ms' }} />
                    <span className="ml-1 text-[11px] text-slate-300 font-medium">Rajvee is typing...</span>
                  </span>
                ) : (
                  <span>
                    {TEASER_CHARS.slice(0, Math.min(typedCount, TEASER_PREFIX_LEN)).join('')}
                    {typedCount > TEASER_PREFIX_LEN && (
                      <span className="font-black text-amber-400">
                        {TEASER_CHARS.slice(TEASER_PREFIX_LEN, Math.min(typedCount, TEASER_NAME_END)).join('')}
                      </span>
                    )}
                    {typedCount > TEASER_NAME_END && TEASER_CHARS.slice(TEASER_NAME_END, typedCount).join('')}
                    {teaserPhase === 'writing' && (
                      <span className="inline-block w-0.5 h-3.5 bg-amber-400 align-middle ml-0.5 rajvee-caret" />
                    )}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={dismissTeaser}
                aria-label="Dismiss greeting"
                className="text-slate-400 hover:text-amber-300 text-xs font-bold px-1 -mr-1 shrink-0 cursor-pointer leading-none"
              >
                &times;
              </button>
              <span
                aria-hidden="true"
                className="absolute -bottom-[7px] right-5 w-3 h-3 bg-slate-950 border-r-2 border-b-2 border-amber-400/85 rotate-45"
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              dismissTeaser();
              setIsOpen(true);
            }}
            aria-label="Chat with Rajvee"
            className="rajvee-btn-glow flex items-center gap-2 rounded-full bg-slate-950 hover:bg-slate-900 text-white border-2 border-amber-400/80 pl-2 pr-4 py-2 transition active:scale-95 cursor-pointer"
          >
            <span className="relative w-7 h-7 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
              R
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 border-2 border-slate-950" />
              </span>
            </span>
            <span className="text-xs font-extrabold tracking-wide whitespace-nowrap">Chat with Rajvee</span>
          </button>
        </div>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-label="Chat with Rajvee — Rajvee Cab Booking Desk"
          className="fixed bottom-[72px] right-3 md:bottom-6 md:right-6 z-[60] w-[calc(100vw-24px)] max-w-[360px] h-[min(470px,calc(100dvh-96px))] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-slate-950 text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-9 h-9 rounded-full bg-amber-500 text-slate-950 font-black text-sm flex items-center justify-center shrink-0">
                R
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-black tracking-wide truncate">Rajvee • Booking Desk</div>
                <div className="text-[10px] text-emerald-400 font-semibold truncate">
                  Online • {selectedLang ? activeLangCfg.label : 'Choose Language'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <a
                href={`tel:${activeSettings.phoneE164}`}
                onClick={() => trackCallClick('rajvee_chat_header')}
                aria-label="Call Rajvee Cab"
                title="Call Now"
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
              <a
                href={formatWhatsAppBooking({ pickup: 'Rajkot', drop: 'Gujarat', tripType: 'Chat Desk' })}
                onClick={() => trackWhatsAppClick('rajvee_chat_header')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Rajvee Cab"
                title="WhatsApp"
                className="p-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
              {selectedLang && (
                <button
                  type="button"
                  onClick={() => setSelectedLang('')}
                  className="text-[10px] font-bold px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  title="Change language"
                >
                  Lang
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3 py-2 text-xs leading-relaxed whitespace-pre-line shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-slate-900 text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.extracted && (
                  <div className="mt-1.5 max-w-[88%] bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 space-y-2">
                    {msg.extracted.autoSaved && (
                      <div className="flex items-center gap-1 text-[11px] font-extrabold text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{activeLangCfg.savedMsg}</span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      <a
                        href={formatWhatsAppBooking({
                          tripType: msg.extracted.tripType || 'One Way',
                          carType: msg.extracted.carType || 'Swift Dzire (Sedan)',
                          pickup: msg.extracted.pickup || 'Rajkot',
                          drop: msg.extracted.drop || 'Ahmedabad',
                          date: msg.extracted.travelDate || 'Immediate / Today',
                          time: msg.extracted.pickupTime || '',
                          phone: msg.extracted.phone || '',
                        })}
                        onClick={() => trackWhatsAppClick('rajvee_chat_cta')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-extrabold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${activeSettings.phoneE164}`}
                        onClick={() => trackCallClick('rajvee_chat_cta')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-bold"
                      >
                        <Phone className="w-3 h-3 text-amber-400" />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Language Selector Pills (Step 1) */}
            {!selectedLang && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {(['gu', 'hi', 'en']).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleSelectLanguage(code)}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm cursor-pointer transition"
                  >
                    {LANG_CONFIG[code].label}
                  </button>
                ))}
              </div>
            )}

            {/* Quick Route Prompts after Language Selected */}
            {selectedLang && messages.length <= 3 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeLangCfg.prompts.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-[11px] font-bold text-slate-700 cursor-pointer transition text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex items-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3 py-2 text-xs text-slate-500 font-semibold">
                  {activeLangCfg.typing}
                </div>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="border-t border-slate-200 bg-white p-2.5 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={selectedLang ? activeLangCfg.placeholder : 'Say Hi or choose a language above...'}
              className="flex-1 min-w-0 w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 focus:border-amber-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
