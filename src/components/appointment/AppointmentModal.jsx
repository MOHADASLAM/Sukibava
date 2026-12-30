import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, X } from 'lucide-react';
import AppointmentForm from './AppointmentForm';

export default function AppointmentModal({
  open,
  onClose,
  preselectedDoctor,
  onNotify,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-navy-dark/70 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book an Appointment"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-brand-sky-border"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-brand-navy px-6 py-5 text-white rounded-t-3xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal text-white">
                  <CalendarPlus className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold leading-tight">
                    Book an Appointment
                  </h2>
                  <p className="text-xs text-slate-300">
                    Sukhibhava Hospital • Interactive Demo Request
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close appointment dialog"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-teal transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <AppointmentForm
                compact
                preselectedDoctor={preselectedDoctor}
                onNotify={onNotify}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
