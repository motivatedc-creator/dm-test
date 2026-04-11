"use client";

import PageHeader from "@/components/ui-dlt/PageHeader";
import { useState, useEffect } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Share2, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [vehicle, setVehicle] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const subServiceOptions: Record<string, string[]> = {
    "ECU Tuning": ["Stage 1 Custom Tune", "Stage 2 Custom Tune", "Stage 3 (Big Turbo)", "TCU / Gearbox Tuning", "Pop & Bang / Burble Tune"],
    "Routine Maintenance": ["Engine Oil Service", "Brake Pads & Discs", "Suspension Inspection", "AC Service", "Battery Replacement", "Cooling System"],
    "Diagnostics": ["Full Computer Check", "Check Engine Light Check", "Pre-Purchase Inspection", "Drivetrain Diagnostics", "Electrical Troubleshooting"],
    "Performance Parts": ["Performance Exhausts", "Intakes & Cooling", "Suspension Upgrades", "Brake Upgrades", "Wheels & Tires"]
  };

  useEffect(() => {
    // Read the query parameters safely in the client
    const params = new URLSearchParams(window.location.search);
    const brandParam = params.get("brand");
    if (brandParam) {
      setVehicle(brandParam + " ");
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const firstName = formData.get("firstName");
    const lastName = formData.get("lastName");
    const phone = formData.get("phone");
    const vehicle = formData.get("vehicle");
    const service = formData.get("service");
    const subService = formData.get("subService");
    const message = formData.get("message");

    const finalService = subService ? `${service} (${subService})` : service;

    const text = `*New Consultation Request* 🏎️ \n\n*Name:* ${firstName} ${lastName}\n*Phone:* ${phone}\n*Vehicle:* ${vehicle}\n*Service Required:* ${finalService}\n\n*Details:* ${message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/971561650596?text=${encodedText}`;

    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.open(whatsappUrl, "_blank");
    }, 800);
  };

  return (
    <>
      <PageHeader 
        title="Contact & Bookings" 
        subtitle="Get in touch with Abu Dhabi's elite performance garage." 
        imageSrc="/mock-cars/amg.png"
      />
      
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Form */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl font-bold font-heading text-white mb-8">Request a Consultation</h2>
              {isSuccess ? (
                <div className="bg-purple-600/10 border border-purple-500/50 rounded-xl p-8 text-center animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 bg-purple-600/20 text-purple-500 mx-auto rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Request Received!</h3>
                  <p className="text-gray-300">Thank you for reaching out. One of our performance specialists will contact you shortly via phone or WhatsApp.</p>
                </div>
              ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">First Name</label>
                    <input required name="firstName" type="text" className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Last Name</label>
                    <input required name="lastName" type="text" className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Phone Number (WhatsApp Preferred)</label>
                  <input required name="phone" type="tel" className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" placeholder="+971 50 000 0000" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Vehicle Make, Model & Year</label>
                  <input required name="vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)} type="text" className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" placeholder="e.g. BMW M340i 2022" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Service Category</label>
                  <select required value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} name="service" className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none cursor-pointer">
                    <option value="" disabled className="bg-[#111] text-gray-400">Select a category...</option>
                    <option value="ECU Tuning" className="bg-[#111] text-white">ECU Tuning</option>
                    <option value="Routine Maintenance" className="bg-[#111] text-white">Routine Maintenance</option>
                    <option value="Diagnostics" className="bg-[#111] text-white">Diagnostics</option>
                    <option value="Performance Parts" className="bg-[#111] text-white">Performance Parts</option>
                    <option value="Other" className="bg-[#111] text-white">Other</option>
                  </select>
                </div>

                {selectedCategory && selectedCategory !== "Other" && subServiceOptions[selectedCategory] && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-sm font-medium text-gray-400">Specific {selectedCategory} Option</label>
                    <select required defaultValue="" name="subService" className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none cursor-pointer">
                      <option value="" disabled className="bg-[#111] text-gray-400">Select specific option...</option>
                      {subServiceOptions[selectedCategory].map((opt) => (
                        <option key={opt} value={opt} className="bg-[#111] text-white">{opt}</option>
                      ))}
                      <option value="Other" className="bg-[#111] text-white">Other</option>
                    </select>
                  </div>
                )}
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Message / Details</label>
                  <textarea required name="message" rows={4} className="w-full bg-white/[0.04] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" placeholder="Describe the current state of your vehicle or modifications you are looking for..." />
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-purple-600 hover:bg-purple-600-dark text-white font-bold py-4 rounded-lg transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : "Submit Request" }
                </button>
              </form>
              )}
            </div>
            
            {/* Contact Info & Map */}
            <div className="w-full lg:w-1/2 flex flex-col gap-12">
              <div className="bg-white/[0.04]/30 border border-white/5 rounded-2xl p-8 space-y-8">
                <h3 className="text-2xl font-bold font-heading text-white">Direct Contact</h3>
                
                <Link href="https://wa.me/971561650596" target="_blank" className="flex items-center gap-4 bg-[#25D366]/10 p-4 rounded-lg hover:bg-[#25D366]/20 transition-colors border border-[#25D366]/20 group">
                  <div className="bg-[#25D366] p-3 rounded-full text-white group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">WhatsApp Us</h4>
                    <p className="text-[#25D366] text-sm">+971 56 165 0596</p>
                  </div>
                </Link>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 text-gray-400">
                    <MapPin className="w-6 h-6 text-purple-500 shrink-0" />
                    <div>
                      <h4 className="font-bold text-white mb-1">Location</h4>
                      <p>Al Quoz Industrial Area<br />Abu Dhabi, United Arab Emirates</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 text-gray-400">
                    <Clock className="w-6 h-6 text-purple-500 shrink-0" />
                    <div>
                      <h4 className="font-bold text-white mb-1">Working Hours</h4>
                      <p>Monday - Saturday: 9:00 AM - 7:00 PM<br />Sunday: Closed</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 text-gray-400">
                    <Phone className="w-6 h-6 text-purple-500 shrink-0" />
                    <div>
                      <h4 className="font-bold text-white mb-1">Call Us</h4>
                      <p>+971 56 165 0596</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 text-gray-400">
                    <Share2 className="w-6 h-6 text-purple-500 shrink-0" />
                    <div>
                      <h4 className="font-bold text-white mb-1">Instagram</h4>
                      <Link href="https://www.instagram.com/drivermade.co?igsh=MTR4b29zbTlsMjl6aA==" className="hover:text-purple-500 transition-colors">@drivermade.co</Link>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Google Maps */}
             <div className="relative w-full h-64 rounded-2xl border border-white/5 overflow-hidden group">
              <iframe
                src="https://maps.google.com/maps?q=24.352563602452737, 54.48872410643254&z=17&output=embed"
                 className="w-full h-full border-0"
                  loading="lazy"
                      />

                     <div className="absolute bottom-3 left-3 bg-black/70 px-3 py-1 rounded-lg text-xs text-white">
                       DriverMade Location
                      </div>
            </div>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}
