import { SectionContainer } from '@/components/SectionContainer';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Testimonials } from '@/components/Testimonials';

export default function AboutPage() {
  return (
    <>
      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <div className="space-y-8">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-signal">About</p>
              <h1 className="mt-4 text-4xl font-semibold text-paper-text sm:text-5xl">Senior engineer with real systems experience</h1>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                I build production systems in Laravel, PHP, and React, and connect them with automation workflows powered by AI and n8n.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate/10 bg-ink/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate">Location</p>
                <p className="mt-3 text-lg font-semibold text-paper-text">Jauharabad, Pakistan</p>
              </div>
              <div className="rounded-3xl border border-slate/10 bg-ink/5 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate">Focus</p>
                <p className="mt-3 text-lg font-semibold text-paper-text">AI-ready systems & automation workflows</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate/10 bg-paper/95 p-8 shadow-[0_32px_80px_rgba(0,0,0,0.18)] backdrop-blur-md">
            <p className="text-sm uppercase tracking-[0.35em] text-signal">Career snapshot</p>
            <p className="mt-4 text-base leading-7 text-ink">
              5+ years of real production work across Laravel, PHP, React, and workflow automation, plus an MS in Computer Science specializing in ML/NLP.
            </p>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <ExperienceTimeline />
          <div className="space-y-12">
            <section className="rounded-3xl border border-slate/10 bg-ink/5 p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-signal">Education</p>
              <div className="mt-6 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-paper-text">MS Computer Science</h3>
                  <p className="mt-1 text-sm text-slate">Aug 2023 – Jun 2025</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    <span className="font-semibold text-white">Specializations:</span> Machine Learning, Deep Learning, Transfer Learning, NLP.<br />
                    <span className="font-semibold text-white">Research:</span> Neutral Islamophobic Keywords Extraction and Themes Discovery using LLMs.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-paper-text">BS Information Technology</h3>
                  <p className="mt-1 text-sm text-slate">Oct 2018 – Aug 2022</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    <span className="font-semibold text-white">Final Year Project:</span> File Tracking System in PHP.
                  </p>
                </div>
              </div>
            </section>
            
            <section className="rounded-3xl border border-slate/10 bg-ink/5 p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-signal">Certifications</p>
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-paper-text">Introduction to AI</h3>
                <p className="mt-1 text-sm text-slate">Google, via Coursera (Jun 2026)</p>
              </div>
            </section>
          </div>
        </div>
      </SectionContainer>
      
      <SectionContainer>
        <Testimonials />
      </SectionContainer>
    </>
  );
}
