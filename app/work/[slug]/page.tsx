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
          </div>

          <aside className="space-y-6 rounded-3xl border border-slate/10 bg-paper/95 p-8">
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
