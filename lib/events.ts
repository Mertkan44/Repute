import type { Lang } from './LanguageContext'

export function track(event: 'project_view' | 'form_start', lang: Lang, project?: string) {
  if (process.env.NODE_ENV !== 'production') return
  void fetch('/api/events', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, lang, project }), keepalive: true, credentials: 'omit',
  }).catch(() => { /* Measurement must not interrupt the visitor. */ })
}
