"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { galleryBuilds } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function BuildDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const build = galleryBuilds.find((item) => item.slug === slug);

  if (!build) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black px-4 pb-10 pt-24 text-white">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="sticky top-20 z-40 mb-6 w-fit"
        >
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/70 backdrop-blur-md px-4 py-2 text-sm text-zinc-300 shadow-lg transition hover:border-white/20 hover:text-white"
          >
            <ArrowLeft size={16} />
            <span>Back to Builds</span>
          </Link>
        </motion.div>

        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="mb-3 text-[11px] uppercase tracking-[0.45em] text-purple-400">
              {build.eyebrow}
            </p>

            <h1 className="text-4xl font-black uppercase tracking-wide md:text-6xl">
              {build.pageTitle}
            </h1>

            <p className="mt-3 text-base text-zinc-400 md:text-xl">
              {build.pageSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-orange-500/30 bg-zinc-950 px-6 py-5 text-center">
              <p className="mb-2 text-[10px] uppercase tracking-[0.35em] text-zinc-500">
                Build
              </p>
              <p className="text-2xl font-bold">{build.specCards.build}</p>
            </div>

            <div className="rounded-2xl border border-orange-500/30 bg-zinc-950 px-6 py-5 text-center">
              <p className="mb-2 text-[10px] uppercase tracking-[0.35em] text-zinc-500">
                Engine
              </p>
              <p className="text-2xl font-bold">{build.specCards.engine}</p>
            </div>

            <div className="rounded-2xl border border-orange-500/30 bg-zinc-950 px-6 py-5 text-center">
              <p className="mb-2 text-[10px] uppercase tracking-[0.35em] text-zinc-500">
                Aero
              </p>
              <p className="text-2xl font-bold">{build.specCards.aero}</p>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            {build.sections.map((section, index) => (
              <section
                key={index}
                className="overflow-hidden rounded-2xl border border-orange-500/30 bg-[#0a0a0a]"
              >
                <div className="border-b border-orange-500/20 bg-[linear-gradient(180deg,rgba(120,60,10,0.28),rgba(60,25,0,0.18))] px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-[0.35em] text-orange-400">
                    {section.title}
                  </p>
                </div>

                <ul className="divide-y divide-white/5">
                  {section.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="px-5 py-4 text-sm text-zinc-200 md:text-base"
                    >
                      <span className="mr-3 text-orange-400">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-zinc-500">
            {build.footerNote}
          </p>
        </div>
      </div>
    </main>
  );
}