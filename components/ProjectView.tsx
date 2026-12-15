'use client'
import { useEffect } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import { track } from '@/lib/events'

export function ProjectView({ id }: { id: string }) {
  const { lang } = useLanguage()
  useEffect(() => { track('project_view', lang, id) }, [lang, id])
  return null
}
