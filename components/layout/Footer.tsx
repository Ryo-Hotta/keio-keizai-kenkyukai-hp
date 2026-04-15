import Link from 'next/link'
import { navigation } from '@/data/navigation'
import { siteConfig } from '@/data/siteConfig'

export default function Footer() {
  const lineUrl = siteConfig.contact.line.startsWith('[') ? '#' : siteConfig.contact.line
  const instagramUrl = siteConfig.contact.instagram.startsWith('[') ? '#' : siteConfig.contact.instagram

  return (
    <footer className="bg-keio-navy-900 border-t border-keio-line">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
          {/* Site Map */}
          <div className="lg:col-span-2">
            <h3
              className="text-keio-gold-500 text-xs tracking-widest mb-6"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              SITE MAP
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-keio-ink-200 hover:text-keio-ink-100 text-sm transition-colors"
                >
                  {item.labelJp}
                </Link>
              ))}
            </div>
          </div>

          {/* SNS */}
          <div>
            <h3
              className="text-keio-gold-500 text-xs tracking-widest mb-6"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              SNS
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-keio-ink-200 hover:text-keio-ink-100 text-sm transition-colors"
              >
                LINE 公式アカウント
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-keio-ink-200 hover:text-keio-ink-100 text-sm transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Info */}
          <div>
            <h3
              className="text-keio-gold-500 text-xs tracking-widest mb-6"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              INFO
            </h3>
            <div className="flex flex-col gap-2 text-sm text-keio-ink-200">
              <p>{siteConfig.university}</p>
              <p>{siteConfig.location}</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-keio-line text-center">
          <p className="text-keio-ink-200 text-xs">
            © 2026 {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
