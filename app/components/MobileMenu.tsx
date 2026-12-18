'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SocialIconRow } from './SocialLinks';

export function MobileMenu({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className='md:hidden'>
      <button
        type='button'
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls='mobile-menu'
        onClick={() => setOpen(!open)}
        className='block p-2 -mr-2 text-neutral-200'
      >
        {open ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
      </button>
      {open && (
        <div
          id='mobile-menu'
          className='absolute top-full left-0 right-0 bg-neutral-950 border-b border-neutral-900 px-6 pb-6'
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className='block py-4 text-lg border-b border-neutral-900'
            >
              {label}
            </Link>
          ))}
          <div className='pt-5'>
            <SocialIconRow />
          </div>
        </div>
      )}
    </div>
  );
}
