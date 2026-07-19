import Link from 'next/link';
import { SectionContainer } from '@/components/SectionContainer';
import { projects } from '@/content/projects/projects';

export default function WorkPage() {
  return (
    <SectionContainer>
      <div className="space-y-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-signal">Work</p>
          <h1 className="mt-4 text-4xl font-semibold text-paper-text sm:text-5xl">Portfolio case studies</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Real production systems built with Laravel, PHP, React, and workflow automation.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group rounded-3xl border border-slate/10 bg-ink/5 p-6 transition hover:border-signal/70 hover:bg-ink/10"
            >
              <p className="text-sm uppercase tracking-[0.28em] text-signal">{project.year}</p>
              <h2 className="mt-4 text-xl font-semibold text-paper-text">{project.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">{project.problem}</p>
            </Link>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
