import { Metadata } from 'next';
import Link from 'next/link';
import { SectionContainer } from '@/components/SectionContainer';
import { projects } from '@/content/projects/projects';

export const metadata: Metadata = {
  title: 'Work & Case Studies | Saad Zaib',
  description: 'Portfolio of production systems built with Laravel, PHP, React, and workflow automation.',
};

export default function WorkPage() {
  return (
    <SectionContainer>
      <div className="space-y-8 animate-fade-in-up">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">Work</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">Portfolio case studies</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300 sm:text-xl">
            Real production systems built with Laravel, PHP, React, and workflow automation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-slate-800 bg-white/[0.02] p-8 transition-all hover:-translate-y-1 hover:border-signal/50 hover:bg-white/[0.04] shadow-lg"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(18,179,166,0.1),transparent_50%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.28em] text-signal font-semibold">{project.year}</p>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-signal text-ink opacity-0 transition-all duration-300 group-hover:opacity-100 shadow-[0_0_15px_rgba(18,179,166,0.4)]">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold text-paper-text group-hover:text-signal transition-colors">{project.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300 line-clamp-3">{project.problem}</p>
              </div>
              <div className="relative z-10 mt-8 flex flex-wrap gap-2">
                {project.techUsed.slice(0, 3).map((tech) => (
                  <span key={tech} className="rounded-full border border-slate-700 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
