import { Metadata } from 'next';
import { SectionContainer } from '@/components/SectionContainer';
import { getAllPosts } from '@/lib/mdx';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog | Saad Zaib',
  description: 'Insights and updates on software engineering, Laravel, React, and automation.',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <SectionContainer>
      <div className="max-w-3xl animate-fade-in-up">
        <p className="text-sm uppercase tracking-[0.35em] text-signal font-semibold">Blog</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">Insights and updates</h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-300 sm:text-xl">
          Notes on building modern apps, automation workflows, and practical engineering for real business systems.
        </p>
      </div>

      <div className="mt-16 grid gap-8 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-white/[0.02] p-8 transition-all hover:-translate-y-1 hover:border-signal/50 hover:bg-white/[0.04] shadow-lg sm:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(18,179,166,0.08),transparent_50%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.2em] text-signal font-semibold">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-paper-text group-hover:text-signal transition-colors">{post.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{post.description}</p>
              <div className="mt-8 inline-flex items-center text-sm font-semibold text-signal transition group-hover:text-white">
                Read post <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </SectionContainer>
  );
}
