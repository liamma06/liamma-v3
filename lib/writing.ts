import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';

const contentDir = path.join(process.cwd(), 'content/writing');

interface Frontmatter {
  title: string;
  date: string;
  description?: string;
  image?: string;
  imagePosition?: string;
  category?: string;
  pinned?: boolean;
  draft?: boolean; // visible in `npm run dev`, left out of production builds
}

export interface NoteMetadata extends Frontmatter {
  slug: string;
}

export interface Heading {
  level: number;
  text: string;
  id: string;
}

function readNote(slug: string) {
  const { data, content } = matter(fs.readFileSync(path.join(contentDir, slug, 'index.mdx'), 'utf8'));
  return { note: { ...(data as Frontmatter), slug }, content };
}

// ids must match the ones rehype-slug puts on the rendered headings, so every level feeds the slugger
function extractHeadings(content: string): Heading[] {
  const slugger = new GithubSlugger();
  const prose = content.replace(/^```[\s\S]*?^```/gm, '');
  return [...prose.matchAll(/^(#{1,6})\s+(.+)$/gm)]
    .map(([, hashes, rawText]) => {
      const text = rawText.trim();
      return { level: hashes.length, text, id: slugger.slug(text) };
    })
    .filter((heading) => heading.level <= 3);
}

export function getAllNotes(): NoteMetadata[] {
  return fs
    .readdirSync(contentDir)
    .filter((slug) => fs.existsSync(path.join(contentDir, slug, 'index.mdx')))
    .map((slug) => readNote(slug).note)
    .filter((note) => !note.draft || process.env.NODE_ENV !== 'production')
    .sort((a, b) => {
      if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
      const aTime = new Date(a.date).getTime() || 0;
      const bTime = new Date(b.date).getTime() || 0;
      return bTime - aTime;
    });
}

export function getNote(slug: string) {
  const { note, content } = readNote(slug);
  return { note, headings: extractHeadings(content) };
}
