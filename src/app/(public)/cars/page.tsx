"use client";

import { useEffect, useState } from "react";
import { fetchCars, Car } from "@/lib/carService";
import CarCard from "@/components/ui/CarCard";
import { Search, SlidersHorizontal, Car as CarIcon, Users, Fuel, Settings } from "lucide-react";

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  
  // Basic filters
  const carTypes = ["All", "SUV", "Sedan", "Hatchback", "Luxury", "Compact"];

  useEffect(() => {
    const loadCars = async () => {
      try {
        const data = await fetchCars();
        setCars(data.filter(c => c.isAvailable));
      } catch (error) {
        console.error("Failed to load cars:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCars();
  }, []);

  const filteredCars = cars.filter(car => {
    const matchesSearch = `${car.make} ${car.carModel}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "All" || car.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Header */}
      <section className="relative pt-32 pb-20 bg-slate-900 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
            Explore Our Cars
          </h1>
          {/* <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Find the perfect vehicle for your journey through Mauritius. From rugged SUVs to elegant luxury sedans.
          </p> */}
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-20 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100 py-4 ">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="relative w-full lg:max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <input 
              type="text"
              placeholder="Search by make or model..."
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-4 py-3 outline-none focus:bg-white focus:border-indigo-500 focus:shadow-lg focus:shadow-indigo-500/5 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
            <div className="flex items-center gap-2 pr-4 lg:border-r border-slate-200">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap">Filter By</span>
            </div>
            {carTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedType === type 
                    ? "bg-slate-900 text-white shadow-lg" 
                    : "bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900 border border-slate-100"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Car Grid */}
      <section className="py-16 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse bg-white rounded-3xl h-[450px] shadow-sm" />
              ))}
            </div>
          ) : filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCars.map((car) => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CarIcon className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">No Vehicles Found</h3>
              <p className="text-slate-500">We couldn't find any vehicles matching your search criteria.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedType("All"); }}
                className="mt-8 text-indigo-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
