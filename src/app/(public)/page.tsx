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
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [driverAge, setDriverAge] = useState<"18-29" | "30-69" | "70+">(
    "30-69",
  );
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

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
    const handler = (e: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(e.target as Node)
      ) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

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
    params.set("location", pickupLocation); // Alias for pickupLocation
    params.set("startDate", `${startDateStr}T${pickupTime}:00`);
    params.set("endDate", `${endDateStr}T${returnTime}:00`);

    // 5. Navigate
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <main className="flex flex-col w-full">
      <section className="relative h-[120vh] w-full overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000"
          className="h-full w-full object-cover opacity-60"
          alt="Car driving on a scenic road"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 via-slate-900/80 to-slate-900/95" />
      </div>

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-5xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
              Find Your <span className="text-indigo-300">Next Adventure</span>
            </h1>
            <p className="text-slate-200 font-medium">
              The best rates for local and airport car rentals.
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-slate-100 p-6">
            <form onSubmit={handleSearch} className="space-y-6">
              {/* Row 1: Location Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    onChange={(e) => setPickupLocation(e.target.value)}
                  />
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-transparent focus-within:border-indigo-500 transition-all">
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-slate-400" /> Drop-off
                    
                  </label>
                  <input
                    className="w-full bg-transparent font-bold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-300"
                    placeholder="Same as pickup"
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                  />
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
                  <div className="absolute top-[105%] left-0 z-[100] bg-white shadow-[0_20px_70px_rgba(0,0,0,0.15)] rounded-3xl border border-slate-200 p-2 overflow-hidden">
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
                      months={window.innerWidth > 768 ? 2 : 1}
                      direction="horizontal"
                      rangeColors={["#4f46e5"]}
                      minDate={new Date()}
                    />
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

                <button
                  type="submit"
                  className="lg:flex-[0.8] bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-xs tracking-[0.1em] flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all duration-300 shadow-lg active:scale-95"
                >
                  SEARCH NOW <Search className="w-5 h-5" />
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
      {/* <ContactSection /> */}
    </main>
  );
}
