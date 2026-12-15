import type { Lang } from './LanguageContext'

export const site = 'https://repute-bice.vercel.app'
export const home = (lang: Lang) => lang === 'en' ? '/' : '/fr'
export const workPath = (lang: Lang, id: string) =>
  (lang === 'fr' ? '/fr' : '') + '/work/' + id
