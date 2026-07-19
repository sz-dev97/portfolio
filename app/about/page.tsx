import { Metadata } from 'next';
import { SectionContainer } from '@/components/SectionContainer';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Testimonials } from '@/components/Testimonials';

export const metadata: Metadata = {
  title: 'About | Saad Zaib',
  description: 'Senior Laravel & React Developer with 5+ years of experience building real production systems.',
};

export default function AboutPage() {
  return (
    <>
      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start animate-fade-in-up">
          <div className="space-y-8">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">About</p>
              <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">Senior engineer with real systems experience</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-300 sm:text-xl">
                I build production systems in Laravel, PHP, and React, and connect them with automation workflows powered by AI and n8n.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-800 bg-white/[0.02] p-8 shadow-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-signal font-semibold">Location</p>
                <p className="mt-3 font-display text-xl font-semibold text-paper-text">Jauharabad, Pakistan</p>
              </div>
              <div className="rounded-[2rem] border border-slate-800 bg-white/[0.02] p-8 shadow-sm">
                <p className="text-xs uppercase tracking-[0.3em] text-signal font-semibold">Focus</p>
                <p className="mt-3 font-display text-xl font-semibold text-paper-text">AI-ready systems & automation</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-10 shadow-2xl backdrop-blur-xl ring-1 ring-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(18,179,166,0.1),transparent_60%)]"></div>
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.35em] text-signal font-semibold">Career snapshot</p>
              <p className="mt-6 text-lg leading-relaxed text-paper-text">
                5+ years of real production work across Laravel, PHP, React, and workflow automation, plus an MS in Computer Science specializing in ML/NLP.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-start animate-fade-in-up" style={{ animationDelay: '150ms' }}>
          <ExperienceTimeline />
          <div className="space-y-12">
            <section className="relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-white/[0.02] p-10 shadow-sm">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(18,179,166,0.05),transparent_50%)]"></div>
              <div className="relative z-10">
                <p className="text-xs uppercase tracking-[0.35em] text-signal font-semibold">Education</p>
                <div className="mt-8 space-y-10">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-paper-text">MS Computer Science</h3>
                    <p className="mt-2 text-sm text-signal">Aug 2023 – Jun 2025</p>
                    <p className="mt-4 text-base leading-relaxed text-slate-300">
                      <span className="font-semibold text-white">Specializations:</span> Machine Learning, Deep Learning, Transfer Learning, NLP.<br />
                      <span className="font-semibold text-white">Research:</span> Neutral Islamophobic Keywords Extraction and Themes Discovery using LLMs.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-paper-text">BS Information Technology</h3>
                    <p className="mt-2 text-sm text-signal">Oct 2018 – Aug 2022</p>
                    <p className="mt-4 text-base leading-relaxed text-slate-300">
                      <span className="font-semibold text-white">Final Year Project:</span> File Tracking System in PHP.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            
            <section className="rounded-[2.5rem] border border-slate-800 bg-white/[0.02] p-10 shadow-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-signal font-semibold">Certifications</p>
              <div className="mt-8">
                <h3 className="font-display text-2xl font-semibold text-paper-text">Introduction to AI</h3>
                <p className="mt-2 text-sm text-signal">Google, via Coursera (Jun 2026)</p>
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
