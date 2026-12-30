import React from 'react';
import { Clock, Mail } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';

function SocialIcon({ type }) {
  if (type === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3H10v8h3.5Z" />
      </svg>
    );
  }
  if (type === 'x') {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function TopBar() {
  return (
    <div className="bg-brand-navy text-white text-xs sm:text-[13px] border-b border-white/10">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 py-2">
        {/* Left: Working Hours & Email (matches reference layout; compact on small phones) */}
        <div className="flex items-center gap-x-4 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-slate-100 font-medium whitespace-nowrap">
            <Clock className="h-3.5 w-3.5 text-brand-teal shrink-0" />
            <span className="sm:hidden">24 Hours / 7 Days</span>
            <span className="hidden sm:inline">{HOSPITAL_INFO.hours}</span>
          </span>
          <span className="hidden md:inline-block h-3.5 w-px bg-white/25" aria-hidden="true" />
          <a
            href={HOSPITAL_INFO.emailHref}
            className="hidden md:inline-flex items-center gap-1.5 text-slate-100 hover:text-brand-teal transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-brand-teal shrink-0" />
            <span>Email: {HOSPITAL_INFO.email}</span>
          </a>
        </div>

        {/* Right: Social icons */}
        <div className="flex items-center gap-3">
          <span className="hidden md:inline-block rounded bg-brand-teal/20 border border-brand-teal/35 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-teal">
            Demo Preview
          </span>
          <div className="flex items-center gap-2.5">
            {HOSPITAL_INFO.social.map((item) => (
              <a
                key={item.key}
                href={item.href}
                aria-label={item.label}
                className="flex h-6 w-6 items-center justify-center rounded-full text-slate-200 hover:bg-white/10 hover:text-brand-teal transition-colors"
              >
                <SocialIcon type={item.key} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
