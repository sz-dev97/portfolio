const techItems = ['React', 'Next.js', 'Node.js', 'PHP', 'Laravel', 'Python', 'n8n'];

export function TechStrip() {
  return (
    <section aria-labelledby="tech-strip-title" className="mt-16 rounded-[2rem] border border-slate/10 bg-ink/80 p-6 shadow-[0_32px_60px_rgba(0,0,0,0.24)] sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-signal" id="tech-strip-title">
            Trusted tools
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Core technologies used on real client systems and automation workflows.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-slate-200">
          {techItems.map((tech) => (
            <span key={tech} className="inline-flex items-center gap-2 rounded-full border border-slate/20 bg-paper/95 px-4 py-2 text-ink transition hover:border-signal/60 hover:bg-signal/10 hover:text-paper-text">
              <span className="flex h-2.5 w-2.5 rounded-full bg-signal" aria-hidden="true" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
