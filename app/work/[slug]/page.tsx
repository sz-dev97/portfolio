import { notFound } from 'next/navigation';
import { getProjectBySlug, projects } from '@/content/projects/projects';
import { SectionContainer } from '@/components/SectionContainer';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  return (
    <SectionContainer>
      <div className="space-y-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-signal">{project.year}</p>
          <h1 className="mt-4 text-4xl font-semibold text-paper-text sm:text-5xl">{project.title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">{project.client}</p>
          
          {project.liveUrl && (
            <div className="mt-8">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-signal px-8 py-3.5 text-sm font-semibold text-ink transition hover:bg-[#0f9f8d] shadow-[0_0_20px_rgba(18,179,166,0.2)] hover:shadow-[0_0_30px_rgba(18,179,166,0.4)]"
              >
                View Live Project
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-8 rounded-3xl border border-slate/10 bg-ink/5 p-8">
            <section>
              <h2 className="text-2xl font-semibold text-paper-text">Problem</h2>
              <p className="mt-4 text-base leading-7 text-slate-300">{project.problem}</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-paper-text">Solution</h2>
              <p className="mt-4 text-base leading-7 text-slate-300">{project.solution}</p>
            </section>

            {project.features && project.features.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-paper-text">Key Features</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-slate-300 marker:text-signal">
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-6 rounded-3xl border border-slate/10 bg-paper/95 p-8">
            {project.developmentTime && (
              <div>
                <h3 className="text-xl font-semibold text-ink">Timeline</h3>
                <p className="mt-3 text-base font-medium text-slate-700">{project.developmentTime}</p>
              </div>
            )}

            <div>
              <h3 className="text-xl font-semibold text-ink">Tech used</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.techUsed.map((tech) => (
                  <span key={tech} className="rounded-full border border-slate/20 bg-ink/5 px-3 py-2 text-sm text-ink">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-ink">Outcome</h3>
              <p className="mt-4 text-base leading-7 text-slate-700">{project.outcome}</p>
            </div>
          </aside>
        </div>
      </div>
    </SectionContainer>
  );
}
