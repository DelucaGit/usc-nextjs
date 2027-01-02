import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/',
  title: 'Zenith Kampsport – kampsportsklubb i Järva',
  description:
    'Att börja på en ny klubb kan vara ett stort steg. Provträna gratis två gånger i början av terminen. Boxning, brottning, BJJ och fys i Husby och Kista.',
});

export default function StartsidaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
