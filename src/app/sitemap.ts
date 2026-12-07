import { MetadataRoute } from 'next'
import { roomsData } from '@/lib/rooms'
import { experiencesData } from '@/lib/experiences'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://jalashay.com'

  const roomUrls: MetadataRoute.Sitemap = Object.keys(roomsData).map((slug) => ({
    url: `${baseUrl}/rooms/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const experienceUrls: MetadataRoute.Sitemap = Object.keys(experiencesData).map((slug) => ({
    url: `${baseUrl}/experiences/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...roomUrls,
    ...experienceUrls,
    {
      url: `${baseUrl}/gallery`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ]
}
