import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/',
  title: 'Zenith Kampsport – kampsportsklubb i Järva',
  description:
    'Att börja på en ny klubb kan vara ett stort steg. Vuxna provtränar gratis två gånger utan anmälan. Boxning, brottning, BJJ och fys i Husby och Kista.',
});

export default function StartsidaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
