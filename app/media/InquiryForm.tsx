'use client';

import type { FormEvent } from 'react';
import { EMAIL } from '../constants';

const FIELD =
  'w-full rounded-md bg-neutral-900 border border-neutral-700 px-4 py-3 text-neutral-100 focus:outline-none focus:border-red-500';

// There is no mail backend, so submitting opens the visitor's own email app
// with the message filled in.
export function InquiryForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name'));
    const subject = `${data.get('type')} inquiry from ${name}`;
    const body = `${data.get('message')}\n\n${name}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-5'>
      <div className='grid sm:grid-cols-2 gap-5'>
        <label className='block'>
          <span className='block mb-2 text-sm text-neutral-300'>Your name</span>
          <input name='name' required autoComplete='name' className={FIELD} />
        </label>
        <label className='block'>
          <span className='block mb-2 text-sm text-neutral-300'>
            What&apos;s it about?
          </span>
          <select name='type' className={`${FIELD} h-[50px]`}>
            <option>Booking</option>
            <option>Festival</option>
            <option>Press</option>
            <option>General</option>
          </select>
        </label>
      </div>
      <label className='block'>
        <span className='block mb-2 text-sm text-neutral-300'>Message</span>
        <textarea name='message' required rows={6} className={FIELD} />
      </label>
      <button
        type='submit'
        className='px-8 py-4 bg-neutral-100 text-neutral-950 font-semibold hover:bg-white transition-colors'
      >
        Write the email
      </button>
      <p className='text-sm text-neutral-400'>
        This opens your email app with the message ready to send.
      </p>
    </form>
  );
}
