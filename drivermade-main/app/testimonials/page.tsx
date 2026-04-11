import PageHeader from "@/components/ui-dlt/PageHeader";
import { testimonials } from "@/lib/data";

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader 
        title="Testimonials" 
        subtitle="Hear directly from the enthusiasts who trust us with their vehicles." 
        imageSrc="/mock-cars/bmw.png"
      />
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((test, i) => (
              <div key={i} className="p-10 rounded-2xl bg-white/[0.04]/30 border border-white/5 hover:border-purple-500/50 transition-colors">
                <div className="text-purple-500 mb-6 flex gap-1">
                  {[...Array(test.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <p className="text-gray-300 text-lg italic mb-8 leading-relaxed">"{test.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center font-bold text-xl text-purple-500">{test.name[0]}</div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{test.name}</h4>
                    <p className="text-sm text-gray-500 font-medium">{test.vehicle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
