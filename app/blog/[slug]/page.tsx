import { SectionContainer } from '@/components/SectionContainer';
import { getPostBySlug, getPostSlugs } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  try {
    const post = getPostBySlug(slug);

    return (
      <article>
        <SectionContainer>
          <div className="mx-auto max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-signal">
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-paper-text sm:text-5xl">
              {post.title}
            </h1>
          </div>
        </SectionContainer>

        <SectionContainer>
          <div className="prose prose-invert prose-lg mx-auto max-w-3xl prose-headings:font-semibold prose-a:text-signal hover:prose-a:text-signal/80 prose-pre:bg-ink/50 prose-pre:border prose-pre:border-slate/10">
            <MDXRemote source={post.content} />
          </div>
        </SectionContainer>
      </article>
    );
  } catch (e) {
    notFound();
  }
}
