import type { MDXComponents } from 'mdx/types';
import { Figure, PostImage } from '@/components/Figure';
import { BlockMath, InlineMath } from '@/components/Math';

// Available in every post without an import
const components: MDXComponents = { img: PostImage, Figure, BlockMath, InlineMath };

export function useMDXComponents(): MDXComponents {
  return components;
}
