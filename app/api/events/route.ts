import { readJson } from '@/lib/request'
import { workProjects } from '@/lib/featured-work'

export async function POST(request: Request) {
  const event = await readJson(request, 256)
  if (!event || (event.lang !== 'en' && event.lang !== 'fr')) return new Response(null, { status: 400 })
  const { lang } = event
  if (event.event === 'form_start') {
    console.info({ event: 'form_start', lang })
  } else if (event.event === 'project_view' && workProjects.some(p => p.id === event.project)) {
    console.info({ event: 'project_view', lang, project: event.project })
  } else {
    return new Response(null, { status: 400 })
  }
  return new Response(null, { status: 204 })
}
