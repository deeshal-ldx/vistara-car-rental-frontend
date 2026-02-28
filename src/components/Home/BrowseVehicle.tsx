"use client";

import { useEffect, useState, useMemo } from "react";
import { fetchCars, Car } from "@/lib/carService";
import { MoveRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import CarCard from "@/components/ui/CarCard";

const categories = ["All", "Economy", "Midsize", "Premium", "Standard"];

export default function BrowseVehicle() {
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const loadCars = async () => {
      try {
        const data = await fetchCars();
        setAllCars(data.filter((c) => c.isAvailable));
      } catch (error) {
        console.error("Failed to load cars:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCars();
  }, []);

  const filteredCars = useMemo(() => {
    if (activeCategory === "All") return allCars.slice(0, 6);
    return allCars
      .filter((car) => car.type.toLowerCase() === activeCategory.toLowerCase())
      .slice(0, 6);
  }, [allCars, activeCategory]);

  if (loading) {
    return (
      <section className="py-0 md:py-24 ">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-500 font-medium animate-pulse">Loading vehicles...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-0 md:py-20  relative overflow-hidden">
      <div className="max-w-7xl mx-auto p-6 bg-slate-100 rounded-md relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-8">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Browse Hot Vehicles
          </h2>
          
          {/* <div className="flex flex-wrap items-center gap-2 lg:gap-4">
            <div className="flex bg-white rounded-md shadow-sm border border-slate-200 p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-sm text-sm font-semibold transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-[#ffcc00] text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-md shadow-sm text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
              New Latest
              <ChevronDown className="w-4 h-4 text-orange-400" />
            </button>
          </div> */}
        </div>

        {/* Vehicles Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200 mb-16">
            <p className="text-slate-500 font-medium">No vehicles found in this category.</p>
          </div>
        )}

        {/* Footer CTA */}
        <div className="flex justify-center">
          <Link
            href="/cars"
            className="group inline-flex items-center gap-2 bg-[#1a2e23] text-white px-10 py-4 rounded-lg font-bold text-sm tracking-wide hover:bg-emerald-900 transition-all shadow-xl active:scale-95"
          >
            View All Vehicle
            <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
