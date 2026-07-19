import { SectionContainer } from '@/components/SectionContainer';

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
      <div className="space-y-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-signal">Services</p>
          <h1 className="mt-4 text-4xl font-semibold text-paper-text sm:text-5xl">What I build</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Production-grade applications and automation workflows designed to reduce manual work and scale your business.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="group rounded-3xl border border-slate/10 bg-ink/5 p-8 transition hover:border-signal/70 hover:bg-ink/10">
              <p className="text-sm uppercase tracking-[0.28em] text-signal">{service.title}</p>
              <p className="mt-4 text-lg font-semibold text-paper-text">{service.description}</p>
              <p className="mt-4 text-sm leading-7 text-slate-300">{service.note}</p>
              <a href="/contact" className="mt-6 inline-flex text-sm font-semibold text-signal transition group-hover:text-white">
                Contact for this service →
              </a>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
