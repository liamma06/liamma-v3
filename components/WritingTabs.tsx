'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FadeIn } from '@/components/FadeIn';
import type { NoteMetadata } from '@/lib/writing';

const TABS = ['all', 'thoughts', 'projects', 'ai'];

function WritingCard({ note }: { note: NoteMetadata }) {
  // Text sits on the photo when there is one, so it stays white in both themes
  const [title, description, date] = note.image
    ? ['text-white', 'text-white/60', 'text-white/38']
    : ['text-foreground', 'text-muted', 'text-subtle'];

  return (
    <Link
      href={`/writing/${note.slug}`}
      className={`writing-card relative block overflow-hidden rounded-[3px] ${note.image ? 'bg-[#0d0d0d]' : 'bg-surface'}`}
    >
      {note.image && (
        <Image
          src={note.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 42rem"
          className="object-cover opacity-82"
          style={{ objectPosition: note.imagePosition }}
        />
      )}
      <div className="absolute inset-0 flex flex-col p-5 md:p-6">
        <div className="flex-1 flex items-center">
          <h2 className={`text-sm md:text-[1.15rem] font-semibold leading-snug tracking-tight ${title}`}>{note.title}</h2>
        </div>
        {note.description && <p className={`hidden md:block text-sm leading-relaxed ${description}`}>{note.description}</p>}
        {note.date && <span className={`text-[0.8rem] mt-1 block ${date}`}>{note.date}</span>}
      </div>
    </Link>
  );
}

export function WritingTabs({ notes }: { notes: NoteMetadata[] }) {
  const [active, setActive] = useState('all');

  const filtered =
    active === 'all' ? notes : notes.filter((n) => n.category === active);

  return (
    <div className="pt-3">
      <div className="flex gap-5 mb-6">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`flex items-center text-sm cursor-pointer ${active === tab ? 'text-foreground font-medium' : 'text-muted font-normal'}`}
          >
            {active === tab && (
              <Image src="/wiggly-dot.gif" alt="" width={10} height={10} unoptimized className="wiggle-dot size-2.5 mr-[5px] shrink-0" />
            )}
            {tab}
          </button>
        ))}
      </div>

      <div key={active} className="flex flex-col gap-4 max-w-2xl">
        {filtered.map((note, i) => (
          <FadeIn key={note.slug} step={i}>
            <WritingCard note={note} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
