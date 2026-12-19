import type { Metadata } from 'next';
import { getAllNotes } from '@/lib/writing';
import { WritingTabs } from '@/components/WritingTabs';

export const metadata: Metadata = { title: 'writing' };

export default function WritingPage() {
  return <WritingTabs notes={getAllNotes()} />;
}
