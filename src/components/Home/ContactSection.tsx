"use client"
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { createLead } from "@/lib/leadService";

const contactInfo = [
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Phone",
    details: "(+230) 5555555",
    color: " text-[#d59f54]",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email",
    details: "booking@vistaracarrentalmauritius.com",
    color: "text-[#d59f54]",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Location",
    details: "Mauritius",
    color: "text-[#d59f54]",
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
    isAgreed: false,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      await createLead({
        ...formData,
        source: "contact_us_form",
      });
      setSuccess(true);
      setFormData({ fullName: "", email: "", message: "", isAgreed: false });
    } catch (err: any) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Content & Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-sm font-black text-[#d59f54] uppercase tracking-widest mb-3">
                Get In Touch
              </h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6">
                Have Questions? <br />
                <span className="text-[#1a3626]">Let's Connect.</span>
              </h3>
              <p className="text-lg text-slate-600 font-medium max-w-lg">
                Our team is available 24/7 to assist you with your car rental needs in Mauritius.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-6 group">
                  <div className={`w-12 h-12 rounded-2xl ${info.color} flex items-center justify-center shrink-0 transition-transform group-hover:scale-110`}>
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                      {info.title}
                    </p>
                    <p className="font-bold text-slate-900">
                      {info.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>

    
          </div>

          {/* Right: Form */}
          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-50/50 rounded-[3rem] blur-2xl" />
            <div className="relative bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-indigo-100/50 border border-slate-100">
              {success ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500">
                    <CheckCircle2 className="w-10 h-10 text-[#1a3626]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black text-slate-900">Message Sent!</h4>
                    <p className="text-slate-500 font-medium">
                      Thank you for reaching out. We'll get back to you shortly.
                    </p>
                  </div>
                  <button 
                    onClick={() => setSuccess(false)}
                    className="text-[#1a3626] font-black text-xs uppercase tracking-widest hover:text-indigo-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-4 tracking-widest">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="John Doe"
                        className="w-full h-14 bg-slate-50 border-none rounded-2xl px-6 font-bold text-slate-900 focus:ring-2 focus:ring-[#1a3626] transition-all outline-none"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-4 tracking-widest">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="john@example.com"
                        className="w-full h-14 bg-slate-50 border-none rounded-2xl px-6 font-bold text-slate-900 focus:ring-2 focus:ring-[#1a3626] transition-all outline-none"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase ml-4 tracking-widest">
                        Your Message
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="How can we help you?"
                        className="w-full bg-slate-50 border-none rounded-2xl p-6 font-bold text-slate-900 focus:ring-2 focus:ring-[#1a3626] transition-all outline-none resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <input
                        required
                        type="checkbox"
                        className="peer sr-only"
                        checked={formData.isAgreed}
                        onChange={(e) => setFormData({ ...formData, isAgreed: e.target.checked })}
                      />
                      <div className="w-5 h-5 border-2 border-slate-200 rounded-lg peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-all flex items-center justify-center">
                        <CheckCircle2 className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <span className="text-xs font-medium text-slate-500 group-hover:text-slate-700 transition-colors">
                      I agree to the terms and privacy policy.
                    </span>
                  </label>

                  {error && (
                    <p className="text-xs font-bold text-red-500 text-center">{error}</p>
                  )}

                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full h-16 bg-[#1a3626] hover:bg-[#000]  text-white rounded-2xl font-black text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all duration-300 shadow-xl shadow-indigo-100 disabled:opacity-50 active:scale-95"
                  >
                    {loading ? "SENDING..." : (
                      <>
                        SEND MESSAGE <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
