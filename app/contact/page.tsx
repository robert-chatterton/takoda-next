import Link from 'next/link';
import {
  APPLE_MUSIC,
  BANDCAMP,
  EMAIL,
  SOUNDCLOUD,
  SPOTIFY,
  YOUTUBE_MUSIC,
} from '../constants';
import { SocialCards } from '../components/SocialLinks';

export default function ContactPage() {
  return (
    <div className='max-w-2xl mx-auto px-6 py-24'>
      <h1 className='text-5xl font-bold mb-8 tracking-tight'>Contact</h1>
      <p className='text-neutral-400 text-lg mb-6'>
        For booking, press inquiries, and general questions, the best place to
        reach me is my email.
      </p>
      <Link
        href={`mailto:${EMAIL}`}
        className='inline-block mb-16 text-lg sm:text-2xl font-semibold underline underline-offset-8 decoration-neutral-600 hover:decoration-neutral-200 break-all'
      >
        {EMAIL}
      </Link>

      <section className='mb-16'>
        <h2 className='text-xl font-semibold mb-6'>Social Media</h2>
        <SocialCards />
      </section>

      <section className='mb-16'>
        <h2 className='text-xl font-semibold mb-6'>Streaming Services</h2>
        <div className='space-y-4'>
          <ContactInfoLink
            label='Spotify'
            value='Takoda Dionne on Spotify'
            href={SPOTIFY}
          />
          <ContactInfoLink
            label='Apple Music'
            value='Takoda Dionne on Apple Music'
            href={APPLE_MUSIC}
          />
          <ContactInfoLink
            label='Youtube Music'
            value='@TakodaDionneMusic on Youtube Music'
            href={YOUTUBE_MUSIC}
          />
          <ContactInfoLink
            label='Bandcamp'
            value='Takoda Dionne on Bandcamp'
            href={BANDCAMP}
          />
          <ContactInfoLink
            label='Soundcloud'
            value='Takoda Dionne on Soundcloud'
            href={SOUNDCLOUD}
          />
        </div>
      </section>
    </div>
  );
}

function ContactInfoLink({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <p className='flex items-center justify-between text-neutral-300'>
      <span className='text-neutral-500'>{label}</span>
      <Link
        target={'_blank'}
        rel={'noreferrer'}
        href={href}
        className='underline-offset-4 hover:underline'
      >
        {value}
      </Link>
    </p>
  );
}
