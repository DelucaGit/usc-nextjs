import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  path: '/stodmedlem',
  title: 'Bli stödmedlem – Zenith Kampsport',
  description:
    'Stöd kampsport för barn, unga och vuxna i Järva. Välj själv vilket belopp du vill bidra med.',
});

export default function StodmedlemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
