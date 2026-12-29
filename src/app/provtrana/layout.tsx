import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/provtrana',
  title: 'Provträna gratis – Zenith Kampsport',
  description:
    'Testa boxning, brottning eller BJJ två gånger gratis i mån av plats. Du behöver inte vara i form för att börja.',
});

export default function ProvtranaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
