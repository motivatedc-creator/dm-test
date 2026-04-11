'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, MessageCircle } from 'lucide-react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/tuning', label: 'Tuning' },
  { href: '/maintenance', label: 'Maintenance' },
  { href: '/brands', label: 'Brands' },
  { href: '/projects', label: 'Projects' },
  { href: '/gallery', label: 'Gallery' },
]

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden flex items-center z-10">
      {/* Hamburger button */}
      <button
        onClick={() => setOpen(!open)}
        className="text-white p-2 rounded-md hover:bg-white/10 transition-colors"
        aria-label="Toggle menu"
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-b border-white/10">
          <nav className="flex flex-col px-4 py-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-semibold text-white/80 hover:text-purple-400 border-b border-white/5 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTAs inside menu */}
          <div className="flex gap-3 px-4 py-4">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex-1 text-center rounded-md bg-purple-500 hover:bg-purple-400 px-4 py-2.5 text-sm font-bold text-white transition-colors"
            >
              Book Now
            </Link>
            <Link
              href="https://wa.me/971561650596"
              target="_blank"
              onClick={() => setOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 rounded-md border border-white/20 hover:border-[#25D366] hover:text-[#25D366] px-4 py-2.5 text-sm font-medium text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
