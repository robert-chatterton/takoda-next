'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { BLOB_STORAGE_URL, LOWER_ARTIST_NAME } from '../constants';
import { NAV_LINKS } from '../nav';
import { SocialIconRow } from './SocialLinks';

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Slow fade transition - changes every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1 >= 3 ? 0 : prev + 1));
    }, 5_000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className='relative min-h-[80vh] flex items-center justify-center overflow-hidden'>
      <Image
        src={`${BLOB_STORAGE_URL}/gallery/DSC00564.JPG`}
        alt=''
        fill
        className={`object-cover object-[50%_20%] transition-opacity duration-1000 ease-in-out grayscale ${
          0 === currentIndex ? 'opacity-100' : 'opacity-0'
        }`}
        loading={'eager'}
        priority={0 === currentIndex}
      />
      <Image
        src={`${BLOB_STORAGE_URL}/gallery/DSC00945.jpeg`}
        alt=''
        fill
        className={`object-cover object-[50%_12%] transition-opacity duration-1000 ease-in-out grayscale ${
          1 === currentIndex ? 'opacity-100' : 'opacity-0'
        }`}
        loading={'eager'}
        priority={1 === currentIndex}
      />
      <Image
        src={`${BLOB_STORAGE_URL}/gallery/DSC00985.jpeg`}
        alt=''
        fill
        className={`object-cover object-[50%_30%] transition-opacity duration-1000 ease-in-out grayscale ${
          2 === currentIndex ? 'opacity-100' : 'opacity-0'
        }`}
        loading={'eager'}
        priority={2 === currentIndex}
      />

      <div className='absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-neutral-950/40 to-neutral-950' />
      <div className='relative z-10 text-center px-6 max-w-4xl'>
        <h1
          className={`flex items-center justify-center text-6xl md:text-8xl font-bold mb-6 tracking-tight bg-linear-to-r from-pink-500 via-red-500 to-yellow-500 bg-[length:200%_auto] animate-shine`}
          style={{
            backgroundSize: '200% auto',
            animation: 'shine 8s ease-in-out infinite',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            WebkitTextStroke: '0px',
          }}
        >
          {LOWER_ARTIST_NAME}
        </h1>
        <p className='w-fit mx-auto px-5 py-2 rounded-lg text-xl md:text-2xl text-neutral-200 tracking-tight bg-neutral-950/50 backdrop-blur-sm'>
          award winning singer-songwriter
        </p>
        {/* Phones only: on larger screens the top nav already shows these. */}
        <div className='mt-10 grid grid-cols-2 gap-3 md:hidden'>
          {[...NAV_LINKS, { href: '/contact', label: 'contact' }].map(
            ({ href, label }) => (
              <Link
                key={href}
                href={href}
                className='py-4 border border-neutral-600 text-neutral-100 bg-neutral-950/40 backdrop-blur-sm'
              >
                {label}
              </Link>
            )
          )}
        </div>
        <div className='mt-8'>
          <SocialIconRow />
        </div>
      </div>
    </section>
  );
}
