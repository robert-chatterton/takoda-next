import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Award as AwardIcon } from 'lucide-react';
import { AWARDS } from '../awards';
import { IconLink } from '../components/IconLink';
import { SocialCards } from '../components/SocialLinks';
import {
  ARTIST_NAME,
  BLOB_STORAGE_URL,
  INQUIRY_FORM_URL,
} from '../constants';

export const metadata: Metadata = {
  title: `Media - ${ARTIST_NAME}`,
  description: `Follow ${ARTIST_NAME} and see awards.`,
};

export default function MediaPage() {
  return (
    <>
      <section className='relative min-h-[45vh] flex items-end overflow-hidden'>
        <Image
          src={`${BLOB_STORAGE_URL}/gallery/DSC00985.jpeg`}
          alt=''
          fill
          priority
          sizes='100vw'
          className='object-cover object-[50%_30%] grayscale'
        />
        <div className='absolute inset-0 bg-gradient-to-b from-neutral-950/40 to-neutral-950' />
        <div className='relative w-full max-w-4xl mx-auto px-6 pb-10'>
          <h1 className='text-5xl font-bold tracking-tight'>Media</h1>
        </div>
      </section>

      <section className='max-w-4xl mx-auto px-6 pt-8 pb-20'>
        <h2 className='text-3xl font-semibold mb-8'>Follow Takoda</h2>
        <SocialCards />
      </section>

      <section className='max-w-4xl mx-auto px-6 py-20 border-t border-neutral-900'>
        <h2 className='text-3xl font-semibold mb-8'>Awards</h2>
        <ul className='grid md:grid-cols-2 gap-6'>
          {AWARDS.map((award) => (
            <li
              key={award.title}
              className='rounded-lg overflow-hidden bg-neutral-900 border border-neutral-800'
            >
              {award.image && (
                <div className='relative aspect-[3/4]'>
                  <Image
                    src={`${BLOB_STORAGE_URL}/gallery/${award.image}`}
                    alt={`${award.title}, ${award.organization}`}
                    fill
                    sizes='(min-width: 768px) 424px, 100vw'
                    className='object-cover'
                  />
                </div>
              )}
              <div className='p-6'>
                <p className='flex items-center gap-2 text-sm font-semibold text-yellow-500 mb-3'>
                  <AwardIcon className='w-5 h-5' />
                  {award.result}
                </p>
                <h3 className='text-2xl'>{award.title}</h3>
                <p className='text-neutral-400 mt-2'>{award.organization}</p>
                <p className='text-neutral-400'>{award.date}</p>
                {award.href && (
                  <div className='mt-4'>
                    <IconLink
                      href={award.href}
                      title='See the winners'
                      newPage
                    />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {INQUIRY_FORM_URL && (
        <section className='max-w-4xl mx-auto px-6 py-20 border-t border-neutral-900'>
          <h2 className='text-3xl font-semibold mb-4'>Send an inquiry</h2>
          <p className='text-lg text-neutral-400 mb-8'>
            For bookings, festivals, press and anything else.
          </p>
          <Link
            href={INQUIRY_FORM_URL}
            target='_blank'
            rel='noreferrer'
            className='inline-block px-8 py-4 bg-neutral-100 text-neutral-950 font-semibold hover:bg-white transition-colors'
          >
            Open the inquiry form
          </Link>
        </section>
      )}
    </>
  );
}
