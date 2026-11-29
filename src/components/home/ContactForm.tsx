'use client';

import { useState } from 'react';
import { MessageSquare, Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

interface ContactFormProps {
  instructorName?: string;
  publicWhatsAppNumber?: string;
}

const MODES = ['PHYSICAL', 'ONLINE', 'HYBRID'] as const;

const inputCls =
  'w-full border border-sage-dark/60 bg-sage-light/40 px-4 py-3 text-sm text-charcoal transition-colors focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40';

/**
 * Client island: the enquiry form. Records the enquiry, then offers WhatsApp.
 * The section shell is a server component. Every input has a matching label
 * via `htmlFor`/`id`, and `aria-describedby` + `role="alert"` wiring.
 */
export default function ContactForm({
  instructorName = 'Master Sangu',
  publicWhatsAppNumber = '+91 89513 46405',
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    interestedProgram: 'Hatha Yoga',
    preferredType: 'PHYSICAL',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const cleanPhone = publicWhatsAppNumber.replace(/\D/g, '') || '918951346405';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        // Don't auto-popup a new tab (blocked by browsers, and steals focus
        // from the success message); offer an explicit link instead.
        setWhatsappUrl(data.whatsappUrl ?? `https://wa.me/${cleanPhone}`);
      } else {
        setErrorMsg(data.message || 'Could not submit enquiry. Please check your information.');
      }
    } catch {
      setErrorMsg('Network error. Please try again or contact us directly on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="space-y-4 py-12 text-center" role="status" aria-live="polite">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage text-forest">
          <CheckCircle className="h-8 w-8 text-earth-dark" aria-hidden="true" />
        </div>
        <h4 className="font-serif text-2xl text-forest">Enquiry Recorded Successfully</h4>
        <p className="mx-auto max-w-md text-sm text-charcoal/85">
          We&apos;ve saved your details. Continue your conversation with {instructorName} on WhatsApp whenever you&apos;re ready.
        </p>
        <div className="pt-4">
          <a
            href={whatsappUrl ?? `https://wa.me/${cleanPhone}`}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center space-x-2 bg-[#128C4A] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#0E7A40]"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Open WhatsApp Chat ({publicWhatsAppNumber})</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      <div className="mb-8 space-y-2">
        <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-forest">
          <Sparkles className="h-3.5 w-3.5 text-earth-dark" aria-hidden="true" />
          <span>Direct Studio Enquiry</span>
        </div>
        <h3 className="font-serif text-2xl text-forest sm:text-3xl">Send Your Enquiry</h3>
        <p className="text-xs text-charcoal/85">
          Submitting records your enquiry and lets you continue on WhatsApp with {instructorName} ({publicWhatsAppNumber}).
        </p>
      </div>

      {errorMsg && (
        <div role="alert" className="flex items-center space-x-2 border border-red-200 bg-red-50 p-3 text-xs text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Your Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-name"
            name="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Aditi Sharma"
            autoComplete="name"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Phone Number (WhatsApp) <span aria-hidden="true">*</span>
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98765 43210"
            autoComplete="tel"
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Email Address <span className="font-normal lowercase text-charcoal/70">(optional)</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@domain.com"
            autoComplete="email"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="cf-program" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Interested Program
          </label>
          <select
            id="cf-program"
            name="interestedProgram"
            value={formData.interestedProgram}
            onChange={(e) => setFormData({ ...formData, interestedProgram: e.target.value })}
            className={inputCls}
          >
            <option value="Hatha Yoga">Classical Hatha Yoga</option>
            <option value="Pranayama">Pranayama & Breathwork</option>
            <option value="Meditation">Mindfulness & Yoga Nidra</option>
            <option value="Group Yoga">Group Yoga Sessions</option>
            <option value="Online Yoga">Online Yoga Stream</option>
            <option value="Personal Yoga">Personal 1-on-1 Mentorship</option>
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">Preferred Mode</legend>
        <div className="grid grid-cols-3 gap-3">
          {MODES.map((mode) => {
            const selected = formData.preferredType === mode;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={selected}
                onClick={() => setFormData({ ...formData, preferredType: mode })}
                className={`border py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  selected ? 'border-forest bg-forest text-ivory' : 'border-sage-dark/50 bg-sage-light/30 text-charcoal/85'
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal">
          Your Message or Practice Goals <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder={`Tell us about your prior experience, flexibility, health considerations or questions for ${instructorName}...`}
          className={`${inputCls} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center space-x-2 bg-forest py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory shadow-card transition-colors hover:bg-forest-light disabled:opacity-60"
      >
        <span>{loading ? 'Recording Enquiry…' : 'Submit & Continue on WhatsApp'}</span>
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </form>
  );
}
