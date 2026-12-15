import { CaseStudy, findProject, type CaseProps } from '@/components/CaseStudy'
import { metadataFor } from '@/lib/seo'
import { workProjects } from '@/lib/featured-work'

export const dynamicParams = false
export function generateStaticParams() {
  return workProjects.map(({ id }) => ({ slug: id }))
}

export async function generateMetadata({ params }: CaseProps) {
  return metadataFor('en', findProject((await params).slug))
}

export default async function Page({ params }: CaseProps) {
  return <CaseStudy lang="en" project={findProject((await params).slug)} />
}
