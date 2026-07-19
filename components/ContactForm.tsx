'use client';

import { useState } from 'react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Custom Web App Development',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      setStatus('success');
      setFormData({ name: '', email: '', topic: 'Custom Web App Development', message: '' });
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (status === 'success') {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-3xl border border-signal/20 bg-gradient-to-b from-signal/5 to-transparent p-10 text-center animate-fade-in-up">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-signal/10 text-signal shadow-[0_0_30px_rgba(18,179,166,0.2)]">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-paper-text">Message sent</h3>
        <p className="mt-3 max-w-sm text-lg leading-relaxed text-slate">
          Thanks for reaching out! I've received your inquiry and will get back to you shortly.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-8 rounded-full border border-slate-700 bg-white/5 px-6 py-2 text-sm font-semibold text-paper-text transition-all hover:border-signal hover:text-signal shadow-sm"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClasses = "w-full rounded-2xl border border-slate-700 bg-ink/50 px-5 py-4 text-paper-text placeholder-slate-500 transition-all duration-300 focus:border-signal focus:bg-ink focus:outline-none focus:ring-4 focus:ring-signal/10 hover:border-slate-500 hover:bg-ink/70 shadow-inner";
  const labelClasses = "mb-2 block text-xs font-bold uppercase tracking-widest text-slate group-focus-within:text-signal transition-colors";

  return (
    <form onSubmit={handleSubmit} className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="group">
          <label htmlFor="name" className={labelClasses}>Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            className={inputClasses}
            placeholder="Jane Doe"
          />
        </div>
        <div className="group">
          <label htmlFor="email" className={labelClasses}>Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className={inputClasses}
            placeholder="jane@example.com"
          />
        </div>
      </div>

      <div className="group">
        <label htmlFor="topic" className={labelClasses}>What do you need help with?</label>
        <select
          id="topic"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          className={`${inputClasses} appearance-none cursor-pointer`}
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%234B5563'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: 'right 1.25rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em', paddingRight: '3rem' }}
        >
          <option value="Custom Web App Development" className="bg-ink text-paper-text">Custom Web App Development</option>
          <option value="Business Process Automation" className="bg-ink text-paper-text">Business Process Automation</option>
          <option value="Combined Offer" className="bg-ink text-paper-text">Combined Offer (App + Automation)</option>
          <option value="Other" className="bg-ink text-paper-text">Other</option>
        </select>
      </div>

      <div className="group">
        <label htmlFor="message" className={labelClasses}>Project Details</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClasses} resize-none`}
          placeholder="Tell me a bit about your goals, timeline, and what you're looking to build..."
        />
      </div>

      {status === 'error' && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-sm leading-relaxed text-red-400">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="group relative mt-2 inline-flex items-center justify-center overflow-hidden rounded-full bg-signal px-8 py-4 text-base font-semibold text-ink transition-all hover:bg-[#0f9f8d] disabled:opacity-50 sm:w-auto sm:self-start shadow-[0_8px_16px_rgba(18,179,166,0.2)] hover:shadow-[0_8px_24px_rgba(18,179,166,0.3)] hover:-translate-y-0.5"
      >
        <span className="relative z-10 flex items-center gap-2">
          {status === 'loading' ? (
            <>
              Sending
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </>
          ) : (
            <>
              Send Inquiry
              <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </span>
      </button>
    </form>
  );
}
