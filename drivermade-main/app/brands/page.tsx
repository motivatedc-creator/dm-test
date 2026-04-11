import PageHeader from "@/components/ui-dlt/PageHeader";
import { brands } from "@/lib/data";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function BrandsPage() {
  return (
    <>
      <PageHeader 
        title="Supported Vehicles" 
        subtitle="We specialize in major European and JDM performance platforms." 
        imageSrc="/mock-cars/audi.png"
      />
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {brands.map((brand, i) => (
              <Link 
                key={i} 
                href={brand.path}
                className={`p-6 bg-white/[0.04]/30 border border-white/5 rounded-xl hover:bg-white/[0.04] transition-all flex justify-between items-center group cursor-pointer ${brand.color}`}
              >
                <span className="font-bold text-xl text-white group-hover:text-purple-500 transition-colors">{brand.name}</span>
                <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-purple-500 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
          <div className="mt-16 text-center border-t border-white/10 pt-16">
            <h3 className="text-2xl font-bold font-heading text-white mb-4">Don't see your brand?</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">While we specialize in the brands listed above, we frequently perform routine maintenance and diagnostics on other luxury and performance vehicles. Contact us to confirm compatibility.</p>
            <Link href="/contact" className="px-8 py-4 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-600-dark transition-colors inline-block">
              Inquire About Your Car
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
