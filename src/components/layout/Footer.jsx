import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Mail, MapPin, Phone } from 'lucide-react';
import HospitalLogo from '../ui/HospitalLogo';
import { HOSPITAL_INFO, NAV_LINKS, SPECIALTIES } from '../../data/hospitalData';

export default function Footer({ onOpenAppointment }) {
  return (
    <footer className="bg-brand-navy text-white relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-teal via-brand-blue-light to-brand-teal" />
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <HospitalLogo light />
            <p className="text-sm leading-relaxed text-slate-300">
              Client presentation demo showcasing a modern, trustworthy digital identity for{' '}
              <span className="text-white font-medium">Sukhibhava Hospital, Nizamabad Branch</span>.
              Replace placeholder details with verified hospital records prior to launch.
            </p>
            <button
              type="button"
              onClick={onOpenAppointment}
              className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-teal-dark transition-colors"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Demo Appointment</span>
            </button>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-teal mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-slate-300 hover:text-white hover:pl-1 transition-all"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/appointment"
                  className="text-slate-300 hover:text-white hover:pl-1 transition-all"
                >
                  Appointment Request
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-teal mb-4">
              Medical Specialties
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SPECIALTIES.slice(0, 6).map((dept) => (
                <li key={dept.id}>
                  <Link
                    to={`/specialties?dept=${dept.id}`}
                    className="text-slate-300 hover:text-white hover:pl-1 transition-all"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Details */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-teal mb-4">
              Contact & Location
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-teal shrink-0 mt-0.5" />
                <span>{HOSPITAL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-teal shrink-0" />
                <a href={HOSPITAL_INFO.phoneHref} className="hover:text-white transition-colors">
                  {HOSPITAL_INFO.phoneDisplay} (Placeholder)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-teal shrink-0" />
                <a href={HOSPITAL_INFO.emailHref} className="hover:text-white transition-colors break-all">
                  {HOSPITAL_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-brand-teal shrink-0" />
                <span>{HOSPITAL_INFO.hoursShort}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {HOSPITAL_INFO.fullName}, {HOSPITAL_INFO.locationShort}.
            All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Client Presentation Demo • Sample content marked for replacement before production launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
