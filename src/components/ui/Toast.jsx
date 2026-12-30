import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  return (
    <div
      className="fixed bottom-5 left-4 sm:left-5 z-[90] flex flex-col gap-2 max-w-sm w-[calc(100vw-5rem)] sm:w-[calc(100vw-2.5rem)] pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-card-hover backdrop-blur-md ${
              toast.type === 'error'
                ? 'bg-red-50/95 border-red-200 text-red-900'
                : toast.type === 'info'
                  ? 'bg-brand-navy/95 border-brand-blue text-white'
                  : 'bg-white/95 border-brand-teal/40 text-brand-ink'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
            ) : toast.type === 'info' ? (
              <Info className="h-5 w-5 shrink-0 text-brand-teal mt-0.5" />
            ) : (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-teal mt-0.5" />
            )}
            <div className="flex-1 text-sm leading-snug">
              {toast.title && <p className="font-semibold mb-0.5">{toast.title}</p>}
              <p className={toast.type === 'info' ? 'text-slate-200' : 'text-brand-muted'}>
                {toast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="shrink-0 rounded-lg p-1 opacity-70 hover:opacity-100 transition-opacity"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
