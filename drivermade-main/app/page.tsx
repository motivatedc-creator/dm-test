"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight, MessageCircle } from "lucide-react";

import { PixelRocketHero } from "@/components/ui/pixel-rocket-voyager";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { quickServices, brands, maintenanceServices, testimonials, galleryBuilds } from "@/lib/data";
import { ProjectObsidianHover } from "@/components/ui/project-obsidian-hover";

export default function Home() {
  return (
    <main className="bg-black text-white w-full overflow-hidden">

      {/* 1. Primary Hero Section (Rocket) & CTA */}
      <PixelRocketHero />

      {/* 2. Secondary Hero Section (Lines moving behind text) */}
      <BackgroundPaths />

      {/* Stats Section (Demo2-2 original) */}
      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-10 text-center md:grid-cols-3">
          <div>
            <div className="text-5xl font-black text-purple-500">340+</div>
            <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/60">Vehicles Tuned</div>
          </div>
          <div>
            <div className="text-5xl font-black text-purple-500">98%</div>
            <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/60">Client Satisfaction</div>
          </div>
          <div>
            <div className="text-5xl font-black text-purple-500">8+</div>
            <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/60">Years Of Excellence</div>
          </div>
        </div>
      </section>

      {/* 2. Quick Services (From DLT) */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Complete Automotive Solutions</p>
            <h2 className="mb-6 text-4xl font-black uppercase md:text-5xl">Our Services</h2>
            <p className="text-white/70 max-w-2xl mx-auto">From precision engine tuning to comprehensive scheduled maintenance, we offer everything your high-performance vehicle demands.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickServices.map((service, index) => (
              <Link key={index} href={service.href} className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.06] transition-all duration-300 flex flex-col items-start gap-4">
                <div className="p-3 rounded-lg bg-purple-600/20 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors uppercase tracking-wider">{service.title}</h3>
                <p className="text-white/60 leading-relaxed text-sm flex-1">{service.description}</p>
                <div className="flex items-center text-purple-400 text-sm font-semibold mt-4 gap-1 transform translate-x-0 group-hover:translate-x-2 transition-transform uppercase tracking-wider">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Browse By Brand (From DLT) */}
      <section className="py-24 bg-white/[0.02] border-t border-white/10">
        <div className="container mx-auto px-4 text-center max-w-7xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Supported Platforms</p>
          <h2 className="mb-6 text-4xl font-black uppercase md:text-5xl">Choose Your Car Brand</h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-16">We service all major high-performance European and JDM platforms. Select your make to see specialized services.</p>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {brands.map((brand, i) => (
              <Link 
                key={i} 
                href={brand.path}
                className={`rounded-full border border-white/15 bg-black px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white/85 transition hover:border-purple-500 hover:text-white hover:bg-white/[0.05]`}
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Tuning Feature Section (From DLT) */}
      <section className="py-24 border-t border-white/10 overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 space-y-8">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Performance Tuning</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase md:leading-tight">
              Unlock More Power, Response, and Driveability
            </h2>
            <p className="text-white/70 text-lg leading-relaxed">
              Our custom ECU remapping services are developed specifically for the UAE climate and fuel quality. We don't use generic box tunes; every vehicle receives a tailored calibration.
            </p>
            <ul className="space-y-4">
              {[
                "Stage 1 & Stage 2 ECU Calibration",
                "TCU / Gearbox Tuning",
                "Intake, Exhaust & Turbo Upgrades",
                "Dyno-ready data logging"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80 font-medium tracking-wide">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-xs text-white/40 italic border-l-2 border-purple-500/50 pl-4 py-1">
              * Performance results vary depending on vehicle condition and existing hardware compatibility.
            </p>
            <Link href="/tuning" className="inline-flex items-center gap-2 text-white font-bold pb-1 border-b-2 border-purple-600 hover:text-purple-400 transition-colors uppercase tracking-wider text-sm mt-4">
              Explore Tuning Stages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="w-full lg:w-1/2 relative">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-purple-900/30 to-white/5 p-4 md:p-8">
              <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-black">
                <Image src="/images/engine_bay.png" alt="Dyno Tuning" fill className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-600/30 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* 5. Maintenance Section (From DLT) */}
      <section className="py-24 bg-white/[0.02] border-t border-white/10">
        <div className="container mx-auto px-4 max-w-7xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Maintenance</p>
          <h2 className="mb-12 text-4xl font-black uppercase md:text-5xl">Dealer-Level Maintenance Without the Hassle</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {maintenanceServices.map((service, index) => (
              <div key={index} className="flex flex-col items-center text-center p-8 bg-black/40 border border-white/10 rounded-2xl hover:bg-white/[0.04] transition-colors">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 text-purple-400 border border-white/5">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">{service.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us (From DLT -> Demo2-2 style) */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-4 max-w-7xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Why Choose Us</p>
          <h2 className="mb-12 text-4xl font-black uppercase md:text-5xl">Workshop Advantages</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center md:text-left">
            {[
              { title: "Experienced Technicians", desc: "Certified professionals with years of experience on high-performance platforms." },
              { title: "All Under One Roof", desc: "Seamless transition from routine maintenance to full performance builds." },
              { title: "Genuine Quality Parts", desc: "We strictly source genuine OEM and premium aftermarket components." },
              { title: "Transparent Advice", desc: "Honest assessments, clear pricing, no upsells. Just what your car needs." }
            ].map((item, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-xl font-bold text-purple-400 tracking-wide mb-3">{item.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Gallery / Featured Builds (From DLT) */}
      <section className="py-24 bg-white/[0.02] border-t border-white/10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Gallery</p>
              <h2 className="text-4xl font-black uppercase md:text-5xl">Drivermade Builds</h2>
            </div>
            <Link href="/gallery" className="px-6 py-3 border border-white/10 hover:border-purple-500 bg-black text-white rounded-lg transition-colors whitespace-nowrap text-sm uppercase tracking-wider font-semibold">
              View All Builds
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryBuilds.map((build, i) => (
              <div key={i} className="group overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                <div className="relative h-64 overflow-hidden bg-white/5">
                  <Image 
                    src={build.image} 
                    alt={build.model} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" />
                </div>
                <div className="p-6 relative bg-black">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-purple-500 mb-2">{build.result}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{build.model}</h3>
                  <p className="text-white/60 text-sm">{build.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Hover Component Section */}
      <section className="py-24 border-t border-white/10 overflow-hidden bg-black relative">
        <div className="container mx-auto px-4 max-w-7xl text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Interactive Preview</p>
            <h2 className="mb-12 text-4xl font-black uppercase md:text-5xl">Project Obsidian</h2>
            <ProjectObsidianHover 
              imageOne="/projects/porsche-gt3rs.png" 
              imageTwo="/projects/porsche-gt3rs-exploded.png" 
            />
        </div>
      </section>

      {/* 8. Testimonials (From DLT) */}
      <section className="py-24 border-t border-white/10">
        <div className="container mx-auto px-4 max-w-7xl">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Testimonials</p>
            <h2 className="mb-12 text-4xl font-black uppercase md:text-5xl">Trusted by Enthusiasts</h2>
            
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 text-left relative flex flex-col justify-between">
                <div>
                  <div className="text-purple-500 mb-6 flex gap-1">
                    {[...Array(test.rating)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    ))}
                  </div>
                  <p className="text-white/80 italic mb-8 leading-relaxed text-sm">"{test.quote}"</p>
                </div>
                <div>
                  <h4 className="font-bold text-white tracking-wide">{test.name}</h4>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">{test.vehicle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA Booking (From DLT -> Demo2-2 style) */}
      <section className="py-24 relative overflow-hidden bg-purple-900/10 border-t border-purple-500/20">
        <div className="absolute inset-0 bg-[url('/images/user_car_2.png')] opacity-10 bg-cover bg-center mix-blend-screen" />
        
        <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-400">Take Action</p>
          <h2 className="mb-6 text-4xl font-black uppercase md:text-6xl">Ready to Upgrade or Service Your Car?</h2>
          <p className="text-xl text-white/70 mb-10">
            Book your consultation today and experience premium automotive care tailored to your driving style.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="https://wa.me/971561650596"
              target="_blank"
              className="w-full sm:w-auto px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-6 h-6" />
              Book on WhatsApp
            </Link>
            <Link 
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}