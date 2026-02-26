"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Car } from "../../lib/carService";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  Fuel,
  Settings2,
  ChevronRight,
  Info,
  Gauge,
} from "lucide-react";

type VehicleListProps = {
  cars: Car[] | undefined;
  isLoading: boolean;
  isError: boolean;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  hasSearch: boolean;
  minPrice?: number;
  maxPrice?: number;
  transmission?: string;
  fuelType?: string;
  seats?: number;
  mileage?: string;
  fuelPolicy?: string;
  onApplyFilters?: (filters: {
    minPrice?: number;
    maxPrice?: number;
    transmission?: string;
    fuelType?: string;
    seats?: number;
    mileage?: string;
    fuelPolicy?: string;
  }) => void;
  onSelectCar: (car: Car) => void;
  isAirportTransfer?: boolean;
  transferType?: "one_way" | "two_way";
};

export default function VehicleList({
  cars,
  isLoading,
  isError,
  pickupLocation,
  dropoffLocation,
  pickupDate,
  pickupTime,
  returnDate,
  returnTime,
  hasSearch,
  minPrice,
  maxPrice,
  transmission,
  fuelType,
  seats,
  mileage,
  fuelPolicy,
  onApplyFilters,
  onSelectCar,
  isAirportTransfer = false,
  transferType = "one_way",
}: VehicleListProps) {
  const PRICE_MIN = 0;
  const PRICE_MAX = 1000;
  const PRICE_STEP = 10;

  const [priceRange, setPriceRange] = useState<[number, number]>([
    minPrice ?? PRICE_MIN,
    maxPrice ?? PRICE_MAX,
  ]);

  const [localTransmission, setLocalTransmission] = useState<
    string | undefined
  >(transmission);
  const [localFuelType, setLocalFuelType] = useState<string | undefined>(
    fuelType,
  );
  const [localPolicy, setLocalPolicy] = useState<string | undefined>(() => {
    if (mileage === "unlimited") return "Unlimited Mileage";
    if (fuelPolicy === "full-to-full") return "Full to Full";
    return undefined;
  });
  const [localSeats, setLocalSeats] = useState<number | undefined>(seats);

  useEffect(() => {
    setPriceRange((prev) => [minPrice ?? PRICE_MIN, prev[1] ?? PRICE_MAX]);
  }, [minPrice]);

  useEffect(() => {
    setPriceRange((prev) => [prev[0] ?? PRICE_MIN, maxPrice ?? PRICE_MAX]);
  }, [maxPrice]);

  useEffect(() => {
    setLocalTransmission(transmission);
  }, [transmission]);

  useEffect(() => {
    setLocalFuelType(fuelType);
  }, [fuelType]);

  useEffect(() => {
    setLocalSeats(seats);
  }, [seats]);

  useEffect(() => {
    if (mileage === "unlimited") {
      setLocalPolicy("Unlimited Mileage");
    } else if (fuelPolicy === "full-to-full") {
      setLocalPolicy("Full to Full");
    } else {
      setLocalPolicy(undefined);
    }
  }, [mileage, fuelPolicy]);

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      {/* LEFT COLUMN – Sidebar */}
      <aside className="space-y-6">
        {/* Search Summary Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-50 px-5 py-3 border-b border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5" /> Search Details
            </h3>
          </div>
          <div className="p-5 space-y-4">
            <div className="relative pl-6">
              <div className="absolute left-0 top-1 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.1)]" />
              <div className="absolute left-[3.5px] top-4 w-px h-8 bg-slate-200" />
              <p className="text-[10px] font-medium uppercase text-slate-400">
                Pickup
              </p>
              <p className="text-sm font-semibold text-slate-800 truncate">
                {pickupLocation || "Not set"}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {pickupDate} • {pickupTime}
              </p>
            </div>

            <div className="relative pl-6">
              <div className="absolute left-0 top-1 w-2 h-2 rounded-full bg-slate-300" />
              <p className="text-[10px] font-medium uppercase text-slate-400">
                Drop-off
              </p>
              <p className="text-sm font-semibold text-slate-800 truncate">
                {dropoffLocation || pickupLocation || "Not set"}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {returnDate} • {returnTime}
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Filters Section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Settings2 className="w-3.5 h-3.5" /> Filters
            </h3>
          </div>

          <div className="space-y-6">
            {/* Price Range */}
            <div>
              <label className="text-[13px] font-semibold text-slate-800 block mb-3">
                Daily Budget
              </label>
              <div className="px-1">
                <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                  <span>Rs {priceRange[0]}</span>
                  <span>Rs {priceRange[1]}</span>
                </div>
                <RangeSlider
                  min={PRICE_MIN}
                  max={PRICE_MAX}
                  step={PRICE_STEP}
                  value={priceRange}
                  onInput={(values: number[]) => {
                    if (Array.isArray(values) && values.length === 2) {
                      const [nextMin, nextMax] = values as [number, number];
                      setPriceRange([
                        Math.min(nextMin, nextMax),
                        Math.max(nextMin, nextMax),
                      ]);
                    }
                  }}
                  className="w-full [&>.range-slider__range]:bg-indigo-500"
                />
                <p className="mt-2 text-[11px] text-slate-500">
                  Showing cars between Rs {priceRange[0]} and Rs {priceRange[1]}{" "}
                  per day.
                </p>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Checkbox Groups */}
            {[
              { label: "Transmission", options: ["Automatic", "Manual"] },
              {
                label: "Fuel Type",
                options: ["Diesel", "Gasoline", "Electric"],
              },
              {
                label: "Policy",
                options: ["Unlimited Mileage", "Full to Full"],
              },
            ].map((group) => (
              <div key={group.label}>
                <label className="text-[13px] font-semibold text-slate-800 block mb-3">
                  {group.label}
                </label>
                <div className="space-y-2.5">
                  {group.options.map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <div className="relative flex items-center justify-center">
                        <input
                          type="checkbox"
                          className="peer h-5 w-5 appearance-none rounded-md border border-slate-300 bg-white checked:border-indigo-600 checked:bg-indigo-600 transition-all cursor-pointer"
                          checked={
                            group.label === "Transmission"
                              ? localTransmission === opt
                              : group.label === "Fuel Type"
                                ? localFuelType === opt
                                : group.label === "Policy"
                                  ? localPolicy === opt
                                  : false
                          }
                          onChange={() => {
                            if (group.label === "Transmission") {
                              setLocalTransmission((prev) =>
                                prev === opt ? undefined : opt,
                              );
                            } else if (group.label === "Fuel Type") {
                              setLocalFuelType((prev) =>
                                prev === opt ? undefined : opt,
                              );
                            } else if (group.label === "Policy") {
                              setLocalPolicy((prev) =>
                                prev === opt ? undefined : opt,
                              );
                            }
                          }}
                        />
                        <svg
                          className="absolute h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="4"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                        {opt}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <hr className="border-slate-100" />

            {/* Capacity Selector */}
            <div>
              <label className="text-[13px] font-semibold text-slate-800 block mb-3 text-sm">
                Capacity (Seats)
              </label>
              <div className="flex gap-2">
                {["2", "4", "5", "7+"].map((num) => {
                  const numeric = num === "7+" ? 7 : Number(num);
                  const isActive = localSeats === numeric;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() =>
                        setLocalSeats((prev) =>
                          prev === numeric ? undefined : numeric,
                        )
                      }
                      className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-all active:scale-95 ${
                        isActive
                          ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                          : "border-slate-200 bg-white text-slate-600 hover:border-indigo-500 hover:bg-indigo-50"
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const [minVal, maxVal] = priceRange;
              onApplyFilters?.({
                  minPrice: minVal,
                  maxPrice: maxVal,
                  transmission: localTransmission,
                  fuelType: localFuelType,
                  seats: localSeats,
                  mileage:
                    localPolicy === "Unlimited Mileage"
                      ? "unlimited"
                      : undefined,
                  fuelPolicy:
                    localPolicy === "Full to Full" ? "full-to-full" : undefined,
                });
              }}
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-600 transition-colors"
            >
              Apply filters
            </button>
          </div>
        </div>
      </aside>

      {/* RIGHT COLUMN – Results */}
      <main className="space-y-6">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Available Vehicles
            </h1>
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" /> {pickupLocation}{" "}
                <ChevronRight className="w-4 h-4" />
                {dropoffLocation}
              </span>
              <ChevronRight className="w-3 h-3" />
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition"
          >
            Modify Search <ChevronRight className="w-4 h-4" />
          </Link>
        </header>

        {isLoading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-[380px] animate-pulse rounded-2xl bg-slate-100"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50 p-6 text-red-700">
            <Info className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">
              Unable to fetch vehicles. Please refresh or check your connection.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {!isLoading && !isError && (
            <>
              {cars && cars.length > 0 ? (
                <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <Gauge className="w-4 h-4 text-indigo-500" />
                    <span>
                      Showing{" "}
                      <span className="font-bold text-slate-900">
                        {cars.length}
                      </span>{" "}
                      {cars.length === 1 ? "vehicle" : "vehicles"}
                    </span>
                  </span>
                  <span className="text-[11px] uppercase tracking-widest text-slate-400">
                    Filtered results
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-500 shadow-sm">
                    <Gauge className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-slate-800">
                    No vehicles match your search.
                  </p>
                  <p className="mt-1 text-xs text-slate-500 max-w-sm">
                    Try adjusting your filters, changing your dates, or choosing
                    a nearby location.
                  </p>
                </div>
              )}
            </>
          )}
          {cars &&
            cars.length > 0 &&
            cars.map((car) => (
              <div
                key={car._id}
                onClick={() => onSelectCar(car)}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-200/50 cursor-pointer"
              >
                {/* Image Side */}
                <div className="relative w-full sm:w-72 md:w-80 shrink-0 overflow-hidden bg-slate-50">
                  <img
                    src={
                      car.featuredImage ||
                      car.images?.[0] ||
                      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800"
                    }
                    alt={car.carModel}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-lg bg-white/90 backdrop-blur px-2 py-1 text-[9px] font-black uppercase tracking-tight text-slate-700 shadow-sm border border-slate-100">
                      {car.type}
                    </span>
                  </div>
                </div>

                {/* Info Side */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {car.make} {car.carModel}
                      </h2>
                      <div className="flex items-center gap-2 mt-1 text-slate-500">
                        <MapPin className="w-3 h-3" />
                        <span className="text-xs font-medium">
                          {car.location}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-indigo-600">
                        Rs{" "}
                        {isAirportTransfer && car.airportTransferPrice
                          ? (transferType === "one_way"
                            ? car.airportTransferPrice.oneWay
                            : car.airportTransferPrice.twoWay)
                          : car.pricePerDay}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                        {isAirportTransfer ? "Total Price" : "Total per day"}
                      </p>
                    </div>
                  </div>

                  {/* Specs Row */}
                  <div className="mt-auto pt-6 flex flex-wrap items-center gap-6">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-slate-50 text-slate-500">
                        <Users className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {car.specs?.seats || 5} Seats
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-slate-50 text-slate-500">
                        <Settings2 className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {car.specs?.transmission || "Auto"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-slate-50 text-slate-500">
                        <Fuel className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {car.specs?.fuelType || "Petrol"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-slate-50 text-slate-500">
                        <Gauge className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        Unlimited
                      </span>
                    </div>

                    <div className="ml-auto">
                      <button className="flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-xs font-bold text-white transition-all hover:bg-indigo-600 group-hover:px-8">
                        Select <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </main>
    </div>
  );
}
