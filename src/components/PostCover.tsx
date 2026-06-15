import Image from 'next/image';
import Placeholder from '@/components/Placeholder';
import type { BlogPost } from '@/lib/blog';

type Aspect = 'wide' | 'landscape';

const aspectClasses: Record<Aspect, string> = {
  wide: 'aspect-[16/9]',
  landscape: 'aspect-[4/3]',
};

/**
 * Blog post cover: shows the post's photo when `cover` is set,
 * otherwise falls back to the gradient Placeholder.
 */
export default function PostCover({
  post,
  aspect = 'landscape',
  sizes = '(min-width: 1024px) 33vw, 100vw',
  priority = false,
}: {
  post: Pick<BlogPost, 'title' | 'gradient' | 'cover'>;
  aspect?: Aspect;
  sizes?: string;
  priority?: boolean;
}) {
  if (!post.cover) {
    return <Placeholder label={post.title} gradient={post.gradient} aspect={aspect} />;
  }

  return (
    <div className={`relative w-full overflow-hidden rounded-lg bg-stone-100 ${aspectClasses[aspect]}`}>
      <Image
        src={post.cover}
        alt={post.title}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
