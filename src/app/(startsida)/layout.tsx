import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/',
  title: 'Zenith Kampsport – kampsportsklubb i Järva',
  description:
    'Barn och ungdomar börjar med väntelista och får två provträningar i början av nästa termin. Vuxna kan droppa in utan anmälan. De två första passen är gratis provträningar. Boxning, brottning, BJJ och fys i Husby och Kista.',
});

export default function StartsidaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
