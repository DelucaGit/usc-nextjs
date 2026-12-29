import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/pageMetadata'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date() },
    { url: `${SITE_URL}/bli-medlem`, lastModified: new Date() },
    { url: `${SITE_URL}/kontakt`, lastModified: new Date() },
    { url: `${SITE_URL}/medlemskap`, lastModified: new Date() },
    { url: `${SITE_URL}/om-oss`, lastModified: new Date() },
    { url: `${SITE_URL}/provtrana`, lastModified: new Date() },
    { url: `${SITE_URL}/faq`, lastModified: new Date() },
    { url: `${SITE_URL}/schema`, lastModified: new Date() },
    { url: `${SITE_URL}/stodmedlem`, lastModified: new Date() },
    { url: `${SITE_URL}/villkor`, lastModified: new Date() },
  ]
}