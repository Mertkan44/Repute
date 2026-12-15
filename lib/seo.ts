import type { Metadata } from 'next'
import type { Lang } from './LanguageContext'
import { type WorkProject } from './featured-work'
import { site, home, workPath } from './paths'

const copy = {
  en: {
    title: 'RÉPUTÉ | Social Media & UGC Agency in Istanbul',
    description: 'Explore social media strategy, influencer campaigns, UGC and video production by RÉPUTÉ, a creative agency based in Istanbul working worldwide.',
  },
  fr: {
    title: 'RÉPUTÉ | Agence social media et UGC à Istanbul',
    description: 'Découvrez les projets de stratégie social media, marketing d’influence, UGC et production vidéo de RÉPUTÉ, agence créative basée à Istanbul.',
  },
}

export function metadataFor(lang: Lang, project?: WorkProject): Metadata {
  const path = (l: Lang) => project ? workPath(l, project.id) : home(l)
  const title = project ? [project.name, project.category[lang], 'RÉPUTÉ'].join(' | ') : copy[lang].title
  const description = project
    ? (lang === 'fr' ? 'Découvrez le projet ' : 'Explore ') + project.name + ' · ' +
      project.category[lang] + ' | RÉPUTÉ. ' + project.films.map(f => f.title[lang]).join(' · ')
    : copy[lang].description
  const images = [project?.cover ?? '/opengraph-image']
  return {
    metadataBase: new URL(site), title, description,
    alternates: { canonical: path(lang), languages: { en: path('en'), fr: path('fr'), 'x-default': path('en') } },
    openGraph: { title, description, type: project ? 'article' : 'website', siteName: 'RÉPUTÉ', url: path(lang), locale: lang === 'fr' ? 'fr_FR' : 'en_US', images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
