import { Plus } from "lucide-react";
import AboutUs from "@/components/Home/AboutUs";
import AboutTestimonials from "@/components/Home/AboutTestimonials";

export const metadata = {
  title: "About Us | Vistara Car Rental",
  description:
    "Learn more about Vistara Car Rental, your trusted partner in Mauritius.",
};

const stats = [
  {
    title: "+ 10 years",
    description: "Over a decade of expertise in car rentals across the country",
  },
  {
    title: "+ 300 models",
    description:
      "Choose from a variety of compact sedans, spacious SUVs, and luxury options",
  },
  {
    title: "+ 24/7 support",
    description: "Dedicated customer service, available around the clock",
  },
];

const features = [
  {
    title: "Flexible rental plans",
    description:
      "Whether you need a car for a day, a week, or a month, we offer flexible plans that fit your schedule.",
  },
  {
    title: "Easy pickup & drop-off",
    description:
      "Convenient locations make it simple to start and end your journey where it suits you best.",
  },
  {
    title: "Luxury and comfort options",
    description:
      "Add a touch of luxury with high-end models and premium features for a first-class experience.",
  },
  {
    title: "Advanced safety features",
    description:
      "Make a statement wherever you go with our premium models, ensuring you arrive in style.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 md:pt-24 mt-20 md:mt-24">
        {/* Upper Brand Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-24 mb-24 md:mb-32">
          <div className="lg:w-1/2">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[0.95] tracking-tight text-slate-900 uppercase">
              ABOUT OUR COMPANY
            </h1>
          </div>
          <div className="lg:w-1/2">
            <p className="text-sm md:text-base lg:text-lg text-slate-600 font-medium leading-relaxed max-w-xl">
              Vistara Car Rental, your trusted travel partner in Mauritius.
              We’re a young and passionate car rental company with one goal — to
              make your island journey smooth, safe, and memorable. Based in
              Mauritius, we provide reliable and well-maintained vehicles for
              tourists, with flexible packages to suit your travel plans.
              Whether you’re exploring the beaches, mountains, or city streets,
              we’re here to make every trip comfortable and stress-free. At
              Vistara, we believe in quality service, and genuine hospitality —
              values that make your experience more than just a rental. Founded
              with a vision to redefine car rental standards in Mauritius,
              Vistara offers a modern fleet of vehicles backed by professional
              service, transparent pricing, and 24/7 customer support.
            </p>
          </div>
        </div>

        {/* Prestigious Branding Hero */}
        <div className="mb-24 md:mb-32">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight max-w-4xl text-slate-900">
            EXPLORE SOME OF THE MOST{" "}
            <span className="text-[#1a3626]">PRESTIGIOUS</span> BRANDS IN THE
            WORLD
          </h2>
        </div>

        {/* Stats List Section */}
        <div className="mb-32 border-y border-slate-100 divide-y divide-slate-100">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="py-12 md:py-20 flex flex-col md:flex-row md:items-start gap-8 md:gap-16 group transition-all duration-500 hover:pl-4"
            >
              <div className="flex items-center gap-6 md:w-1/2">
                {/* <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-300">
                    <Plus className="w-5 h-5" />
                  </div> */}
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900">
                  {stat.title}
                </h3>
              </div>
              <div className="md:w-1/2">
                <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-bold max-w-lg">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col gap-4">
              {/* <div className="w-1.5 h-12 bg-indigo-600 rounded-full" /> */}
              <div>
                <h4 className="text-sm font-black text-slate-900 mb-2 uppercase tracking-widest">
                  {feature.title}
                </h4>
                <p className="text-xs md:text-sm text-slate-400 font-bold leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
