import PageHeader from "@/components/ui-dlt/PageHeader";
import { maintenanceServices } from "@/lib/data";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function MaintenancePage() {
  return (
    <>
      <PageHeader 
        title="Routine Maintenance" 
        subtitle="Keep your performance vehicle running at factory perfection." 
        imageSrc="/mock-cars/bmw.png"
      />
      
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-6">Why Trust Us With Your Maintenance?</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-12 text-balance">
            Main dealer servicing often lacks the personal touch and deep care enthusiasts demand. At DriverMade, we offer an honest, transparent approach to routine maintenance using the latest factory diagnostic tools and genuine or superior-grade aftermarket parts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Genuine Parts', 'Factory Diagnostics', 'Transparent Pricing', 'Performance Oil', 'Detailed Inspections'].map((feature, i) => (
              <div key={i} className="px-5 py-2 bg-white/[0.04]/50 border border-white/10 rounded-full flex items-center gap-2 text-sm font-semibold text-white">
                <CheckCircle2 className="w-4 h-4 text-purple-500" /> {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#050505] border-t border-white/10">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {maintenanceServices.map((service, i) => (
                <Link 
                  href="/contact" 
                  key={i} 
                  className="flex flex-col bg-black/40 border border-white/5 rounded-2xl p-8 hover:border-purple-500/30 hover:bg-white/[0.02] transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-full bg-purple-600/10 text-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                </Link>
              ))}
            </div>
         </div>
      </section>
    </>
  );
}
