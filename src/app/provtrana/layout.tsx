import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/provtrana',
  title: 'Provträning – Zenith Kampsport',
  description:
    'Barn och ungdomar provtränar två gånger i början av nästa termin, efter plats från väntelistan. Vuxna kan droppa in utan anmälan. De två första passen är gratis provträningar.',
});

export default function ProvtranaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
