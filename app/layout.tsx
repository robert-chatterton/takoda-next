import Link from 'next/link';
import './globals.css';
import type { Metadata } from 'next';
import { ARTIST_NAME, LOWER_ARTIST_NAME } from './constants';
import {
  Music,
  MicVocal,
  UserRound,
  Image as ImageIcon,
  Share2,
} from 'lucide-react';
import localFont from 'next/font/local';
import { Banner } from './components/Banner';
import { MobileMenu } from './components/MobileMenu';

const NAV_LINKS = [
  { href: '/music', label: 'music', icon: Music },
  { href: '/upcoming-shows', label: 'upcoming shows', icon: MicVocal },
  { href: '/gallery', label: 'gallery', icon: ImageIcon },
  { href: '/media', label: 'media', icon: Share2 },
  { href: '/bio', label: 'bio', icon: UserRound },
];

const STACK_SANS_FONT = localFont({
  src: './fonts/StackSansHeadline-VariableFont_wght.ttf',
});

export const metadata: Metadata = {
  title: `${ARTIST_NAME} - Live Looping Musician`,
  description: `Official website for ${ARTIST_NAME} - Music, upcoming shows, and live looping performances.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      data-scroll-behavior='smooth'
      className={`${STACK_SANS_FONT.className} h-full antialiased bg-neutral-950 text-neutral-100`}
    >
      <body className='min-h-full flex flex-col font-sans'>
        <header className='fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-sm border-b border-neutral-900'>
          <nav className='max-w-4xl mx-auto px-6 h-16 flex items-center justify-between'>
            <Link
              href='/'
              className='font-semibold text-lg opacity-70 hover:opacity-100 transition-opacity'
            >
              {LOWER_ARTIST_NAME}
            </Link>
            <div className='hidden md:flex gap-6 lg:gap-8'>
              {NAV_LINKS.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className='flex flex-row items-center gap-1 text-neutral-100 opacity-70 hover:opacity-100 transition-opacity text-sm whitespace-nowrap'
                >
                  <Icon className='w-4 h-4' />
                  {label}
                </Link>
              ))}
            </div>
            <div className='flex items-center gap-4'>
              <Link
                href='/contact'
                className='px-4 py-2 border border-neutral-700 text-neutral-100 opacity-70 hover:opacity-100 transition-opacity text-sm'
              >
                contact
              </Link>
              <MobileMenu
                links={NAV_LINKS.map(({ href, label }) => ({ href, label }))}
              />
            </div>
          </nav>
        </header>
        <div className='flex-1 flex flex-col pt-16'>
          <Banner />
          <main className='flex-1'>{children}</main>
        </div>
      </body>
    </html>
  );
}
