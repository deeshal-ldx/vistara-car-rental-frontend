import ContactSection from "@/components/Home/ContactSection";

export const metadata = {
  title: "Contact Us | Vistara Car Rental",
  description: "Get in touch with Vistara Car Rental for any inquiries or support in Mauritius.",
};

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 md:pt-24 mt-20 md:mt-24">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-24 mb-16 md:mb-24">
          <div className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[0.95] tracking-tight text-slate-900 uppercase">
              CONTACT <br /> <span className="text-[#1a3626]">VISTARA</span>
            </h1>
          </div>
          <div className="lg:w-1/2">
            <p className="text-sm md:text-base lg:text-lg text-slate-600 font-medium leading-relaxed max-w-xl">
              We're here to make your journey in Mauritius flawless. Whether you have a question about our fleet, need assistance with a booking, or require 24/7 roadside support, our team is just a message away.
            </p>
          </div>
        </div>

        {/* Form & Info Section */}
        <ContactSection />
      </div>
    </div>
  );
}
