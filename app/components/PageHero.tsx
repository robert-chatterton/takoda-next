import Image from 'next/image';
import { BLOB_STORAGE_URL } from '../constants';

/** Page title over a faded black and white photo. */
export function PageHero({
  title,
  photo,
  position,
  narrow = false,
}: {
  title: string;
  photo: string; // filename in the gallery/ folder of blob storage
  position: string; // CSS object-position, to keep the subject in frame
  narrow?: boolean; // line the title up with a max-w-3xl page
}) {
  return (
    <section className='relative min-h-[45vh] flex items-end overflow-hidden'>
      <Image
        src={`${BLOB_STORAGE_URL}/gallery/${photo}`}
        alt=''
        fill
        priority
        sizes='100vw'
        className='object-cover grayscale'
        style={{ objectPosition: position }}
      />
      <div className='absolute inset-0 bg-gradient-to-b from-neutral-950/40 to-neutral-950' />
      <div
        className={`relative w-full mx-auto px-6 pb-10 ${narrow ? 'max-w-3xl' : 'max-w-4xl'}`}
      >
        <h1 className='text-5xl font-bold tracking-tight'>{title}</h1>
      </div>
    </section>
  );
}
