"use client";

import { useState } from 'react';
import Image from 'next/image';

export function Testimonials() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const testimonials: { quote: string; author: string; role: string; image: string }[] = [
    {
      quote: "Well done for the project Saad Zaib... Client had a very positive feedback. It was a great example of AI driven development. More precision, more efficiency and better results. Alhamdu Lillah",
      author: "Mr. Usman",
      role: "Director at Navicosoft",
      image: "/images/navicosoft-usman-review.jpg",
    },
    {
      quote: "I had the pleasure of working with Saad on a web development project, and I am beyond impressed with his skills and expertise. His communication throughout the entire process was impeccable. He was responsive, attentive, and always kept me updated on the progress of the website. He truly went above and beyond to ensure that my vision for the website was brought to life.",
      author: "fanase",
      role: "Client (United States)",
      image: "/images/fanase-review.jpg",
    },
    {
      quote: "Saad was professional and went beyond my expectations. Looking forward to more work with him. Highly recommended to work with. Surely I will order again.",
      author: "Mr Patrick",
      role: "Client (Zambia)",
      image: "/images/patrick-review1.jpg",
    },
    {
      quote: "Great seller. Final product as described. Recommended to work with.",
      author: "muntuwanga",
      role: "Client (United States)",
      image: "/images/muntuwanga-review.jpg",
    },
  ];

  return (
    <section className="py-12">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">Testimonials & Endorsements</p>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">What others say</h2>
        
        {/* Featured Recommendation Letter */}
        <div className="mt-12 overflow-hidden rounded-[2.5rem] border border-signal/30 bg-signal/[0.03] p-8 text-left md:p-12 shadow-[0_0_40px_rgba(18,179,166,0.05)] relative group">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(18,179,166,0.1),transparent_50%)] opacity-50"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <svg className="h-6 w-6 text-signal" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14 0H2a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V10l-10-10zm6 22H4V2h9v9h9v11z"/>
                </svg>
                <span className="text-sm font-semibold uppercase tracking-widest text-signal">Official Recommendation</span>
              </div>
              <blockquote className="text-xl italic leading-relaxed text-paper-text">
                &quot;I wholeheartedly recommend Saad Zaib for any projects related to website development, mobile app development, API integration or database administration. His technical prowess, coupled with his professionalism and reliability, make him an asset to any organization.&quot;
              </blockquote>
              <div className="mt-6 flex flex-col gap-1">
                <div className="font-bold text-lg text-paper-text">Patrick Chikwanda (Mr.)</div>
                <div className="text-slate-400">Managing Director, Mikango Media Ltd</div>
              </div>
            </div>
            
            <div className="shrink-0 flex items-center">
              <a 
                href="/Saad-Recommendation-letter-mikango.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-signal px-8 py-4 text-sm font-semibold text-ink transition-all hover:scale-105 hover:bg-[#0f9f8d] shadow-[0_0_20px_rgba(18,179,166,0.2)] hover:shadow-[0_0_30px_rgba(18,179,166,0.4)] whitespace-nowrap"
              >
                View Full PDF Letter
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Standard Testimonial Grid */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {testimonials.map((testimonial, idx) => (
            <figure key={idx} className="group relative flex flex-col justify-between rounded-[2rem] border border-slate-800 bg-white/[0.02] p-8 text-left transition-all hover:border-signal/50 hover:bg-white/[0.04]">
              <blockquote className="text-lg italic leading-relaxed text-slate-300">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-between border-t border-slate-800 pt-6">
                <div>
                  <div className="font-semibold text-paper-text">{testimonial.author}</div>
                  <div className="mt-1 text-sm text-slate-400">{testimonial.role}</div>
                </div>
                <button
                  onClick={() => setSelectedImage(testimonial.image)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-signal/10 text-signal transition-all hover:scale-110 hover:bg-signal hover:text-ink hover:shadow-[0_0_20px_rgba(18,179,166,0.3)] focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 focus:ring-offset-ink"
                  title="View original screenshot"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-ink/90 backdrop-blur-sm transition-opacity" 
            onClick={() => setSelectedImage(null)}
          ></div>
          <div className="relative w-full max-w-4xl animate-fade-in-up overflow-hidden rounded-2xl bg-ink shadow-2xl ring-1 ring-white/10">
            <div className="absolute right-4 top-4 z-10">
              <button
                onClick={() => setSelectedImage(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-signal hover:text-ink focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="relative aspect-video w-full bg-slate-900">
              <Image
                src={selectedImage}
                alt="Review screenshot"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
