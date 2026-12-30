import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Loader2 } from 'lucide-react';
import { DOCTORS, SPECIALTIES } from '../../data/hospitalData';
import { submitAppointmentRequest } from '../../utils/apiClient';
import PillButton from '../ui/PillButton';

const INITIAL_FORM = {
  patientName: '',
  phone: '',
  email: '',
  department: SPECIALTIES[0].name,
  doctor: DOCTORS[0].name,
  preferredDate: '',
  preferredTime: 'Morning (09:00 AM – 12:00 PM)',
  message: '',
};

const TIME_SLOTS = [
  'Morning (09:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 04:00 PM)',
  'Evening (04:00 PM – 08:00 PM)',
];

export default function AppointmentForm({
  preselectedDoctor = null,
  onSuccess,
  onNotify,
  compact = false,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (preselectedDoctor) {
      setForm((prev) => ({
        ...prev,
        department: preselectedDoctor.specialization,
        doctor: preselectedDoctor.name,
      }));
    }
  }, [preselectedDoctor]);

  const validate = () => {
    const next = {};
    if (!form.patientName.trim() || form.patientName.trim().length < 2) {
      next.patientName = 'Please enter the patient’s full name.';
    }
    const cleanPhone = form.phone.replace(/[^\d]/g, '');
    if (cleanPhone.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.department) {
      next.department = 'Please select a department.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please choose a preferred date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      onNotify?.({
        type: 'error',
        title: 'Check Form Fields',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitAppointmentRequest(form);
      setReceipt(result);
      onNotify?.({
        type: 'success',
        title: 'Demo Request Validated',
        message: `Preview reference ${result.referenceId} generated (not sent to staff).`,
      });
      onSuccess?.(result);
    } catch (err) {
      onNotify?.({
        type: 'error',
        title: 'Submission Error',
        message: err.message || 'Unable to process request.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="rounded-2xl bg-brand-teal-soft border border-brand-teal/40 p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-teal text-white mb-4 shadow-md">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="font-display text-2xl font-bold text-brand-navy">
          Appointment Request Previewed
        </h3>
        <p className="mt-2 text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
          {receipt.message}
        </p>

        <div className="mt-5 mx-auto max-w-md rounded-xl bg-white border border-brand-sky-border p-4 text-left text-sm space-y-1.5">
          <div className="flex justify-between gap-2">
            <span className="text-brand-muted">Demo Ref:</span>
            <span className="font-semibold text-brand-blue">{receipt.referenceId}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-brand-muted">Patient:</span>
            <span className="font-medium text-brand-ink">{receipt.data.patientName}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-brand-muted">Department:</span>
            <span className="font-medium text-brand-ink">{receipt.data.department}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-brand-muted">Doctor:</span>
            <span className="font-medium text-brand-ink">{receipt.data.doctor}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-brand-muted">Preferred Slot:</span>
            <span className="font-medium text-brand-ink">
              {receipt.data.preferredDate} • {receipt.data.preferredTime.split(' ')[0]}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setReceipt(null);
            setForm(INITIAL_FORM);
          }}
          className="mt-6 rounded-full bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy transition-colors"
        >
          Submit Another Demo Request
        </button>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  const fieldBase = (hasError) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm text-brand-ink bg-white transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-300 focus:border-brand-blue focus:ring-brand-blue/15'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-xl bg-brand-sky border border-brand-sky-border px-3.5 py-2.5 text-xs text-brand-navy">
        <Info className="h-4 w-4 text-brand-teal-dark shrink-0 mt-0.5" />
        <span>
          <strong>Frontend Demo Flow:</strong> Validated locally for presentation. Connect Node.js,
          Express & MongoDB backend before accepting real patient bookings.
        </span>
      </div>

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
            Patient Name *
          </label>
          <input
            type="text"
            name="patientName"
            value={form.patientName}
            onChange={handleChange}
            placeholder="e.g., Ramesh Kumar"
            className={fieldBase(errors.patientName)}
          />
          {errors.patientName && (
            <p className="mt-1 text-xs text-red-600">{errors.patientName}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g., 9876543210"
            className={fieldBase(errors.phone)}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
            Email (Optional)
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="patient@example.com"
            className={fieldBase(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
            Department *
          </label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            className={fieldBase(errors.department)}
          >
            {SPECIALTIES.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="mt-1 text-xs text-red-600">{errors.department}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
            Preferred Doctor
          </label>
          <select
            name="doctor"
            value={form.doctor}
            onChange={handleChange}
            className={fieldBase(false)}
          >
            <option value="Any Available Specialist">Any Available Specialist</option>
            {DOCTORS.map((doc) => (
              <option key={doc.id} value={doc.name}>
                {doc.name} ({doc.specialization})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
            Preferred Date *
          </label>
          <input
            type="date"
            name="preferredDate"
            min={today}
            value={form.preferredDate}
            onChange={handleChange}
            className={fieldBase(errors.preferredDate)}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
          Preferred Time Slot
        </label>
        <div className="grid sm:grid-cols-3 gap-2">
          {TIME_SLOTS.map((slot) => {
            const active = form.preferredTime === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, preferredTime: slot }))}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-brand-teal bg-brand-teal-soft text-brand-navy ring-1 ring-brand-teal'
                    : 'border-slate-200 bg-white text-brand-muted hover:border-brand-blue/40'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
          Additional Message
        </label>
        <textarea
          name="message"
          rows={compact ? 2 : 3}
          value={form.message}
          onChange={handleChange}
          placeholder="Briefly describe symptoms or consultation preference (optional)"
          className={fieldBase(false)}
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <PillButton type="submit" disabled={submitting}>
          {submitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing Demo...
            </span>
          ) : (
            'Confirm Demo Request'
          )}
        </PillButton>
        <span className="text-xs text-brand-muted">
          No real booking is sent in demo mode.
        </span>
      </div>
    </form>
  );
}
