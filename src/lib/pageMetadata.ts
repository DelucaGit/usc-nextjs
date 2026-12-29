import type { Metadata } from 'next';

// Servern skickar trafik utan www vidare hit, så det är den här adressen Google ska få.
export const SITE_URL = 'https://www.zenithkampsport.se';

type PageMetadata = {
  path: string;
  title: string;
  description: string;
};

export function pageMetadata({ path, title, description }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
  };
}
