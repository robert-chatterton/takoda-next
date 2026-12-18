export interface Award {
  title: string;
  organization: string;
  result: 'Winner' | 'Nominee';
  date: string;
  href?: string;
  image?: string; // filename in the gallery/ folder of blob storage
}

export const AWARDS: Award[] = [
  {
    title: 'Rising Star of Maine',
    organization: 'New England Music Awards',
    result: 'Winner',
    date: '2026',
    href: 'https://nemusicawards.com/#recentWinners',
    // TODO(robbie): upload to gallery/, then uncomment.
    // image: 'IMG_5357.JPEG',
  },
  {
    title: 'Best International Solo Act',
    organization: 'Grassroots Music Awards, London',
    result: 'Nominee',
    date: 'January 21, 2027',
    // TODO(robbie): upload to gallery/, then uncomment.
    // This is Jessica's "Screenshot 2026-12-03 at 2.29.09 PM.png", renamed.
    // image: 'grassroots-nomination.png',
  },
];
