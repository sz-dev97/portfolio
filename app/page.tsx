import { SectionContainer } from '@/components/SectionContainer';
import { TechStrip } from '@/components/TechStrip';
import { Testimonials } from '@/components/Testimonials';
import { projects } from '@/content/projects/projects';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <main>
      <SectionContainer>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="space-y-8">
            <div className="max-w-xl animate-fade-in-up">
              <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">Software Engineer</p>
              <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl xl:text-6xl xl:leading-[1.1]">
                Senior Laravel & React Developer <span className="text-slate-500">|</span> AI Automation Expert
              </h1>
              <p className="mt-8 text-lg leading-relaxed text-slate-300 sm:text-xl">
                Building production systems, API-driven workflows, and smart automation that keeps businesses running efficiently.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
              <Link href="/work" className="inline-flex items-center justify-center rounded-full bg-signal px-8 py-3.5 text-sm font-semibold text-ink transition hover:bg-[#0f9f8d] shadow-[0_0_20px_rgba(18,179,166,0.2)] hover:shadow-[0_0_30px_rgba(18,179,166,0.4)]">
                View my work
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-white/5 px-8 py-3.5 text-sm font-semibold text-paper-text transition hover:border-signal hover:text-signal">
                Contact me
              </Link>
            </div>
          </div>

          <div className="relative aspect-square animate-fade-in-up overflow-hidden rounded-[2.5rem] bg-ink shadow-2xl" style={{ animationDelay: '300ms' }}>
            <Image
              src="/images/hero-bg.png"
              alt="Abstract architecture visualization"
              fill
              className="object-cover opacity-80 mix-blend-screen transition-transform duration-[10s] hover:scale-105"
              priority
            />
            <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 ring-1 ring-inset ring-white/10"></div>
            
            {/* Overlay Proof Strip */}
            <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-ink/70 p-6 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-signal font-semibold">Proof strip</p>
                  <p className="mt-1 text-sm text-paper-text/80">Built with real production tools.</p>
                </div>
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-signal text-ink shadow-[0_0_15px_rgba(18,179,166,0.3)]">✓</div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Laravel', 'React', 'n8n', 'AI'].map((item) => (
                  <div key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs text-paper-text border border-white/10">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <TechStrip />
      </SectionContainer>

      {/* About Snippet Section */}
      <SectionContainer>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-gradient-to-br from-white/[0.03] to-transparent p-10 sm:p-16 lg:p-20 text-center backdrop-blur-sm shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,179,166,0.05),transparent_70%)]"></div>
          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">About Me</p>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-paper-text sm:text-4xl md:text-5xl">
              Hi, I'm Saad Zaib.
            </h2>
            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-slate-300">
              I am a full-stack engineer from Pakistan. For over 5 years, I've been helping businesses turn complex problems into elegant, scalable web applications and automated workflows. I specialize in Laravel, React, Next.js, and integrating AI to eliminate manual data entry.
            </p>
            <Link href="/about" className="group mt-10 inline-flex items-center text-sm font-semibold text-signal transition hover:text-white">
              Read my full story <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </SectionContainer>

      {/* Services Snapshot */}
      <SectionContainer>
        <div className="mb-14 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">Core Expertise</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">What I do</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Custom Web Apps',
              desc: 'High-performance applications built with Laravel and React. From internal dashboards to massive SaaS platforms.',
              icon: (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              )
            },
            {
              title: 'Business Automation',
              desc: 'Connecting your tools with n8n and AI workflows to save hundreds of hours of tedious manual work.',
              icon: (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              )
            },
            {
              title: 'API Development',
              desc: 'Robust, secure, and well-documented RESTful APIs that power mobile apps and heavy 3rd party integrations.',
              icon: (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )
            }
          ].map((service) => (
            <div key={service.title} className="group rounded-[2rem] border border-slate-800 bg-white/[0.02] p-8 transition-all hover:-translate-y-1 hover:border-signal/50 hover:bg-white/[0.04]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-signal/10 text-signal transition-transform group-hover:scale-110">
                {service.icon}
              </div>
              <h3 className="mt-8 text-xl font-semibold text-paper-text">{service.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-slate-400">{service.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link href="/services" className="group inline-flex items-center text-sm font-semibold text-signal transition hover:text-white">
            View all services <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </SectionContainer>

      {/* Featured Work */}
      <SectionContainer>
        <div className="mb-14">
          <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">Featured Work</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">Recent projects</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <Link key={project.slug} href={`/work/${project.slug}`} className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-slate-800 bg-white/[0.02] p-10 transition-all hover:border-signal/50 hover:bg-white/[0.04]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(18,179,166,0.1),transparent_50%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-signal">{project.year}</p>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-signal text-ink opacity-0 transition-all duration-300 group-hover:opacity-100 shadow-[0_0_15px_rgba(18,179,166,0.4)]">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
                <h3 className="mt-8 font-display text-3xl font-semibold text-paper-text group-hover:text-signal transition-colors">{project.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-slate-300 line-clamp-3">{project.problem}</p>
              </div>
              <div className="relative z-10 mt-10 flex flex-wrap gap-2">
                {project.techUsed.slice(0, 4).map((tech) => (
                  <span key={tech} className="rounded-full border border-slate-700 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link href="/work" className="group inline-flex items-center text-sm font-semibold text-signal transition hover:text-white">
            View all case studies <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </SectionContainer>
      
      <SectionContainer>
        <Testimonials />
      </SectionContainer>
    </main>
  );
}
