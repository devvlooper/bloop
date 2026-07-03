import {
  Tv,
  Music,
  Gamepad2,
  BookOpen,
  Download,
  Share2,
  GraduationCap,
  LayoutGrid
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'streaming', label: 'Streaming', icon: Tv, path: '/streaming' },
  { id: 'music', label: 'Music / Podcasts / Radio', icon: Music, path: '/music' },
  { id: 'gaming', label: 'Gaming / Emulation', icon: Gamepad2, path: '/gaming' },
  { id: 'books', label: 'Books / Comics / Manga', icon: BookOpen, path: '/books' },
  { id: 'downloading', label: 'Downloading', icon: Download, path: '/downloading' },
  { id: 'torrenting', label: 'Torrenting', icon: Share2, path: '/torrenting' },
  { id: 'educational', label: 'Educational', icon: GraduationCap, path: '/educational' },
  { id: 'miscellaneous', label: 'Miscellaneous', icon: LayoutGrid, path: '/miscellaneous' },
];
