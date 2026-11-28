import React from 'react';
import { Mail, CalendarDays } from 'lucide-react';
import { CONTACT_EMAIL, BOOKING_URL } from '@/lib/siteConfig.js';

// Shown in place of a web form while FORMS_ENABLED is false.
const FormFallback = ({ title = 'Get in touch', intro, subject = 'Website inquiry', bodyHint, dark = false }) => {
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${bodyHint ? `&body=${encodeURIComponent(bodyHint)}` : ''}`;
  const text = dark ? 'text-white' : 'text-[#0F1820]';
  const sub = dark ? 'text-white/70' : 'text-[#0F1820]/70';
  return (
    <div className="space-y-5">
      <h3 className={`serif-heading text-2xl ${text}`}>{title}</h3>
      {intro && <p className={`text-base leading-relaxed ${sub}`}>{intro}</p>}
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={mailto}
          className="inline-flex items-center justify-center gap-2 bg-[#0F1820] text-white text-sm font-medium px-6 py-3 rounded-full hover:opacity-85 transition-opacity"
        >
          <Mail className="w-4 h-4" /> Email {CONTACT_EMAIL}
        </a>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-[#477956] text-[#477956] text-sm font-medium px-6 py-3 rounded-full hover:bg-[#477956] hover:text-white transition-colors"
        >
          <CalendarDays className="w-4 h-4" /> Book a Clarity Call
        </a>
      </div>
      <p className={`text-sm ${sub}`}>Or call (216) 550-4689.</p>
    </div>
  );
};

export default FormFallback;
