import '@/app/globals.css'
import { LanguageProvider, type Lang } from '@/lib/LanguageContext'
import { site } from '@/lib/paths'

const organization = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': site + '/#organization',
  name: 'RÉPUTÉ', url: site, logo: site + '/images/logo-repute-black.png',
  email: 'hello@wearerepute.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Istanbul', addressCountry: 'TR' },
  sameAs: ['https://www.instagram.com/wearerepute/', 'https://www.linkedin.com/company/reputenewmedia'],
}

export default function SiteLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="min-h-full bg-black text-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <LanguageProvider lang={lang}>{children}</LanguageProvider>
      </body>
    </html>
  )
}
