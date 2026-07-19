export function Testimonials() {
  // TODO: Add real testimonials here once collected from Navicosoft/Mikango contacts
  const testimonials: { quote: string; author: string; role: string }[] = [];

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-signal">Testimonials</p>
        <h2 className="mt-4 text-3xl font-semibold text-paper-text">What others say</h2>
        <div className="mt-8 grid gap-8">
          {testimonials.map((testimonial, idx) => (
            <figure key={idx} className="rounded-3xl border border-slate/10 bg-ink/5 p-8 shadow-sm backdrop-blur-sm">
              <blockquote className="text-lg italic leading-relaxed text-slate-300">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="mt-6">
                <div className="font-semibold text-paper-text">{testimonial.author}</div>
                <div className="mt-1 text-sm text-slate">{testimonial.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
