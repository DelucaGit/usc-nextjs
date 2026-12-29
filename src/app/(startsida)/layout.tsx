import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/',
  title: 'Zenith Kampsport – kampsportsklubb i Järva',
  description:
    'Att börja på en ny klubb kan vara ett stort steg. Provträna därför gratis två gånger. Boxning, brottning, BJJ och fys i Husby och Kista.',
});

export default function StartsidaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
