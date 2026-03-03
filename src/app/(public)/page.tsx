"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState, useRef, useEffect } from "react";
import { addDays, addHours, differenceInCalendarDays, format } from "date-fns";
import { DateRange, RangeKeyDict } from "react-date-range";
import {
  MapPin,
  Calendar as CalendarIcon,
  Clock,
  Search,
  ArrowRight,
  ChevronDown,
  User,
} from "lucide-react";

import { fetchLocations } from "@/lib/carService";
import AboutUs from "@/components/Home/AboutUs";
import BrowseVehicle from "@/components/Home/BrowseVehicle";
import Testimonials from "@/components/Home/Testimonials";
import ContactSection from "@/components/Home/ContactSection";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

export default function Home() {
  const router = useRouter();
  const calendarRef = useRef<HTMLDivElement>(null);

  // --- States ---
  const [locations, setLocations] = useState<string[]>([]);
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [filteredPickupLocations, setFilteredPickupLocations] = useState<string[]>([]);
  const [filteredDropoffLocations, setFilteredDropoffLocations] = useState<string[]>([]);
  const [showPickupDropdown, setShowPickupDropdown] = useState(false);
  const [showDropoffDropdown, setShowDropoffDropdown] = useState(false);
  
  const [driverAge, setDriverAge] = useState<"18-29" | "30-69" | "70+">(
    "30-69",
  );
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Refs for closing dropdowns on outside click
  const pickupRef = useRef<HTMLDivElement>(null);
  const dropoffRef = useRef<HTMLDivElement>(null);

  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: addDays(new Date(), 3),
      key: "selection",
    },
  ]);

  const { pickupTimeDefault, returnTimeDefault } = useMemo(() => {
    const now = new Date();
    const pickup = addHours(now, 2);
    return {
      pickupTimeDefault: format(pickup, "HH:mm"),
      returnTimeDefault: format(addDays(pickup, 1), "HH:mm"),
    };
  }, []);

  const [pickupTime, setPickupTime] = useState(pickupTimeDefault);
  const [returnTime, setReturnTime] = useState(returnTimeDefault);
  const [error, setError] = useState<string | null>(null);

  // --- Helpers ---
  useEffect(() => {
    const loadLocations = async () => {
      try {
        const data = await fetchLocations();
        setLocations(data);
      } catch (err) {
        console.error("Failed to load locations", err);
      }
    };
    loadLocations();
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (calendarRef.current && !calendarRef.current.contains(target)) {
        setIsCalendarOpen(false);
      }
      if (pickupRef.current && !pickupRef.current.contains(target)) {
        setShowPickupDropdown(false);
      }
      if (dropoffRef.current && !dropoffRef.current.contains(target)) {
        setShowDropoffDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handlePickupSearch = (val: string) => {
    setPickupLocation(val);
    if (val.trim()) {
      const filtered = locations.filter(loc => 
        loc.toLowerCase().includes(val.toLowerCase())
      );
      setFilteredPickupLocations(filtered);
      setShowPickupDropdown(true);
    } else {
      setFilteredPickupLocations([]);
      setShowPickupDropdown(false);
    }
  };

  const handleDropoffSearch = (val: string) => {
    setDropoffLocation(val);
    if (val.trim()) {
      const filtered = locations.filter(loc => 
        loc.toLowerCase().includes(val.toLowerCase())
      );
      setFilteredDropoffLocations(filtered);
      setShowDropoffDropdown(true);
    } else {
      setFilteredDropoffLocations([]);
      setShowDropoffDropdown(false);
    }
  };

  // --- The Navigation Logic ---
  const handleSearch = (event: FormEvent) => {
    event.preventDefault();

    setError(null);

    const startDate = dateRange[0].startDate;
    const endDate = dateRange[0].endDate;
    const dayCount = differenceInCalendarDays(endDate, startDate);
    if (dayCount < 3) {
      setError("Minimum rental period is 3 days.");
      return;
    }

    const pickupNormalized = pickupLocation.trim().toLowerCase();
    const dropoffNormalized = dropoffLocation.trim().toLowerCase();
    if (
      pickupNormalized &&
      dropoffNormalized &&
      pickupNormalized === dropoffNormalized
    ) {
      setError("Pickup and drop-off locations must be different.");
      return;
    }

    const params = new URLSearchParams();

    // 1. Locations
    if (pickupLocation) params.set("pickupLocation", pickupLocation);
    if (dropoffLocation) params.set("dropoffLocation", dropoffLocation);

    // 2. Dates
    const startDateStr = format(dateRange[0].startDate, "yyyy-MM-dd");
    const endDateStr = format(dateRange[0].endDate, "yyyy-MM-dd");
    params.set("pickupDate", startDateStr);
    params.set("returnDate", endDateStr);

    // 3. Times
    params.set("pickupTime", pickupTime);
    params.set("returnTime", returnTime);

    // 4. Age & Integration formatting
    params.set("driverAge", driverAge);
    params.set("location", pickupLocation); 
    params.set("startDate", `${startDateStr}T${pickupTime}:00`);
    params.set("endDate", `${endDateStr}T${returnTime}:00`);


    router.push(`/booking?${params.toString()}`);
  };

  return (
    <main className="flex flex-col w-full">
      <section className="relative min-h-[100svh] lg:h-[110vh] w-full overflow-hidden bg-slate-900 pb-20 lg:pb-0">
        <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000"
          className="h-full w-full object-cover opacity-60"
          alt="Car driving on a scenic road"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a3626]/40 via-slate-900/80 to-slate-900/95" />
      </div>

      <div className="relative min-h-[100svh] lg:min-h-screen flex items-center justify-center p-4 pt-24 lg:pt-0">
        <div className="w-full max-w-5xl">
          <div className="text-center mb-8 lg:mb-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">
              Find Your <span className="text-[#d59f54]">Next Adventure</span>
            </h1>
            <p className="text-slate-200 font-medium text-sm md:text-base px-4">
              The best rates for local and airport car rentals.
            </p>
          </div>

          <div className="bg-white rounded-[2rem] lg:rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-slate-100 p-5 lg:p-6 mx-2 lg:mx-0">
            <form onSubmit={handleSearch} className="space-y-6">
              {/* Row 1: Location Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative" ref={pickupRef}>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-transparent focus-within:border-indigo-500 transition-all">
                    <label className="text-[10px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-indigo-500" /> Pickup
                      Location
                    </label>
                    <input
                      required
                      className="w-full bg-transparent font-bold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-300"
                      placeholder="City, Airport or Hotel"
                      value={pickupLocation}
                      onChange={(e) => handlePickupSearch(e.target.value)}
                      onFocus={() => pickupLocation && setShowPickupDropdown(true)}
                    />
                  </div>
                  {showPickupDropdown && filteredPickupLocations.length > 0 && (
                    <div className="absolute top-[105%] left-0 right-0 z-[110] bg-white shadow-2xl rounded-2xl border border-slate-100 overflow-hidden max-h-60 overflow-y-auto">
                      {filteredPickupLocations.map((loc, idx) => (
                        <div
                          key={idx}
                          className="p-4 hover:bg-slate-50 cursor-pointer text-sm font-bold text-slate-700 flex items-center gap-3 transition-colors border-b border-slate-50 last:border-0"
                          onClick={() => {
                            setPickupLocation(loc);
                            setShowPickupDropdown(false);
                          }}
                        >
                          <MapPin className="w-4 h-4 text-indigo-400" />
                          {loc}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="relative" ref={dropoffRef}>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-transparent focus-within:border-indigo-500 transition-all">
                    <label className="text-[10px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-slate-400" /> Drop-off
                    </label>
                    <input
                      className="w-full bg-transparent font-bold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-300"
                      placeholder="Drop-off Location"
                      value={dropoffLocation}
                      onChange={(e) => handleDropoffSearch(e.target.value)}
                      onFocus={() => dropoffLocation && setShowDropoffDropdown(true)}
                    />
                  </div>
                  {showDropoffDropdown && filteredDropoffLocations.length > 0 && (
                    <div className="absolute top-[105%] left-0 right-0 z-[110] bg-white shadow-2xl rounded-2xl border border-slate-100 overflow-hidden max-h-60 overflow-y-auto">
                      {filteredDropoffLocations.map((loc, idx) => (
                        <div
                          key={idx}
                          className="p-4 hover:bg-slate-50 cursor-pointer text-sm font-bold text-slate-700 flex items-center gap-3 transition-colors border-b border-slate-50 last:border-0"
                          onClick={() => {
                            setDropoffLocation(loc);
                            setShowDropoffDropdown(false);
                          }}
                        >
                          <MapPin className="w-4 h-4 text-indigo-400" />
                          {loc}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Row 2: Date Picker (The trigger) */}
              <div className="relative" ref={calendarRef}>
                <div className="grid grid-cols-2 gap-4">
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsCalendarOpen(!isCalendarOpen);
                    }}
                    className="p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all border border-transparent hover:border-indigo-100"
                  >
                    <label className="text-[10px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4" /> Pickup Date
                    </label>
                    <div className="flex justify-between items-center font-bold text-slate-900">
                      {format(dateRange[0].startDate, "dd MMM, yyyy")}
                      <ChevronDown className="w-5 h-5 text-indigo-500" />
                    </div>
                  </div>

                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsCalendarOpen(!isCalendarOpen);
                    }}
                    className="p-4 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all border border-transparent hover:border-indigo-100"
                  >
                    <label className="text-[10px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4" /> Return Date
                    </label>
                    <div className="flex justify-between items-center font-bold text-slate-900">
                      {format(dateRange[0].endDate, "dd MMM, yyyy")}
                      <ChevronDown className="w-4 h-4 text-indigo-500" />
                    </div>
                  </div>
                </div>

                {/* Floating Calendar */}
                {isCalendarOpen && (
                  <div className="absolute top-[105%] left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 z-[100] bg-white shadow-[0_20px_70px_rgba(0,0,0,0.15)] rounded-3xl border border-slate-200 p-2 overflow-hidden w-[90vw] sm:w-[600px] lg:w-auto scale-90 sm:scale-100 transform origin-top">
                    <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 scale-90 sm:scale-100 transform origin-top">
                      <DateRange
                        ranges={dateRange}
                        onChange={(ranges: any) => {
                          const selection = ranges.selection;
                          if (!selection.startDate) return;
                          const startDate = selection.startDate;
                          const minEndDate = addDays(startDate, 3);
                          const endDate =
                            selection.endDate && selection.endDate > minEndDate
                              ? selection.endDate
                              : minEndDate;
                          setDateRange([
                            {
                              ...selection,
                              startDate,
                              endDate,
                            },
                          ]);
                        }}
                        moveRangeOnFirstSelection={false}
                        months={2}
                        direction="horizontal"
                        rangeColors={["#1a3626"]}
                        minDate={new Date()}
                        className="font-sans border-none"
                        showDateDisplay={false}
                      />
                    </div>
                    <div className="p-4 bg-slate-50 flex justify-end rounded-b-3xl">
                      <button
                        type="button"
                        onClick={() => setIsCalendarOpen(false)}
                        className="bg-indigo-600 text-white px-8 py-2 rounded-xl font-bold text-xs"
                      >
                        APPLY DATES
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <p className="text-xs font-bold text-red-500 px-1">{error}</p>
              )}

              {/* Row 3: Times, Age & Submit */}
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-2xl flex flex-col">
                    <label className="text-[10px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Pickup Time
                    </label>
                    <input
                      type="time"
                      className="bg-transparent font-bold outline-none text-slate-900"
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                    />
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl flex flex-col">
                    <label className="text-[10px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Return Time
                    </label>
                    <input
                      type="time"
                      className="bg-transparent font-bold outline-none text-slate-900"
                      value={returnTime}
                      onChange={(e) => setReturnTime(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex-1 bg-slate-50 p-2 rounded-2xl flex items-center justify-around border border-slate-100">
                  <span className="text-[10px] font-black uppercase text-slate-300 ml-2">
                    <User className="w-4 h-4" />
                  </span>
                  {(["18-29", "30-69", "70+"] as const).map((age) => (
                    <button
                      key={age}
                      type="button"
                      onClick={() => setDriverAge(age)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${driverAge === age ? "bg-white shadow-md text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
                    >
                      {age}
                    </button>
                  ))}
                </div>

                {/* Row 4: Search Button */}
                <button
                  type="submit"
                  className="lg:flex-[0.8] w-full h-14 md:h-20 bg-[#1a3626] hover:bg-[#000] text-white px-8 rounded-2xl font-black text-xs md:text-sm tracking-[0.2em] uppercase transition-all duration-300 shadow-xl flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  <Search className="w-4 h-4 md:w-5 md:h-5" />
                  Find Your Car
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      </section>

      <AboutUs />
      <BrowseVehicle />
      <Testimonials />
      <ContactSection />
    </main>
  );
}
