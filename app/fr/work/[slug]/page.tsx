import { CaseStudy, findProject, type CaseProps } from '@/components/CaseStudy'
import { metadataFor } from '@/lib/seo'
import { workProjects } from '@/lib/featured-work'

export const dynamicParams = false
export function generateStaticParams() {
  return workProjects.map(({ id }) => ({ slug: id }))
}

export async function generateMetadata({ params }: CaseProps) {
  return metadataFor('fr', findProject((await params).slug))
}

export default async function Page({ params }: CaseProps) {
  return <CaseStudy lang="fr" project={findProject((await params).slug)} />
}
