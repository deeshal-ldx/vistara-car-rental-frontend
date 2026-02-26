"use client";

import { Car } from "@/lib/carService";
import { Users, Settings, Fuel, MapPin, DoorClosed } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden  hover:shadow-sm transition-all duration-500 border border-slate-200">
      {/* Image Section */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {car.featuredImage ? (
          <Image
            src={car.featuredImage}
            alt={`${car.make} ${car.carModel}`}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">
            No Image Available
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-black text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-wider shadow-lg">
            {car.type}
          </span>
          <span className="bg-black text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-wider shadow-lg w-fit">
            {car.make}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="text-xl font-bold text-slate-900 mb-1">
            {car.make}
          </h4>
          <div className="flex items-center gap-1 text-slate-400 text-xs">
            <MapPin className="w-3 h-3" />
            <span>Mauritius</span>
          </div>
        </div>

        <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 ">
          {car.description || `Experience the future of driving with the ${car.make} ${car.carModel}, a luxury vehicle designed for comfort and performance.`}
        </p>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 border-t border-slate-50 pt-4">
          <div className="flex items-center gap-2 text-slate-600">
            <Users className="w-3.5 h-3.5 text-[#d59f54]" />
            <span className="text-[11px] font-medium">{car.specs?.seats || 5} seats</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <DoorClosed className="w-3.5 h-3.5 text-[#d59f54]" />
            <span className="text-[11px] font-medium">4 doors</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Settings className="w-3.5 h-3.5 text-[#d59f54]" />
            <span className="text-[11px] font-medium">{car.specs?.transmission || "Automatic"}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Fuel className="w-3.5 h-3.5 text-[#d59f54]" />
            <span className="text-[11px] font-medium">{car.specs?.fuelType || "Gasoline"}</span>
          </div>
        </div>

        {/* Footer Section */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold text-slate-900">Rs {car.pricePerDay?.toLocaleString()}</span>
            <span className="text-slate-400 text-[10px]">/ day</span>
          </div>
          <Link
            href={`/cars/${car._id}`}
            className="text-[10px] font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-md flex items-center gap-1 tracking-tight transition-colors border border-slate-200/50"
          >
            View Details <span className="text-[#d59f54] ml-0.5">▶</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
