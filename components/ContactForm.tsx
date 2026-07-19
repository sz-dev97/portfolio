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
      <div className="rounded-3xl border border-signal/30 bg-signal/10 p-8 text-center backdrop-blur-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-signal text-ink">✓</div>
        <h3 className="mt-4 text-2xl font-semibold text-paper-text">Message sent</h3>
        <p className="mt-2 text-slate-300">Thanks for reaching out! I'll get back to you shortly.</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-semibold text-signal hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-semibold text-slate-700">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate/20 bg-ink/5 px-4 py-3 text-ink placeholder-slate-500 focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
            placeholder="Jane Doe"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate/20 bg-ink/5 px-4 py-3 text-ink placeholder-slate-500 focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
            placeholder="jane@example.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="topic" className="text-sm font-semibold text-slate-700">What do you need help with?</label>
        <select
          id="topic"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate/20 bg-ink/5 px-4 py-3 text-ink focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
        >
          <option value="Custom Web App Development">Custom Web App Development</option>
          <option value="Business Process Automation">Business Process Automation</option>
          <option value="Combined Offer">Combined Offer (App + Automation)</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="w-full resize-none rounded-xl border border-slate/20 bg-ink/5 px-4 py-3 text-ink placeholder-slate-500 focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal"
          placeholder="Tell me about your project..."
        />
      </div>

      {status === 'error' && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex w-full items-center justify-center rounded-xl bg-signal px-6 py-4 text-base font-semibold text-ink transition hover:bg-[#0f9f8d] disabled:opacity-50 sm:w-auto sm:self-start"
      >
        {status === 'loading' ? 'Sending...' : 'Send message'}
      </button>
    </form>
  );
}
