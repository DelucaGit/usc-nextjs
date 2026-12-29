import type { Metadata } from 'next';

// Servern skickar trafik utan www vidare hit, så det är den här adressen Google ska få.
export const SITE_URL = 'https://www.zenithkampsport.se';

// Bilden som visas när någon delar en länk till hemsidan.
const SHARE_IMAGE = {
  url: `${SITE_URL}/img/delningsbild.jpg`,
  width: 1200,
  height: 630,
  alt: 'Zenith Kampsports logotyp',
};

type PageMetadata = {
  path: string;
  title: string;
  description: string;
};

export function pageMetadata({ path, title, description }: PageMetadata): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'sv_SE',
      siteName: 'Zenith Kampsport',
      url,
      title,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE.url] },
  };
}
