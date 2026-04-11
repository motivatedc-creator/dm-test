import PageHeader from "@/components/ui-dlt/PageHeader";
import { galleryBuilds } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";

export default function GalleryPage() {
  return (
    <>
      <PageHeader 
        title="Gallery & Builds" 
        subtitle="A look inside our workshop and recent performance projects." 
        imageSrc="/mock-cars/supra.png"
      />

      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {galleryBuilds.map((build, i) => (
              <Link
                key={i}
                href={`/builds/${build.slug}`}
                className="group relative block aspect-square md:aspect-[4/5] overflow-hidden rounded-xl bg-white/[0.04] border border-white/5"
              >
                <Image 
                  src={build.image} 
                  alt={build.model} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105" 
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="inline-block px-3 py-1 bg-purple-600/20 border border-purple-500 text-purple-500 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
                    {build.result}
                  </span>

                  <h3 className="text-2xl font-bold font-heading text-white mb-2">
                    {build.model}
                  </h3>

                  <p className="text-gray-300 font-medium">
                    {build.service}
                  </p>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>
    </>
  );
}