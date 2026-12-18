import Image from 'next/image';
import { RELEASES } from './releases';
import { ReleaseLink } from './components/ReleaseLink';
import { HeroCarousel } from './components/HeroCarousel';
import { BLOB_STORAGE_URL, YOUTUBE_EMBED } from './constants';
import { GALLERY_IMAGES } from './gallery';
import { ABOUT_PHOTO, HOME_PHOTOS } from './photos';
import { IconLink } from './components/IconLink';

export default function Home() {
  return (
    <main className='flex-1'>
      <HeroCarousel />

      {/* Latest Releases */}
      <section className='max-w-4xl mx-auto px-6 py-24'>
        <h2 className='text-3xl font-semibold mb-10'>Latest Releases</h2>
        <div className='grid md:grid-cols-3 gap-8'>
          {RELEASES.slice(0, 3).map((release, idx) => (
            <ReleaseLink key={idx} release={release} />
          ))}
        </div>
        <div className='mt-10'>
          <IconLink href={'/music'} title={'See more of my music'} />
        </div>
      </section>

      {/* Photos */}
      {HOME_PHOTOS.length > 0 && (
        <section className='max-w-4xl mx-auto px-6 pb-24'>
          <div className='grid grid-cols-2 gap-4 md:gap-6'>
            {HOME_PHOTOS.map((photo) => (
              <div
                key={photo}
                className='relative aspect-[3/4] overflow-hidden rounded-lg bg-neutral-900'
              >
                <Image
                  src={`${BLOB_STORAGE_URL}/gallery/${photo}`}
                  alt='Takoda Dionne'
                  fill
                  sizes='(min-width: 896px) 424px, 50vw'
                  className='object-cover'
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Video */}
      <section className='max-w-4xl mx-auto px-6 py-24 border-t border-neutral-900'>
        <h2 className='text-3xl font-semibold mb-10'>Featured</h2>
        <div className='relative w-full aspect-video rounded-lg overflow-hidden'>
          <iframe
            src={YOUTUBE_EMBED}
            title='Featured video'
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
            allowFullScreen
            className='absolute inset-0 w-full h-full'
          />
        </div>
      </section>

      {/* About Section */}
      <section className='max-w-4xl mx-auto px-6 py-24 border-t border-neutral-900'>
        <h2 className='text-3xl font-semibold mb-10'>About Takoda</h2>
        <div className='bg-neutral-900/50 rounded-lg p-8'>
          <p className='text-lg text-neutral-300 mb-6 leading-relaxed'>
            Takoda Dionne is an award winning 18 year old singer-songwriter,
            live-looper and recording artist born and raised in Bar Harbor,
            Maine. He began writing music at 14 and performing live in 2024 at
            the age of 16. Using live looping he layers vocals, guitar and piano
            in real time to create a full, energetic sound. His covers blend
            familiar songs with his own unique sound and Takoda&apos;s original
            music is a thoughtful blend of pop, rock and folk. He released his
            first EP &lsquo;Prologue&rsquo; with 5 singles in 2026 and his music
            is available on all major streaming platforms and on CD at
            performances.
          </p>
          <Image
            src={`${BLOB_STORAGE_URL}/gallery/${ABOUT_PHOTO}`}
            alt='Takoda Dionne'
            width={400}
            height={800}
            className='rounded-lg mb-6 overflow-hidden w-full max-w-md mx-auto'
          />
          <p className='text-lg text-neutral-300 leading-relaxed'>
            By the end of 2026 he will have performed more than 370 live shows
            and won the &lsquo;Rising Star Maine&rsquo; award at the 2026 New
            England Music Awards in November 2026. He was also nominated for
            &lsquo;Best International Solo Act&rsquo; by the Grassroots Music
            Awards to take place on Jan 21, 2027 in London, England. He will be
            releasing new music in 2027, so stay tuned!
          </p>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className='max-w-4xl mx-auto px-6 py-24 border-t border-neutral-900'>
        <h2 className='text-3xl font-semibold mb-10'>Gallery</h2>
        <div className='grid md:grid-cols-3 gap-6 mb-8'>
          {GALLERY_IMAGES.slice(0, 3).map((image, idx) => (
            <Image
              key={idx}
              src={`${BLOB_STORAGE_URL}/gallery/${image}`}
              alt=''
              width={400}
              height={300}
              loading='eager'
              className='rounded-lg w-full h-full object-cover hover:scale-105 transition-transform'
            />
          ))}
        </div>
        <IconLink href={'/gallery'} title={'View Full Gallery'} />
      </section>

      {/* Contact/Booking */}
      <section className='max-w-4xl mx-auto px-6 py-24 border-t border-neutral-900'>
        <h2 className='text-3xl font-semibold mb-10'>Contact and Bookings</h2>
        <div className='flex flex-row items-center gap-1'>
          <p className='text-md text-neutral-300 leading-relaxed'>
            Reach out to Takoda for private parties, benefits, shows, or
            anything else through the{' '}
          </p>
          <IconLink href={'/contact'} title={'Contact Page'} />
        </div>
      </section>
    </main>
  );
}
