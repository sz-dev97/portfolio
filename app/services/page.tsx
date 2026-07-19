import { Metadata } from 'next';
import { SectionContainer } from '@/components/SectionContainer';

export const metadata: Metadata = {
  title: 'Services | Saad Zaib',
  description: 'Custom web app development and business process automation services.',
};

const services = [
  {
    title: 'Custom Web App Development',
    description: 'Production-grade Laravel, PHP, React, and Next.js applications built for real business needs.',
    note: 'Best for platforms, admin systems, and API-driven projects.',
  },
  {
    title: 'Business Process Automation',
    description: 'n8n-based workflows that connect CRM, email, forms, spreadsheets, and AI tools.',
    note: 'Ideal for reducing manual handoffs and repeated tasks.',
  },
  {
    title: 'Combined Offer',
    description: 'Custom web applications built with automation and AI workflows integrated from day one.',
    note: 'For clients who want apps that work smarter as soon as they launch.',
  },
];

export default function ServicesPage() {
  return (
    <SectionContainer>
      <div className="space-y-8 animate-fade-in-up">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">Services</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">What I build</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300 sm:text-xl">
            Production-grade applications and automation workflows designed to reduce manual work and scale your business.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="group relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-white/[0.02] p-8 transition-all hover:-translate-y-1 hover:border-signal/50 hover:bg-white/[0.04] shadow-lg">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(18,179,166,0.08),transparent_50%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative z-10">
                <p className="text-xs uppercase tracking-[0.28em] text-signal font-semibold">{service.title}</p>
                <p className="mt-6 font-display text-xl font-semibold text-paper-text">{service.description}</p>
                <p className="mt-4 text-base leading-relaxed text-slate-400">{service.note}</p>
                <a href="/contact" className="mt-8 inline-flex items-center text-sm font-semibold text-signal transition group-hover:text-white">
                  Contact for this service <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
