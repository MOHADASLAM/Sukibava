/**
 * API Client Layer — Ready for future Node.js / Express / MongoDB integration.
 *
 * Currently runs in DEMO_MODE so the client presentation works smoothly
 * without any live backend server. When deploying with the backend API:
 *   1. Set VITE_API_BASE_URL in .env
 *   2. Replace the simulated promise handlers with real fetch() calls.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
export const IS_DEMO_MODE = !API_BASE_URL;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function submitAppointmentRequest(payload) {
  if (IS_DEMO_MODE) {
    await wait(900);
    return {
      ok: true,
      mode: 'demo',
      referenceId: `DEMO-${Date.now().toString().slice(-6)}`,
      message:
        'Demo preview only: this appointment request was validated on the frontend and has NOT been transmitted to hospital staff.',
      submittedAt: new Date().toISOString(),
      data: payload,
    };
  }

  const response = await fetch(`${API_BASE_URL}/api/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Unable to submit appointment request. Please try again.');
  }

  return response.json();
}

export async function submitContactInquiry(payload) {
  if (IS_DEMO_MODE) {
    await wait(800);
    return {
      ok: true,
      mode: 'demo',
      referenceId: `INQ-${Date.now().toString().slice(-6)}`,
      message:
        'Demo preview only: your inquiry was validated locally and has NOT been sent to an email inbox or hospital desk.',
      submittedAt: new Date().toISOString(),
      data: payload,
    };
  }

  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Unable to send your message. Please try again.');
  }

  return response.json();
}
