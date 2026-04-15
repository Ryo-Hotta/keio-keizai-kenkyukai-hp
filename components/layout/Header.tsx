'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { navigation } from '@/data/navigation'
import { siteConfig } from '@/data/siteConfig'
import CTAButton from '@/components/common/CTAButton'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-keio-navy-900/95 backdrop-blur-md border-b border-keio-line'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo / Site Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="font-serif-jp text-xl text-keio-ink-100 group-hover:text-keio-gold-400 transition-colors">
            {siteConfig.name}
          </span>
          <span
            className="hidden sm:inline text-keio-gold-500 text-xs tracking-widest font-inter uppercase"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            {siteConfig.nameEn}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-keio-ink-200 hover:text-keio-ink-100 text-sm tracking-wider transition-colors group"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              {item.labelEn}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-keio-gold-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <CTAButton href="/join" variant="primary">
            入会応募
          </CTAButton>
        </div>

        {/* Mobile Hamburger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label="メニューを開く"
            >
              <span className="w-6 h-px bg-keio-ink-100 block" />
              <span className="w-6 h-px bg-keio-ink-100 block" />
              <span className="w-6 h-px bg-keio-ink-100 block" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-keio-navy-800 border-keio-line w-72">
            <nav className="flex flex-col gap-6 mt-12">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex flex-col gap-0.5 group"
                >
                  <span
                    className="text-keio-gold-500 text-xs tracking-widest"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {item.labelEn}
                  </span>
                  <span className="text-keio-ink-100 text-lg group-hover:text-keio-gold-400 transition-colors">
                    {item.labelJp}
                  </span>
                </Link>
              ))}
              <div className="pt-4">
                <CTAButton href="/join" variant="primary">
                  入会応募
                </CTAButton>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
