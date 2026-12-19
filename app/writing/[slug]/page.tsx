import type { Metadata } from 'next';
import Link from 'next/link';
import 'katex/dist/katex.min.css';
import { getNote, getAllNotes } from '@/lib/writing';
import { MobileNav } from '@/components/MobileNav';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false; // unknown slugs are a 404

export function generateStaticParams() {
  return getAllNotes().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description, image } = getNote((await params).slug).note;
  return { title, description, openGraph: { title, description, type: 'article', images: image } };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const { note, headings } = getNote(slug);
  const { default: Content } = await import(`@/content/writing/${slug}/index.mdx`);

  return (
    <div className="min-h-screen">
      <MobileNav />
      <div className="flex w-full">
        {/* TOC takes the sidebar slot */}
        <aside
          className="hidden lg:flex sticky top-0 shrink-0 flex-col items-start pt-15 pl-2 w-56 h-screen pb-10"
          style={{ marginLeft: 'max(0px, calc(50vw - 38rem))' }}
        >
          <Link
            href="/writing"
            className="text-sm transition-colors duration-150 mb-8 w-full text-left pl-3 text-subtle"
          >
            ← writing
          </Link>
          {headings.length > 0 && (
            <div className="w-full">
              <p className="text-[11px] font-semibold uppercase tracking-widest mb-4 text-left pl-3 text-subtle">
                on this page
              </p>
              <ul className="flex flex-col gap-3">
                {headings.map((h) => (
                  <li key={h.id} style={{ paddingLeft: (h.level - 1) * 12 }}>
                    <a
                      href={`#${h.id}`}
                      className={`transition-colors duration-150 leading-snug block text-left pl-3 ${h.level === 1 ? 'text-muted' : 'text-subtle'}`}
                      style={{
                        fontSize: h.level === 1 ? '0.85rem' : h.level === 2 ? '0.8rem' : '0.72rem',
                        opacity: h.level === 3 ? 0.7 : 1,
                      }}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Article in the content slot */}
        <main
          className="flex-1 min-w-0 flex justify-center px-4 pt-16 pb-10 md:pt-10 lg:pr-[max(14rem,calc(50vw-24rem))]"
        >
          <article className="w-full min-w-0 max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-semibold leading-snug text-foreground">{note.title}</h1>
            <p className="text-xs mt-1 mb-10 text-subtle">{note.date}</p>
            <div className="prose-content">
              <Content />
            </div>
          </article>
        </main>
      </div>
    </div>
  );
}
