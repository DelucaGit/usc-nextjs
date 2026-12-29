import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/bli-medlem',
  title: 'Bli medlem – Zenith Kampsport',
  description:
    'Anmäl dig till Zenith Kampsport i Järva. Fakturan kommer via mejl och du kan använda ditt friskvårdsbidrag.',
});

export default function BliMedlemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
