import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import Script from 'next/script'
import { MessageCircle } from 'lucide-react'
import { MobileNav } from '@/components/ui/MobileNav'
import { CursorTracer } from '@/components/ui/cursor-tracer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DriverMade - Performance Tuning',
  description: 'Abu Dhabi Premiere Performance Garage',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white min-h-screen flex flex-col`}>
        <Script id="google-tag-manager" strategy="afterInteractive">
  {`
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-TFV4NV7S');
  `}
</Script>
<noscript>
  <iframe
    src="https://www.googletagmanager.com/ns.html?id=GTM-TFV4NV7S"
    height="0"
    width="0"
    style={{ display: 'none', visibility: 'hidden' }}
    title="Google Tag Manager"
  />
</noscript>

        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '929659116134974');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=929659116134974&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-md">
          <div className="relative mx-auto flex w-full max-w-[1900px] items-center justify-between px-4 py-4 md:px-8">
            {/* Logo - Left */}
            <div className="flex items-center z-10">
               <Link href="/" className="text-xl md:text-2xl font-extrabold tracking-widest uppercase">
                 DRIVER<span className="text-purple-500">MADE</span>
               </Link>
            </div>

            {/* Navigation - Centered (Desktop) */}
            <nav className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 hidden lg:flex items-center xl:gap-8 gap-5 text-sm font-semibold text-white/80 whitespace-nowrap">
               <Link href="/" className="hover:text-purple-400 transition-colors">Home</Link>
               <Link href="/about" className="hover:text-purple-400 transition-colors">About</Link>
               <Link href="/services" className="hover:text-purple-400 transition-colors">Services</Link>
               <Link href="/tuning" className="hover:text-purple-400 transition-colors">Tuning</Link>
               <Link href="/maintenance" className="hover:text-purple-400 transition-colors">Maintenance</Link>
               <Link href="/brands" className="hover:text-purple-400 transition-colors">Brands</Link>
               <Link href="/projects" className="hover:text-purple-400 transition-colors">Projects</Link>
               <Link href="/gallery" className="hover:text-purple-400 transition-colors">Gallery</Link>
            </nav>

          {/* CTAs - Right */}
<div className="flex items-center gap-4 xl:gap-6 z-10">
  <Link
    href="/contact"
    className="rounded-md bg-purple-500 hover:bg-purple-400 px-6 py-2.5 text-sm font-bold text-white transition-colors whitespace-nowrap hidden sm:block"
  >
    Book Now
  </Link>

  <div className="w-px h-6 bg-white/10 hidden md:block"></div>

  <Link href="https://wa.me/971561650596" target="_blank" className="hidden md:flex items-center gap-2 hover:text-[#25D366] transition-colors whitespace-nowrap font-medium text-sm">
    <MessageCircle className="w-5 h-5" />
    WhatsApp
  </Link>

  <MobileNav />

</div>
</div>
</header>

        <CursorTracer />

        <main className="flex-grow">
          {children}
        </main>

        <footer className="border-t border-white/10 px-6 py-8 mt-auto text-center text-sm text-white/50 bg-black">
          © 2026 DriverMade. All rights reserved.
        </footer>
      </body>
    </html>
  )
}
