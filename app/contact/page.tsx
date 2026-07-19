import { Metadata } from 'next';
import { SectionContainer } from '@/components/SectionContainer';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact | Saad Zaib',
  description: 'Get in touch to discuss your next web application or automation project.',
};

export default function ContactPage() {
  return (
    <SectionContainer>
      <div className="grid gap-16 lg:grid-cols-[0.8fr_1fr] lg:items-start">
        <div className="max-w-xl">
          <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">Contact</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">Work with me</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate sm:text-xl">
            Reach out to discuss your web application or automation project.
          </p>
          
          <div className="mt-12 space-y-8 rounded-[2rem] border border-slate-800 bg-white/[0.02] p-8 shadow-sm">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate font-semibold">Email</p>
              <a href="mailto:saadzaib1123@gmail.com" className="mt-2 block text-lg font-medium text-paper-text transition hover:text-signal">
                saadzaib1123@gmail.com
              </a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate font-semibold">Phone</p>
              <a href="tel:+923041589576" className="mt-2 block text-lg font-medium text-paper-text transition hover:text-signal">
                +92 3041589576
              </a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate font-semibold">Location</p>
              <p className="mt-2 text-lg font-medium text-paper-text">Jauharabad, Pakistan</p>
            </div>
          </div>
        </div>
        
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 shadow-[0_32px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl ring-1 ring-white/10 sm:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(18,179,166,0.15),transparent_60%)]"></div>
          <div className="relative z-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
