import Link from 'next/link';
import { ARTIST_NAME, INQUIRY_FORM_URL } from '../constants';
import { SocialIconRow } from './SocialLinks';

export function Footer() {
  return (
    <footer className='border-t border-neutral-900'>
      <div className='max-w-4xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6'>
        <p className='text-sm text-neutral-400'>{ARTIST_NAME}</p>
        <SocialIconRow />
        {/* Goes to the contact page until the Google Form link is set. */}
        <Link
          href={INQUIRY_FORM_URL || '/contact'}
          target={INQUIRY_FORM_URL ? '_blank' : undefined}
          rel={INQUIRY_FORM_URL ? 'noreferrer' : undefined}
          className='text-sm font-semibold text-neutral-200 hover:underline underline-offset-4 decoration-neutral-400'
        >
          Send an inquiry
        </Link>
      </div>
    </footer>
  );
}
