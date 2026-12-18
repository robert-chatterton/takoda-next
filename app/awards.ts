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
    image: 'IMG_5357.JPEG',
  },
  {
    title: 'Best International Solo Act',
    organization: 'Grassroots Music Awards, London',
    result: 'Nominee',
    date: 'January 21, 2027',
    image: 'grassroots-nomination.png',
  },
];
