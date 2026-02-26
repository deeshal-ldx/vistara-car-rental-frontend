"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Phone Numbers",
    details: ["+230 5258 8778", "+230 5250 8778"],
    description: "Available 24/7 for support and bookings",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email Address",
    details: ["resa@vistaracarrental.com"],
    description: "Drop us a line anytime",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Location",
    details: ["Avenue des Hirondelles", "Flic en Flac, Mauritius"],
    description: "Visit our main office",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Working Hours",
    details: ["Mon - Sun: 08:00 - 18:00"],
    description: "24/7 Support Available",
    color: "from-pink-500 to-rose-500",
  },
];

export default function ContactSection() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-200/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/50 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-black text-indigo-600 uppercase tracking-widest mb-3">
            Get In Touch
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
            We're Here to <span className="text-indigo-600">Help</span>
          </h3>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Have a question or need assistance with your booking? Our team is always ready to provide you with the best support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info, index) => (
            <div 
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/20 border border-slate-100 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${info.color} text-white flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                {info.icon}
              </div>
              
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                {info.title}
              </h4>
              
              <div className="space-y-1 mb-4">
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-slate-600 font-medium">
                    {detail}
                  </p>
                ))}
              </div>
              
              <p className="text-sm text-slate-400">
                {info.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
