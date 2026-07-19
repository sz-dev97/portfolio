const timelineSteps = [
  {
    title: 'Senior Laravel Developer',
    company: 'Navicosoft',
    date: 'Dec 2025 – May 2026',
    description: 'Led backend development of scalable web applications using Laravel and PHP in a remote-first team. Architected RESTful APIs and optimized database queries. Used AI-assisted coding tools to speed up feature development and debugging.',
    active: true,
  },
  {
    title: 'Visiting Lecturer, IT/CS',
    company: 'University of Education',
    date: 'Aug 2025 – Present',
    description: 'Lectures on Programming Fundamentals, OOP, Database Systems, Software Engineering, and Web App Development.',
  },
  {
    title: 'Software Development Trainer',
    company: 'BitsPhile',
    date: 'Aug 2024 – Present',
    description: 'Trains students across Web Development (React, Vue.js, Laravel), AI/ML, and Mobile App Development using a project-based methodology.',
  },
  {
    title: 'Web Development Trainer',
    company: 'Erozgaar Center',
    date: 'Jun 2021 – Present',
    description: 'Delivers structured training in PHP, Laravel, JavaScript, and REST APIs, guiding students to build full working apps.',
  },
  {
    title: 'Multi-Stack Web Developer',
    company: 'Mikango Media',
    date: 'Jan 2020 – May 2025',
    description: 'Built and maintained 5+ major production systems including real-time auction platforms, school administration systems, logistics platforms, and inventory systems.',
  },
];

export function ExperienceTimeline() {
  return (
    <section aria-labelledby="timeline-title" className="rounded-3xl border border-slate/10 bg-paper px-6 py-8 text-ink shadow-[0_20px_60px_rgba(0,0,0,0.18)] sm:px-8">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.35em] text-signal">Experience</p>
        <h2 id="timeline-title" className="mt-3 text-3xl font-semibold text-ink">
          Workflow-inspired timeline
        </h2>
      </div>

      <div className="space-y-8">
        {timelineSteps.map((step, index) => (
          <div key={step.title + step.company} className="flex items-start gap-5">
            <div className={`relative flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 border-slate/50 bg-ink text-[0.6rem] font-bold ${step.active ? 'border-signal text-signal' : 'text-paper-text'}`}>
              {index + 1}
              {index !== timelineSteps.length - 1 && (
                <span className="absolute left-1/2 top-full h-full min-h-[40px] w-px -translate-x-1/2 bg-slate/20"></span>
              )}
            </div>
            <div className="pb-4">
              <p className="text-sm uppercase tracking-[0.3em] text-slate">{step.date} <span className="mx-2">•</span> {step.company}</p>
              <h3 className="mt-2 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-base leading-7 text-slate-700">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
