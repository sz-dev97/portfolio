import { SectionContainer } from '@/components/SectionContainer';
import { getAllPosts } from '@/lib/mdx';
import Link from 'next/link';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <SectionContainer>
      <div className="max-w-3xl">
        <p className="text-sm uppercase tracking-[0.35em] text-signal">Blog</p>
        <h1 className="mt-4 text-4xl font-semibold text-paper-text sm:text-5xl">Insights and updates</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Notes on building modern apps, automation workflows, and practical engineering for real business systems.
        </p>
      </div>

      <div className="mt-16 grid gap-8">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group block rounded-[2rem] border border-slate/10 bg-ink/5 p-8 transition hover:border-signal/70 hover:bg-ink/10">
            <p className="text-sm uppercase tracking-[0.2em] text-slate">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <h2 className="mt-3 text-2xl font-semibold text-paper-text group-hover:text-signal">{post.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{post.description}</p>
            <div className="mt-6 inline-flex items-center text-sm font-semibold text-signal transition group-hover:text-white">
              Read post <span className="ml-2">→</span>
            </div>
          </Link>
        ))}
      </div>
    </SectionContainer>
  );
}
