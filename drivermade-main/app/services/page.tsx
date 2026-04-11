import PageHeader from "@/components/ui-dlt/PageHeader";
import { quickServices, maintenanceServices } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <>
      <PageHeader 
        title="Our Services" 
        subtitle="Comprehensive automotive care for high-performance and luxury vehicles." 
      />
      
      {/* Performance Services Grid */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-3xl font-bold font-heading text-white border-b border-white/10 pb-4 mb-4">Performance & Tuning</h2>
            <p className="text-gray-400">Unlock your vehicle's true potential with our specialized tuning services.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {quickServices.map((service, i) => (
              <div key={i} className="bg-white/\[0.04\]/20 border border-white/5 rounded-xl p-8 hover:border-purple-500/50 transition-colors">
                <div className="w-12 h-12 rounded bg-purple-600/10 text-purple-500 flex items-center justify-center mb-6">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{service.description}</p>
                <Link href={service.href} className="text-purple-500 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance section moved to /maintenance */}
      
      {/* General CTA */}
      <section className="py-20 bg-purple-600 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6">Need a custom diagnostic or service?</h2>
        <Link href="/contact" className="inline-flex px-8 py-4 bg-white text-black font-bold rounded hover:bg-gray-200 transition-colors">
          Contact the Workshop
        </Link>
      </section>
    </>
  );
}