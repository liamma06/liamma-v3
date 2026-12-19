import path from 'path';
import Image from 'next/image';
import sharp from 'sharp';

/** Image in a post. Reads its real size at build time so the page doesn't jump as images load. */
export async function PostImage({ src, alt, width }: { src: string; alt: string; width?: string }) {
  const file = path.join(/* turbopackIgnore: true */ process.cwd(), 'public', src);
  const { autoOrient } = await sharp(file).metadata();
  return (
    <Image
      src={src}
      alt={alt}
      width={autoOrient.width}
      height={autoOrient.height}
      sizes="(max-width: 768px) 100vw, 42rem"
      style={{ width }}
    />
  );
}

/** Centred image with an optional caption: <Figure src alt width="50%">caption</Figure> */
export function Figure({ children, width = '100%', ...image }: { src: string; alt: string; width?: string; children?: React.ReactNode }) {
  return (
    <figure>
      <PostImage {...image} width={width} />
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}
