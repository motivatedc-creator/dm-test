import PageHeader from "@/components/ui-dlt/PageHeader";
import { tuningStages } from "@/lib/data";
import { CheckCircle2, ChevronRight, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TuningPage() {
  return (
    <>
      <PageHeader 
        title="Performance Tuning" 
        subtitle="Precision ECU calibration for European and JDM platforms." 
        imageSrc="/mock-cars/supra.png"
      />
      
      {/* Why Tuning Matters */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6">Unlock Hidden Potential</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Factory engine calibrations are conservatively designed for varied climates and fuel qualities worldwide. At DriverMade, we custom-calibrate your vehicle's ECU strictly for Abu Dhabi's climate and premium fuels.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              The result? Superior throttle response, immense pulling power, and safe, reliable performance without compromising drivability.
            </p>
            <ul className="space-y-4">
              {['Custom Maps for 98 RON', 'Speed Limiter Removal', 'TCU Tuning for Faster Shifts', 'Pops & Bangs (Optional)'].map((l, i) => (
                <li key={i} className="flex items-center gap-3 text-white font-medium">
                  <CheckCircle2 className="w-5 h-5 text-purple-500" /> {l}
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full md:w-1/2">
             <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <Image src="/mock-cars/bmw.png" alt="Tuning Setup" fill className="object-cover" />
             </div>
          </div>
        </div>
      </section>

      {/* Tuning Stages Grid */}
      <section className="py-24 bg-[#050505] border-t border-white/10">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white text-center mb-16">Tuning Stages</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tuningStages.map((stage, i) => (
              <div key={i} className="flex flex-col bg-white/\[0.04\]/30 border border-white/5 rounded-2xl p-8 hover:border-purple-500 transition-colors relative isolate overflow-hidden group">
                <div className="absolute top-0 right-0 -m-8 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/20 transition-all" z-index="-1" />
                <div className="text-purple-500 font-bold text-sm tracking-widest uppercase mb-2">{stage.stage}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{stage.title}</h3>
                <p className="text-gray-400 flex-1 mb-8">{stage.description}</p>
                
                <div className="space-y-3 pt-6 border-t border-white/10 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Power Gain</span>
                    <span className="text-white font-semibold">{stage.power}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Requirements</span>
                    <span className="text-white font-semibold">{stage.hardware}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Starting Price</span>
                    <span className="text-purple-500 font-semibold">{stage.price}</span>
                  </div>
                </div>
                
                <Link href="/contact" className="w-full py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-lg transition-colors flex justify-center items-center gap-2">
                  Inquire Now <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}