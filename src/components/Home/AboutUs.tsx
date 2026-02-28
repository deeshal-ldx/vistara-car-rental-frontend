"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MoveRight, ShieldCheck, CalendarRange, Headphones } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Unlimited Mileage",
    description:
      "To give you complete freedom while exploring the island, all our rentals include unlimited mileage, allowing you to drive across Mauritius without worrying about extra distance charges.",
  },
  {
    icon: <CalendarRange className="w-6 h-6" />,
    title: "Flexible pick up and drop off time",
    description:
      "At Vistara Car Rental Mauritius, we understand that travel plans can change. That's why we offer flexible pick-up and drop-off times to suit your schedule.",
  },
  {
    icon: <Headphones className="w-6 h-6" />,
    title: "24/7 Customer Support",
    description:
      "We are always available to assist you — anytime, day or night — via phone, WhatsApp, or email for any questions, emergencies, or roadside help.",
  },
];

export default function AboutUs() {
  return (
    <section className="py-0 md:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto p-6 bg-slate-100 rounded-md">
        <div className="grid grid-cols-1 bg-white p-6 rounded-md lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
                ABOUT VISTARA
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-4 leading-tight">
                Vistara is your Best Choice <br /> for Rentals
              </h2>
              <div className="w-[100%] h-[1px] bg-gray-200 mt-6" />
            </div>

            <p className="text-slate-500 text-sm leading-relaxed max-w-xl">
              Vistara Car Rental, your trusted travel partner in Mauritius. We're a young and passionate car rental company with one goal — to make your island journey smooth, safe, and memorable.
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-[#1a2e23] group-hover:bg-[#1a2e23] group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link 
              href="/about-us" 
              className="inline-flex items-center gap-2 px-10 py-3 bg-[#1a2e23] text-white rounded-lg hover:bg-emerald-900 transition-colors group"
            >
              <span className="text-sm font-semibold tracking-wide">About Us</span>
              <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right Image Column */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop"
                alt="Happy customer in Vistara car"
                width={800}
                height={1000}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Added a subtle decorative element behind image to match premium feel */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-400/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-emerald-900/10 rounded-full blur-3xl -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}