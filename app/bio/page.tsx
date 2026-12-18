import Image from 'next/image';
import { IconLink } from '../components/IconLink';
import { PageHero } from '../components/PageHero';
import { BLOB_STORAGE_URL } from '../constants';

export default function BioPage() {
  const quotes = [
    {
      outlet:
        'Paul Dupuis, Owner / General Manager / Morning Show Co-host @ Star 97.7 Radio in Ellsworth, Maine',
      quote:
        'Takoda is far beyond his years with songwriting and connecting with his audience.  We love having him perform on Star 97.7.',
    },
    {
      outlet:
        'Scomo, Program Director and Music Director @ WKIT in Bangor, Maine',
      quote:
        "Takoda Dionne is one of Maine's most promising songwriters. He writes with a maturity and originality that belie his years. Takoda has that rare combination of songwriting talent, stage presence and work ethic that should lead to some very good things.",
    },
    {
      outlet:
        'Mike Dow, Operations Director @ Star 97.7 Radio in Ellsworth, Maine',
      quote:
        "Takoda is a true artist with a constantly expanding catalog of songs that stay with you long after hearing them for the first time. Here at Star 97.7, we've been blown away by his endless creativity, his energy, and his personality. Takoda has become an integral part of Maine's vibrant music scene because he's the real deal.",
    },
    {
      outlet: 'Steve Peer, Drummer and Entrepreneur',
      quote:
        'Takoda is unstoppable. His raw talent is revealed as he fearlessly experiments with sound and lyrics.  With a gift for melody, his ability to write hooks and an accessible chorus, pair well with his unplugged or electronic delivery.  His musical dexterity, technical coordination, stamina, social commentary, metaphor and rhyme make for an exhilarating live show and equally as bold, studio recordings.  Takoda is a genuine talent that we will all be watching.',
    },
  ];

  return (
    <>
      <PageHero
        title='Biography'
        photo='DSC00743.JPG'
        position='50% 17%'
        narrow
      />
      <div className='max-w-3xl mx-auto px-6 pt-8 pb-24'>
        <section className='flex flex-col mb-12 gap-4 indent-0'>
          <div className='pb-6 border-b border-neutral-900 last:border-0 last:pb-0'>
            <p className='text-neutral-300 mt-1 italic'>
              &quot;{quotes[0].quote}&quot;
            </p>
            <span className='text-neutral-500 text-sm'>{quotes[0].outlet}</span>
          </div>
          <h2 className='text-xl font-semibold indent-0'>About</h2>
          <p className='text-neutral-400 leading-relaxed'>
            Takoda Dionne is an 18 year old award winning live-looping
            singer-songwriter born and raised on the coast of Maine.
          </p>
          <p className='text-neutral-400 leading-relaxed'>
            Takoda&apos;s love of music began as a young child listening to a
            variety of genres including anything from classic country to grunge
            to 80&apos;s rap and dance music. He began exploring playing various
            instruments as a homeschooler with a ukulele but didn&apos;t get
            serious about music until middle school when he learned to play the
            electric bass during a rock band class. Acoustic guitar was the
            natural progression and he quickly realized that he had a talent for
            it. Being a shy kid he wasn&apos;t comfortable singing in public but
            after he joined chorus in middle school, he honed his singing skills
            and tried his hand at songwriting. He wrote his first song in middle
            school about the challenges of being noticed by someone who
            doesn&apos;t see you.
          </p>
          <Image
            src={`${BLOB_STORAGE_URL}/gallery/IMG_2499.jpeg`}
            alt=''
            width={200}
            height={400}
            className='rounded-lg mb-6 overflow-hidden w-full max-w-md mx-auto'
          />
          <div className='pb-6 border-b border-neutral-900 last:border-0 last:pb-0'>
            <p className='text-neutral-300 mt-1 italic'>
              &quot;{quotes[1].quote}&quot;
            </p>
            <span className='text-neutral-500 text-sm'>{quotes[1].outlet}</span>
          </div>
          <p className='text-neutral-400 leading-relaxed'>
            Once he began practicing the guitar consistently in 2020 his father
            gifted him a little Martin guitar and loop pedal. Takoda had just
            discovered Ed Sheeran and the Covid 19 Pandemic was in full swing
            and had everyone sheltering in place. Takoda took advantage of this
            time to pour his soul into practicing guitar and learning how to use
            a looper to create a full sound to support his vocals in the songs
            he was learning. Once his closest brother left for college in 2021
            Takoda spent most of his free time singing and playing guitar. He
            continued to work on songwriting and wrote his first looping song at
            14.
          </p>
          <p className='text-neutral-400 leading-relaxed'>
            When he began high school he tried to start a band but finding time
            for everyone to get together proved difficult so he returned to live
            looping and focused on honing his skills and writing songs.
            Returning to looping meant Takoda needed flat bottomed shoes in
            order to keep his looping smooth and he expressed his interest in
            trying a pair of Converse. Since they didn&apos;t know if he would
            like them, his parents purchased the least expensive pair of
            Converse they could find and they happened to be red. In the summer
            of 2023 Takoda attended several open mics and people were quickly
            impressed and began referring to him as “the kid with the red
            shoes”. One time he went without them and someone asked, “where are
            the red shoes?”; he has worn them to every gig since.
          </p>
          <Image
            src={`${BLOB_STORAGE_URL}/gallery/IMG_2863.jpeg`}
            alt=''
            width={200}
            height={400}
            className='rounded-lg mb-6 overflow-hidden w-full max-w-md mx-auto'
          />
          <div className='pb-6 border-b border-neutral-900 last:border-0 last:pb-0'>
            <p className='text-neutral-300 mt-1 italic'>
              &quot;{quotes[2].quote}&quot;
            </p>
            <span className='text-neutral-500 text-sm'>{quotes[2].outlet}</span>
          </div>
          <p className='text-neutral-400 leading-relaxed'>
            Takoda graduated from high school in 2026 and was accepted to
            Berklee College of Music in Boston. He decided to take a gap year
            and continue playing gigs, writing new songs and take an online
            business of music course from Berklee. By the end of 2026 he will
            have played 170 this year for a total of 370 plus shows in the last
            3 years. Takoda was awarded the &lsquo;Rising Star Maine&rsquo;
            award at the 2026 New England Music Awards and was nominated for
            &lsquo;Best International Solo Act&rsquo; in Dec 2026 by the
            Grassroots Music Awards in the UK.
          </p>
          <p className='text-neutral-400 leading-relaxed'>
            For his looping songs Takoda layers guitar, piano, main vocals and
            layered harmonies to create the sound of a multi-instrumental band
            with multiple singers. His music is always live at performances with
            nothing pre-recorded. His live shows include a curated selection of
            covers and originals and Takoda also performs songs with only an
            acoustic or electric guitar or keyboard. Takoda&apos;s original
            music is a thoughtful blend of pop, rock and folk with honest lyrics
            and his impressive live performances are celebrated for his
            technical musical skills.
          </p>
          <p className='text-neutral-400 leading-relaxed'>
            Takoda&apos;s original music can be found on all major streaming
            platforms. He released his first live recorded original music in
            early 2025 and expanded into studio recording in November 2025 at
            This Sounds Good studio in southern Maine with Jonathan Wyman
            producing, mixing and recording and mastering by Adam Ayan at Ayan
            Mastering. Five studio produced singles and an EP
            &lsquo;Prologue&rsquo; were released in 2026. Takoda is headed back
            to the studio in early 2027 and is hoping to release several singles
            and a full length album in late 2027.
          </p>
          <div className='pb-6 border-b border-neutral-900 last:border-0 last:pb-0'>
            <p className='text-neutral-300 mt-1 italic'>
              &quot;{quotes[3].quote}&quot;
            </p>
            <span className='text-neutral-500 text-sm'>{quotes[3].outlet}</span>
          </div>
        </section>

        <section className='flex flex-col mb-12 gap-4 indent-0'>
          <h2 className='text-xl font-semibold indent-0'>
            Interviews & Media Appearances
          </h2>
          <iframe
            src='https://player.captivate.fm/episode/73cdfd29-8e8b-46ed-9874-e2f201b36d98/'
            title='Takoda Dionne on the Music of America Podcast'
            allow='clipboard-write'
            loading='lazy'
            className='w-full h-[200px] rounded-md mb-2'
          />
          <ul className='ml-6 list-disc flex flex-col gap-4'>
            <li>
              <IconLink
                title={
                  "Bar Harbor Story: Bar Harbor's Rising Star Built One Gig, One Song, at a Time"
                }
                newPage
                href={
                  'https://barharborstory.substack.com/p/bar-harbors-rising-star-built-one'
                }
              />
            </li>
            <li>
              <IconLink
                title={'2026 New England Music Awards winners'}
                newPage
                href={'https://nemusicawards.com/#recentWinners'}
              />
            </li>
            <li>
              <IconLink
                title={'MDI Islander Feature'}
                newPage
                href={
                  'https://www.mdislander.com/lifestyle/arts/rhythms-and-red-converse-takoda-dionnes-musical-success/article_c7f8ce9c-56a4-447e-a64e-4513cb37550c.html'
                }
              />
            </li>
            <li>
              <IconLink
                title={'My interview on The Nite Show Performance Series'}
                newPage
                href={'https://www.youtube.com/watch?v=Do_yTNvO4q0'}
              />
            </li>
            <li>
              <IconLink
                title={'My interview on Northeast Corner on MPR'}
                newPage
                href={
                  'https://www.mainepublic.org/northeast-corner/2026-02-22/northeast-corner-february-22nd-2026'
                }
              />
            </li>
          </ul>
        </section>

        <section className='flex flex-col mb-12 gap-4 indent-0'>
          <h2 className='text-xl font-semibold indent-0'>Performances</h2>
          <ul className='ml-6 list-disc flex flex-col gap-4'>
            <li>
              <IconLink
                title={
                  'Performing "Back To" on The Nite Show Performance Series'
                }
                newPage
                href={'https://www.youtube.com/watch?v=T_6N4c1uRVA'}
              />
            </li>
            <li>
              <IconLink
                title={
                  'Performing a cover of "The Scientist" by Coldplay on The Nite Show Performance Series'
                }
                newPage
                href={'https://www.youtube.com/watch?v=M3Cdff2G5lg'}
              />
            </li>
            <li>
              <IconLink
                title={'Live performance on Star 97.7 Radio'}
                newPage
                href={
                  'https://star977fm.com/index.php/star-morning-show/morning-music-showcase/'
                }
              />
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
