import type { MetadataRoute } from 'next'
import { site, home, workPath } from '@/lib/paths'
import { workProjects } from '@/lib/featured-work'

export default function sitemap(): MetadataRoute.Sitemap {
  return (['en', 'fr'] as const).flatMap(lang =>
    [home(lang), ...workProjects.map(p => workPath(lang, p.id))].map(path => ({ url: site + path }))
  )
}
