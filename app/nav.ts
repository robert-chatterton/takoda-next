import {
  Music,
  MicVocal,
  UserRound,
  Image as ImageIcon,
  Share2,
} from 'lucide-react';

// Shared by the top nav, the mobile menu and the mobile home page buttons.
export const NAV_LINKS = [
  { href: '/music', label: 'music', icon: Music },
  { href: '/upcoming-shows', label: 'upcoming shows', icon: MicVocal },
  { href: '/gallery', label: 'gallery', icon: ImageIcon },
  { href: '/media', label: 'media', icon: Share2 },
  { href: '/bio', label: 'bio', icon: UserRound },
];
