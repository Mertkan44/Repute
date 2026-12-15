import SiteLayout from '@/components/SiteLayout'

import { site } from '@/lib/paths'

export const metadata = { metadataBase: new URL(site) }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="fr">{children}</SiteLayout>
}
