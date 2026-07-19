import { SectionContainer } from '@/components/SectionContainer';
import { TechStrip } from '@/components/TechStrip';
import { Testimonials } from '@/components/Testimonials';

export default function Home() {
  return (
    <main>
      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <div className="max-w-xl animate-fade-in-up">
              <p className="text-sm uppercase tracking-[0.35em] text-signal">Senior full-stack engineer</p>
              <h1 className="mt-5 text-5xl font-semibold tracking-tight text-paper-text sm:text-6xl">
                Building production Laravel and React systems with AI-ready automation.
              </h1>
              <p className="mt-8 text-lg leading-8 text-slate-300 sm:text-xl">
                I deliver real business platforms, API-driven workflows, and automation that keeps systems running smarter.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-[max-content_max-content]">
              <a href="/work" className="inline-flex items-center justify-center rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink transition hover:bg-[#0f9f8d]">
                View my work
              </a>
              <a href="/contact" className="inline-flex items-center justify-center rounded-full border border-slate/20 bg-white/5 px-6 py-3 text-sm font-semibold text-paper-text transition hover:border-signal hover:text-signal">
                Contact me
              </a>
            </div>
          </div>

          <div className="animate-fade-in-up rounded-[2rem] border border-slate/10 bg-paper/95 p-8 shadow-[0_32px_80px_rgba(0,0,0,0.18)] backdrop-blur-md">
            <div className="flex items-center justify-between gap-4 rounded-3xl bg-ink px-5 py-4 text-paper-text">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-signal">Proof strip</p>
                <p className="mt-2 text-sm text-slate">Built with real production tools and workflows.</p>
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-signal text-ink">✓</div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {['Laravel', 'PHP', 'React', 'Next.js', 'n8n', 'Node.js', 'AI workflows'].map((item) => (
                <div key={item} className="rounded-3xl border border-slate/15 bg-ink/5 px-4 py-3 text-sm text-ink shadow-sm transition hover:border-signal/70 hover:text-signal">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <TechStrip />
      </SectionContainer>
      
      <SectionContainer>
        <Testimonials />
      </SectionContainer>
    </main>
  );
}
