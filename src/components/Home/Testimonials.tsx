"use client";

import { useState, useEffect, useRef } from "react";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    text: "I rented the McLaren 765LT for a weekend, and it was absolutely amazing. The car was in perfect condition, and the booking process was super easy. Highly recommend!",
    name: "EVAN B.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    text: "I rented a sedan for a week and it was perfect for my family trip. The vehicle was comfortable, clean, and easy to drive. The customer service was top-notch – they eve...",
    name: "SARAH T.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    text: "Rented a Mercedes-Benz S-Class for a business trip. The staff made the entire process so easy and efficient, and I felt like I was treated like a VIP.",
    name: "DAVID K.",
    image: "https://randomuser.me/api/portraits/men/46.jpg"
  },
  {
    text: "The Porsche 911 was a dream come true. Vistara's service was impeccable from start to finish. I'll definitely be coming back for my next trip to Mauritius.",
    name: "MICHAEL R.",
    image: "https://randomuser.me/api/portraits/men/12.jpg"
  },
  {
    text: "Fantastic experience! The SUV we rented was perfect for the coastal roads. Very professional team and transparent pricing with no hidden fees.",
    name: "ANNA S.",
    image: "https://randomuser.me/api/portraits/women/65.jpg"
  }
];

export default function AboutTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState(3);
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleItems(1);
      } else if (window.innerWidth < 1024) {
        setVisibleItems(2);
      } else {
        setVisibleItems(3);
      }
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalItems = testimonials.length;
  const maxIndex = Math.max(0, totalItems - visibleItems);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 lg:px-8 py-16 mb-16 overflow-hidden">
      <div className="relative flex flex-col items-center mb-12">
        <div className="text-center w-full">
          <p className="text-[11px] md:text-[13px] font-medium text-gray-500 uppercase tracking-widest mb-3">Testimonials and Clients</p>
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-semibold tracking-tight text-black">What our customers are saying</h2>
        </div>
        <div className="hidden md:flex gap-3 absolute right-0 bottom-0 md:bottom-2">
          <button 
            onClick={prevSlide}
            className="w-[42px] h-[42px] rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors group"
          >
            <ArrowLeft className="w-[18px] h-[18px] text-gray-400 group-hover:text-black" strokeWidth={1.5} />
          </button>
          <button 
            onClick={nextSlide}
            className="w-[42px] h-[42px] rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors group"
          >
            <ArrowRight className="w-[18px] h-[18px] text-gray-400 group-hover:text-black" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="border-[4px] border-gray-500 rounded-[16px] p-8 md:p-10 lg:p-12 overflow-hidden bg-white">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / visibleItems)}%)` }}
        >
          {testimonials.map((testimonial, idx) => (
            <div 
              key={idx} 
              className="flex-shrink-0 px-4 md:px-6 lg:px-8"
              style={{ width: `${100 / visibleItems}%` }}
            >
              <div className="flex flex-col h-full">
                <div className="flex gap-1.5 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${
                        (idx === 0 && i === 4) 
                          ? 'text-gray-200' 
                          : 'text-[#facc15] fill-[#facc15]'
                      }`} 
                    />
                  ))}
                </div>
                <p className="text-[#595959] text-[15px] leading-[1.6] mb-10 flex-grow font-medium line-clamp-4">
                  {testimonial.text}
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover border border-gray-100 shadow-sm" 
                  />
                  <span className="font-bold text-sm text-black tracking-wide">{testimonial.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Mobile arrows */}
      <div className="flex md:hidden justify-center gap-4 mt-8">
        <button 
          onClick={prevSlide}
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-[18px] h-[18px] text-gray-400" />
        </button>
        <button 
          onClick={nextSlide}
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <ArrowRight className="w-[18px] h-[18px] text-gray-400" />
        </button>
      </div>
    </div>
  );
}
