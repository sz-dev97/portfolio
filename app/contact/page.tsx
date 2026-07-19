import { SectionContainer } from '@/components/SectionContainer';

export default function ContactPage() {
  return (
    <SectionContainer>
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.35em] text-signal">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold text-paper-text sm:text-5xl">Work with me</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Reach out to discuss your web application or automation project.
        </p>
      </div>
    </SectionContainer>
  );
}
