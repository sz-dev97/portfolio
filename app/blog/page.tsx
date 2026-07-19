import { SectionContainer } from '@/components/SectionContainer';

export default function BlogPage() {
  return (
    <SectionContainer>
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.35em] text-signal">Blog</p>
        <h1 className="mt-4 text-4xl font-semibold text-paper-text sm:text-5xl">Insights and updates</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Notes on building modern apps, automation workflows, and practical engineering for real business systems.
        </p>
      </div>
    </SectionContainer>
  );
}
