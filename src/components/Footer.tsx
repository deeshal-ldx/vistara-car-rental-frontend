import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  Facebook,
  CreditCard, // Placeholder for other payment icons
  ChevronUp,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-black text-white pt-24">
      {/* Top Floating Contact Info Box */}
      <div className="absolute left-1/2 -top-16 w-full max-w-7xl -translate-x-1/2 px-6">
        <div className="bg-[#1a3626] rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-white/10 py-8 px-4 shadow-xl">
          {/* Location */}
          <div className="flex flex-col items-center justify-center p-4 gap-4 text-center">
            <div className="bg-white p-3 rounded-2xl">
              <MapPin className="text-[#c19d60] w-6 h-6" />
            </div>
            <span className="text-sm font-semibold tracking-wider">MAURITIUS</span>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center justify-center p-4 gap-4 text-center">
            <div className="bg-white p-3 rounded-2xl">
              <Phone className="text-[#c19d60] w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm text-gray-300">(+230) 5555555</span>
              <span className="text-sm text-gray-300">booking@vistaracarrentalmauritius.com</span>
            </div>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center justify-center p-4 gap-4 text-center">
            <div className="bg-white p-3 rounded-2xl">
              <Clock className="text-[#c19d60] w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm text-gray-300">MON-SAT 09:00-23:00</span>
              <span className="text-sm text-gray-300 uppercase">Sunday is Closed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 mb-16">
        {/* Left Column */}
        <div className="flex flex-col gap-8">
          <Link href="/" className="inline-block">
            <img
              src="https://vistaracarrentalmauritius.com/wp-content/uploads/2026/01/hifive-logo-1.svg"
              alt="Vistara Car Rental"
              className="h-12 w-auto "
            />
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed max-w-md">
            Our mission is to provide seamless car rental experiences that empower our customers to explore and enhance
            every single trip to the fullest with the most spectacular luxury car rental for the most affordable prices
          </p>
          <div className="flex gap-4 mt-14 md:mt-2">
            <Link
              href="#"
              className="bg-white text-black p-2 rounded hover:bg-gray-200 transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold uppercase tracking-wider relative inline-block pb-4">
              GET OUR APPLICATION
              <span className="absolute bottom-0 left-0 w-8 h-px bg-gray-500"></span>
            </h3>
            <p className="text-sm text-gray-400">
              Experience convenience anytime, anywhere with the official app. Fast – Safe – Easy to use.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm text-gray-400 uppercase tracking-widest">
              PAYMENT METHOD:
            </h4>
            <div className="flex flex-wrap gap-2">
              {/* Payment Method Icons - using placeholder styling to look like the image */}
              <div className="bg-white px-3 py-1.5 rounded text-black text-xs font-bold leading-none flex items-center justify-center h-8">
                VISA
              </div>
              <div className="bg-white px-3 py-1.5 rounded text-[#003087] text-xs font-bold leading-none italic flex items-center justify-center h-8">
                PayPal
              </div>
              <div className="bg-white px-3 py-1.5 rounded text-black flex items-center justify-center h-8 gap-0.5">
                <div className="w-3 h-3 rounded-full bg-red-500 mix-blend-multiply opacity-80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 mix-blend-multiply opacity-80 -ml-1"></div>
              </div>
              <div className="bg-white px-3 py-1.5 rounded flex items-center text-black text-xs h-8 font-serif italic">
                AMEX
              </div>
              <div className="bg-white px-2 py-1.5 rounded flex items-center h-8">
                <div className="w-10 h-4 border border-black rounded-full flex items-center justify-center text-[8px] font-bold text-black">
                  Pay
                </div>
              </div>
              <div className="bg-white px-3 py-1.5 rounded text-[#635BFF] font-bold text-xs h-8 flex items-center">
                stripe
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#1a3626]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 relative">
          <p className="text-xs text-gray-400">
            Copyright © 2025 All Rights Reserved
          </p>

          {/* Vertical Divider in middle for desktop */}
          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-6 bg-white/20"></div>

          <div className="flex items-center gap-6">
            <Link href="/contact" className="text-xs text-gray-400 hover:text-white transition-colors">
              Contact Us
            </Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link href="#" className="text-xs text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <button
              onClick={scrollToTop}
              className="bg-[#c19d60] p-2 hover:bg-[#a88850] transition-colors rounded-sm ml-4"
              aria-label="Scroll to top"
            >
              <ChevronUp className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative dark overlay mimicking the image background gradients */}
      {/* <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-[#111] to-transparent pointer-events-none opacity-50"></div> */}
    </footer>
  );
}
