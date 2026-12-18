import Link from 'next/link';
import type { ReactNode } from 'react';
import { FACEBOOK, INSTAGRAM, TIKTOK, YOUTUBE_CHANNEL } from '../constants';

const SOCIALS: {
  label: string;
  handle: string;
  href: string;
  icon: ReactNode;
}[] = [
  {
    label: 'Instagram',
    handle: '@takodadionne',
    href: INSTAGRAM,
    icon: (
      <g fill='none' stroke='currentColor' strokeWidth='2'>
        <rect x='3' y='3' width='18' height='18' rx='5' />
        <circle cx='12' cy='12' r='4' />
        <circle cx='17.25' cy='6.75' r='0.5' />
      </g>
    ),
  },
  {
    label: 'TikTok',
    handle: '@takodadionne',
    href: TIKTOK,
    icon: (
      <path d='M16.6 5.82A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z' />
    ),
  },
  {
    label: 'Facebook',
    handle: 'Takoda Dionne',
    href: FACEBOOK,
    icon: (
      <path d='M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.174 2.097 15.943 2 14.643 2 11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z' />
    ),
  },
  {
    label: 'YouTube',
    handle: '@TakodaDionneMusic',
    href: YOUTUBE_CHANNEL,
    icon: (
      <path
        fillRule='evenodd'
        d='M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm5 3.75v6.5L15.5 12 10 8.75z'
      />
    ),
  },
];

function SocialIcon({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <svg
      viewBox='0 0 24 24'
      fill='currentColor'
      aria-hidden='true'
      className={className}
    >
      {children}
    </svg>
  );
}

/** Compact row of icon-only links. */
export function SocialIconRow() {
  return (
    <ul className='flex flex-row items-center justify-center gap-3'>
      {SOCIALS.map(({ label, href, icon }) => (
        <li key={label}>
          <Link
            href={href}
            target='_blank'
            rel='noreferrer'
            aria-label={label}
            className='block p-3 text-neutral-300 hover:text-white hover:scale-110 transition'
          >
            <SocialIcon className='w-7 h-7'>{icon}</SocialIcon>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Large cards with icon, platform name and handle. */
export function SocialCards() {
  return (
    <ul className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
      {SOCIALS.map(({ label, handle, href, icon }) => (
        <li key={label}>
          <Link
            href={href}
            target='_blank'
            rel='noreferrer'
            className='group flex items-center gap-4 p-5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-red-500/60 hover:bg-neutral-800/70 transition-colors'
          >
            <SocialIcon className='w-8 h-8 shrink-0 text-neutral-400 group-hover:text-white transition-colors'>
              {icon}
            </SocialIcon>
            <span className='min-w-0'>
              <span className='block font-semibold'>{label}</span>
              <span className='block text-sm text-neutral-400 truncate'>
                {handle}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
