import React from 'react';
import { CalendarPlus, MessageCircle } from 'lucide-react';

/**
 * Iconic dual floating quick-action buttons on the lower-left edge,
 * directly inspired by the reference interface (WhatsApp + Appointment).
 */
export default function FloatingActions({ onOpenAppointment, onNotify }) {
  return (
    <div className="fixed right-3 sm:right-5 bottom-5 sm:bottom-6 z-40 flex flex-col gap-2.5">
      <button
        type="button"
        onClick={() =>
          onNotify({
            type: 'info',
            title: 'WhatsApp Quick Connect (Demo)',
            message:
              'Connect Sukhibhava Hospital’s official WhatsApp number here prior to live launch.',
          })
        }
        aria-label="WhatsApp inquiry preview"
        title="WhatsApp Preview"
        className="group flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-brand-whatsapp text-white shadow-lg ring-2 ring-white transition-all duration-200 hover:scale-105 hover:shadow-xl"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>

      <button
        type="button"
        onClick={onOpenAppointment}
        aria-label="Quick appointment request"
        title="Book Appointment"
        className="group flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-brand-blue text-white shadow-lg ring-2 ring-white transition-all duration-200 hover:scale-105 hover:bg-brand-teal hover:shadow-xl"
      >
        <CalendarPlus className="h-5 w-5" />
      </button>
    </div>
  );
}
