import Link from 'next/link'
import { notFound } from 'next/navigation'
import { workProjects, type WorkProject } from '@/lib/featured-work'
import type { Lang } from '@/lib/LanguageContext'
import { home, workPath } from '@/lib/paths'
import { ProjectView } from './ProjectView'

export type CaseProps = { params: Promise<{ slug: string }> }

export function findProject(slug: string) {
  const project = workProjects.find(p => p.id === slug)
  if (!project) notFound()
  return project
}

export function CaseStudy({ project, lang }: { project: WorkProject; lang: Lang }) {
  const fr = lang === 'fr'
  const other = fr ? 'en' : 'fr'
  return (
    <main className="min-h-screen bg-[#110b1c] text-white px-5 md:px-12 pb-16">
      <ProjectView id={project.id} />
      <div className="mx-auto max-w-6xl">
        <nav className="flex justify-between border-b border-white/20 py-7 text-sm">
          <Link href={home(lang) + '#work'}>← {fr ? 'Nos réalisations' : 'Featured Work'}</Link>
          <Link href={workPath(other, project.id)} hrefLang={other} lang={other}>{fr ? 'English' : 'Français'} ↗</Link>
        </nav>
        <article className="grid gap-10 pt-10 md:pt-16">
          <div className="max-w-3xl">
            <p className="font-mono uppercase text-xs tracking-widest text-[#cfabff]">{project.category[lang]}</p>
            <h1 className="mt-4 text-5xl md:text-6xl leading-tight tracking-tight font-semibold">{project.name}</h1>
            {project.results && <dl className="flex flex-wrap gap-x-10 gap-y-4 mt-8">
              {project.results.map(r => <div key={r.label.en} className="flex flex-col-reverse">
                <dt className="text-sm text-white/80">{r.label[lang]}</dt>
                <dd className="text-4xl">{r.value[lang]}</dd>
              </div>)}
            </dl>}
          </div>
          <section aria-label={fr ? 'Vidéos' : 'Videos'} className="grid grid-cols-[repeat(auto-fit,minmax(min(145px,100%),240px))] items-start gap-5">
            {project.films.map((film) => <figure key={film.id}>
              <video controls playsInline preload="none" aria-label={film.title[lang]} poster={film.poster} src={film.src}
                className="w-full aspect-[9/16] rounded-xl bg-black object-contain" />
              <figcaption className="mt-3 flex flex-wrap justify-between text-sm gap-x-4 gap-y-1">
                <span>{film.title[lang]}</span>
                <a href={'https://www.instagram.com/reel/' + film.id + '/'} target="_blank" rel="noopener noreferrer" className="text-[#cfabff] whitespace-nowrap">Instagram ↗</a>
              </figcaption>
            </figure>)}
          </section>
          <div className="max-w-3xl">
            <h2 className="mt-10 text-xl font-semibold">{fr ? 'À propos du projet' : 'About the project'}</h2>
            {project.description[lang].split('\n\n').map(p => <p key={p} className="mt-4 text-base leading-relaxed text-white/85">{p}</p>)}
            <Link href={home(lang) + '#quote'} className="mt-8 inline-block rounded-full bg-white text-black px-6 py-3 hover:bg-purple-100">
              {fr ? 'Démarrer un projet' : 'Start a project'} ↗
            </Link>
          </div>
        </article>
      </div>
    </main>
  )
}
