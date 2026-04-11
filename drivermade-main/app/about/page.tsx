import PageHeader from "@/components/ui-dlt/PageHeader";
import { CheckCircle2, Trophy, Wrench, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <PageHeader 
        title="About DriverMade" 
        subtitle="The definitive performance and maintenance destination in Abu Dhabi." 
        imageSrc="/images/user_car_2.png"
      />
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16 max-w-6xl">
          <div className="w-full md:w-1/2 relative">
             <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(230,57,70,0.1)]">
                <Image src="/mock-cars/q60_desert.png" alt="Workshop bay" fill className="object-cover" />
             </div>
             <div className="absolute -bottom-8 -right-8 bg-black/80 backdrop-blur-md p-6 rounded-xl border border-white/10">
                <p className="text-3xl font-bold font-heading text-purple-500 mb-1">10+</p>
                <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Years Combined Experience</p>
             </div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-6">Built for enthusiasts, by enthusiasts.</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              DriverMade was founded on a simple principle: high-performance vehicles require specialized care that main dealers struggle to provide. We bridge the gap between aggressive track tuning and reliable daily drivability.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              When you bring your vehicle to DriverMade, you're not just a repair order number. You're working directly with technicians who are as passionate about your car's performance as you are.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="mt-1"><Trophy className="w-6 h-6 text-purple-500" /></div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Uncompromising Quality</h4>
                  <p className="text-gray-400">We utilize OEM diagnostics software, premium lubricants, and genuine parts to ensure flawless reliability.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1"><Wrench className="w-6 h-6 text-purple-500" /></div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Precision Workmanship</h4>
                  <p className="text-gray-400">From a simple oil service to a full Stage 3 turbo upgrade, every bolt is torqued to specification.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1"><ShieldCheck className="w-6 h-6 text-purple-500" /></div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Honest Advice</h4>
                  <p className="text-gray-400">No upselling or fake diagnosis. Just transparent communication and fair pricing for premium services.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
