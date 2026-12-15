'use client'
import { createContext, useContext, type ReactNode } from 'react'

export type Lang = 'en' | 'fr'
const LanguageContext = createContext<Lang>('en')

export function LanguageProvider({ children, lang }: { children: ReactNode; lang: Lang }) {
  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return { lang: useContext(LanguageContext) }
}
