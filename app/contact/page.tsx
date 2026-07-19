import { SectionContainer } from '@/components/SectionContainer';
import { ContactForm } from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <SectionContainer>
      <div className="grid gap-16 lg:grid-cols-[0.8fr_1fr] lg:items-start">
        <div className="max-w-xl">
          <p className="text-sm uppercase tracking-[0.35em] text-signal">Contact</p>
          <h1 className="mt-4 text-4xl font-semibold text-paper-text sm:text-5xl">Work with me</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Reach out to discuss your web application or automation project.
          </p>
          
          <div className="mt-12 space-y-6 rounded-3xl border border-slate/10 bg-ink/5 p-8">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate">Email</p>
              <a href="mailto:saadzaib1123@gmail.com" className="mt-2 block text-lg font-semibold text-paper-text transition hover:text-signal">
                saadzaib1123@gmail.com
              </a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate">Phone</p>
              <a href="tel:+923041589576" className="mt-2 block text-lg font-semibold text-paper-text transition hover:text-signal">
                +92 3041589576
              </a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate">Location</p>
              <p className="mt-2 text-lg font-semibold text-paper-text">Jauharabad, Pakistan</p>
            </div>
          </div>
        </div>
        
        <div className="rounded-[2rem] border border-slate/10 bg-paper/95 p-8 shadow-[0_32px_80px_rgba(0,0,0,0.18)] backdrop-blur-md sm:p-10">
          <ContactForm />
        </div>
      </div>
    </SectionContainer>
  );
}
