import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, CheckCircle2, Clock, Globe, GraduationCap, X } from 'lucide-react';
import PillButton from './PillButton';

export default function DoctorModal({ doctor, onClose, onBook }) {
  useEffect(() => {
    if (!doctor) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [doctor, onClose]);

  return (
    <AnimatePresence>
      {doctor && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-brand-navy-dark/70 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${doctor.name} profile`}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-brand-sky-border max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-navy shadow hover:bg-brand-teal hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid sm:grid-cols-5">
              <div className="sm:col-span-2 bg-brand-sky flex flex-col justify-end relative overflow-hidden min-h-[240px]">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-full w-full object-cover object-top"
                />
                {doctor.isDemo && (
                  <span className="absolute top-4 left-4 rounded-md bg-brand-teal px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                    Demo Profile
                  </span>
                )}
              </div>

              <div className="sm:col-span-3 p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal">
                  {doctor.specialization}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-brand-blue">
                  {doctor.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-brand-ink">
                  <GraduationCap className="h-4 w-4 text-brand-teal shrink-0" />
                  {doctor.qualification}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 rounded-2xl bg-brand-sky-soft p-3.5 text-sm text-brand-muted">
                  <div className="flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4 text-brand-blue shrink-0" />
                    <span>Experience: {doctor.experience}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-brand-blue shrink-0" />
                    <span>{doctor.availability}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-brand-blue shrink-0" />
                    <span>Languages: {doctor.languages}</span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-brand-muted">{doctor.bio}</p>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-navy mb-2">
                    Sample Consultation Areas
                  </p>
                  <ul className="space-y-1.5">
                    {doctor.focusAreas.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-brand-ink">
                        <CheckCircle2 className="h-4 w-4 text-brand-teal shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <PillButton
                    onClick={() => {
                      onClose();
                      onBook(doctor);
                    }}
                  >
                    Request Appointment
                  </PillButton>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full px-4 py-2.5 text-sm font-medium text-brand-muted hover:text-brand-navy transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
