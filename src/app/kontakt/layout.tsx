import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/kontakt',
  title: 'Kontakta oss – Zenith Kampsport',
  description:
    'Har du frågor om träning, provträning eller medlemskap? Skriv till oss så svarar vi inom 24 timmar.',
});

export default function KontaktLayout({ children }: { children: React.ReactNode }) {
  return children;
}
