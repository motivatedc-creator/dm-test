import { quickServices } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ChevronRight, Zap } from "lucide-react";

// Generate static paths for all services
export function generateStaticParams() {
  return quickServices.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = quickServices.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // Get related services (other services)
  const relatedServices = quickServices.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-purple-600/15 via-background to-background overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-600/10 via-transparent to-transparent" />
        <div className="container relative z-10 mx-auto px-4 max-w-5xl">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-purple-500 transition-colors mb-8 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Services
          </Link>

          <div className="flex items-start gap-6">
            <div className="hidden md:flex w-16 h-16 rounded-xl bg-purple-600/10 border border-purple-500/20 text-purple-500 items-center justify-center shrink-0">
              <service.icon className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">
                {service.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed">
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Description */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Main Content */}
            <div className="w-full lg:w-2/3">
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-white mb-8">
                Overview
              </h2>
              {service.longDescription.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-gray-400 text-lg leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Sidebar CTA */}
            <div className="w-full lg:w-1/3">
              <div className="sticky top-28 bg-white/\[0.04\]/30 border border-white/10 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-4">
                  Interested in {service.title}?
                </h3>
                <p className="text-gray-400 text-sm mb-6">
                  Get a personalized quote from our performance specialists. We'll walk you through the best options for your vehicle.
                </p>
                <Link
                  href="/contact"
                  className="w-full py-4 bg-purple-600 hover:bg-purple-600-dark text-white font-bold rounded-lg transition-colors flex justify-center items-center gap-2 mb-3"
                >
                  Request a Quote
                </Link>
                <Link
                  href="https://wa.me/971561650596"
                  target="_blank"
                  className="w-full py-4 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 font-bold rounded-lg transition-colors flex justify-center items-center gap-2"
                >
                  WhatsApp Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-[#050505] border-t border-white/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Features */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-white mb-8">
                What's Included
              </h2>
              <ul className="space-y-4">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-purple-600/10 border border-purple-500/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-purple-600/20 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-purple-500" />
                    </div>
                    <span className="text-gray-300 text-base leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-white mb-8">
                Key Benefits
              </h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-white/10 transition-colors">
                      <Zap className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-gray-300 text-base leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 bg-black border-t border-white/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold font-heading text-white mb-10">
            Explore Other Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((related, i) => (
              <Link
                key={i}
                href={related.href}
                className="group p-6 rounded-xl bg-white/\[0.04\]/30 border border-white/5 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-3 rounded-lg bg-purple-600/10 text-purple-500 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 w-fit mb-4">
                  <related.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-purple-500 transition-colors mb-2">
                  {related.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {related.description}
                </p>
                <div className="flex items-center text-purple-500 text-sm font-semibold gap-1 group-hover:translate-x-1 transition-transform">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-purple-600 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6">
          Ready to get started?
        </h2>
        <p className="text-white/80 max-w-xl mx-auto mb-8 text-lg">
          Book your {service.title.toLowerCase()} consultation today and experience premium automotive care.
        </p>
        <Link
          href="/contact"
          className="inline-flex px-8 py-4 bg-white text-black font-bold rounded hover:bg-gray-200 transition-colors"
        >
          Contact the Workshop
        </Link>
      </section>
    </>
  );
}