"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchCarById, Car } from "@/lib/carService";
import { 
  Users, 
  Settings, 
  Fuel, 
  CheckCircle2, 
  ArrowLeft, 
  Calendar,
  ShieldCheck,
  Zap,
  Navigation,
  Gauge,
  Droplets,
  Wind,
  Info,
  MapPin,
  Clock,
  ChevronDown,
  User,
  Search
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { addDays, addHours, differenceInCalendarDays, format } from "date-fns";
import { DateRange } from "react-date-range";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

export default function CarDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const calendarRef = useRef<HTMLDivElement>(null);

  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // --- Booking States ---
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [driverAge, setDriverAge] = useState<"18-29" | "30-69" | "70+">("30-69");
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

  useEffect(() => {
    const loadCar = async () => {
      if (!id) return;
      try {
        const data = await fetchCarById(id as string);
        setCar(data);
        setSelectedImage(data.featuredImage || (data.images && data.images[0]) || null);
        
        // Initialize locations if available
        if (data.pickupDropoffLocations && data.pickupDropoffLocations.length > 0) {
          setPickupLocation(data.pickupDropoffLocations[0].name);
        }
      } catch (error) {
        console.error("Failed to load car details:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCar();

    const handler = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [id]);

  const handleBooking = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    const startDate = dateRange[0].startDate;
    const endDate = dateRange[0].endDate;
    const dayCount = differenceInCalendarDays(endDate, startDate);
    
    if (dayCount < 3) {
      setError("Minimum rental period is 3 days.");
      return;
    }

    if (!pickupLocation) {
      setError("Please select a pickup location.");
      return;
    }

    if (!dropoffLocation) {
      setError("Please select a different drop-off location.");
      return;
    }

    if (pickupLocation === dropoffLocation) {
      setError("Pickup and drop-off location cannot be the same.");
      return;
    }

    const params = new URLSearchParams();
    params.set("carId", id as string);
    params.set("pickupLocation", pickupLocation);
    params.set("dropoffLocation", dropoffLocation);
    
    const startDateStr = format(startDate, "yyyy-MM-dd");
    const endDateStr = format(endDate, "yyyy-MM-dd");
    params.set("pickupDate", startDateStr);
    params.set("returnDate", endDateStr);
    params.set("pickupTime", pickupTime);
    params.set("returnTime", returnTime);
    params.set("driverAge", driverAge);
    params.set("startDate", `${startDateStr}T${pickupTime}:00`);
    params.set("endDate", `${endDateStr}T${returnTime}:00`);

    router.push(`/booking?${params.toString()}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Loading Details</p>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6 text-center">
        <div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Vehicle Not Found</h2>
          <p className="text-slate-500 mb-8">The vehicle you are looking for might have been removed or is currently unavailable.</p>
          <Link href="/cars" className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-indigo-600 transition-all">
            BACK TO CARES
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [car.featuredImage, ...(car.images || [])].filter((img, index, self) => img && self.indexOf(img) === index);

  return (
    <main className="min-h-screen bg-white pt-24 pb-[10rem]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs & Simple Nav */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-100 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-slate-900">Home</Link>
            <span>/</span>
            <Link href="/cars" className="hover:text-slate-900">Cars</Link>
            <span>/</span>
            <span className="text-slate-900">{car.make} {car.carModel}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Gallery & Locations Section */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm mb-6">
              {selectedImage ? (
                <Image
                  src={selectedImage}
                  alt={car.carModel}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-200">
                  <Navigation className="w-20 h-20" />
                </div>
              )}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur text-slate-900 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                {car.type}
              </div>
            </div>

            {allImages.length > 1 && (
              <div className="grid grid-cols-4 md:grid-cols-5 gap-4">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(img)}
                    className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                      selectedImage === img ? "border-indigo-500 scale-95 shadow-lg shadow-indigo-100" : "border-slate-100 hover:border-slate-300"
                    }`}
                  >
                    <Image src={img} alt={`${car.carModel} view ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Service Locations Table */}
            <section className="mt-12 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 overflow-hidden">
               <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-full bg-[rgba(255, 229, 193, 1)] flex items-center justify-center text-indigo-500">
                   <MapPin className="w-5 h-5" color="#d59f54"/>
                 </div>
                 <h2 className="text-xl font-black text-slate-900 tracking-tight">Delivery Locations & Fees</h2>
               </div>
               
               <div className="max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                 <table className="w-full text-left">
                   <thead>
                     <tr className="border-b border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-400">
                       <th className="pb-4">Location</th>
                       <th className="pb-4 text-center">Pickup Fee</th>
                       <th className="pb-4 text-center">Dropoff Fee</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {car.pickupDropoffLocations?.map((loc, i) => (
                       <tr key={i} className="group hover:bg-white transition-colors">
                         <td className="py-4 text-sm font-bold text-slate-700">{loc.name}</td>
                         <td className="py-4 text-sm font-medium text-slate-600 text-center">Rs {loc.pickUpFee}</td>
                         <td className="py-4 text-sm font-medium text-slate-600 text-center">Rs {loc.dropOffFee}</td>
                       </tr>
                     ))}
                     {(!car.pickupDropoffLocations || car.pickupDropoffLocations.length === 0) && (
                       <tr>
                         <td colSpan={3} className="py-8 text-center text-slate-400 italic text-sm">No specific location fees documented.</td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
               <div className="mt-4 flex items-center gap-2 p-3 bg-amber-50 rounded-xl text-amber-700 text-[11px] font-medium leading-tight">
                 <Info className="w-3.5 h-3.5 flex-shrink-0" />
                 Pickup and drop-off fees may vary depending on the chosen dates and duration.
               </div>
            </section>
          </div>

          {/* Right: Info & Booking Section */}
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  {/* <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">{car.year} Release</span> */}
                  {car.isAvailable && (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                      <Zap className="w-3.5 h-3.5 fill-emerald-600" />
                      Instant Booking
                    </span>
                  )}
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
                  {car.make} {car.carModel}
                </h1>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900 leading-none">Rs {car.pricePerDay}</span>
                  <span className="text-slate-400 font-medium">/ per day</span>
                </div>
              </div>

              {/* Enhanced Specs Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center gap-1 group hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
                  <Users className="w-5 h-5 text-slate-400 group-hover:text-[#d59f54] transition-colors" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Seats</span>
                  <span className="text-sm font-bold text-slate-900">{car.specs?.seats || "N/A"}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center gap-1 group hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
                  <Settings className="w-5 h-5 text-slate-400 group-hover:text-[#d59f54] transition-colors" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Trnsmsn</span>
                  <span className="text-sm font-bold text-slate-900 whitespace-nowrap">{car.specs?.transmission || "N/A"}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center gap-1 group hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
                  <Fuel className="w-5 h-5 text-slate-400 group-hover:text-[#d59f54] transition-colors" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Fuel</span>
                  <span className="text-sm font-bold text-slate-900">{car.specs?.fuelType || "N/A"}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center gap-1 group hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
                  <Gauge className="w-5 h-5 text-slate-400 group-hover:text-[#d59f54] transition-colors" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Mileage</span>
                  <span className="text-sm font-bold text-slate-900">{car.specs?.mileage || "N/A"}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center gap-1 group hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
                  <Droplets className="w-5 h-5 text-slate-400 group-hover:text-[#d59f54] transition-colors" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Policy</span>
                  <span className="text-sm font-bold text-slate-900 whitespace-nowrap text-center text-[10px]">{car.specs?.fuelPolicy || "N/A"}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center gap-1 group hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-500/5 transition-all">
                  <Wind className="w-5 h-5 text-slate-400 group-hover:text-[#d59f54] transition-colors" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">AC</span>
                  <span className="text-sm font-bold text-slate-900">{car.specs?.airConditioning ? "YES" : "NO"}</span>
                </div>
              </div>

              {/* Interactive Booking Form Component */}
              <div className="bg-white rounded-[2rem] border border-slate-200 p-6 shadow-xl shadow-slate-100 mb-8">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#d59f54]" /> Book Your Dates
                </h3>
                
                <form onSubmit={handleBooking} className="space-y-4">
                  {/* Locations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-slate-50 rounded-xl border border-transparent focus-within:border-indigo-500 transition-all">
                      <label className="text-[9px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#d59f54]" /> Pickup
                      </label>
                      <select 
                        className="w-full bg-transparent font-bold text-slate-900 outline-none text-xs appearance-none"
                        value={pickupLocation}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPickupLocation(val);
                          if (dropoffLocation && val === dropoffLocation) {
                            setError("Pickup and drop-off location cannot be the same.");
                          } else {
                            setError(null);
                          }
                        }}
                      >
                        <option value="" disabled>Select Location</option>
                        {car.pickupDropoffLocations?.map(loc => (
                          <option key={loc.name} value={loc.name}>{loc.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-transparent focus-within:border-indigo-500 transition-all">
                      <label className="text-[9px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                        <Navigation className="w-3.5 h-3.5 text-[#d59f54]" /> Drop-off
                      </label>
                      <select 
                        className="w-full bg-transparent font-bold text-slate-900 outline-none text-xs appearance-none"
                        value={dropoffLocation}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDropoffLocation(val);
                          if (pickupLocation && val === pickupLocation) {
                            setError("Pickup and drop-off location cannot be the same.");
                          } else {
                            setError(null);
                          }
                        }}
                      >
                        <option value="" disabled>Select Drop-off</option>
                        {car.pickupDropoffLocations?.map(loc => (
                          <option key={loc.name} value={loc.name}>{loc.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Dates Selection */}
                  <div className="relative" ref={calendarRef}>
                    <div className="grid grid-cols-2 gap-3">
                      <div
                        onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                        className="p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-all border border-transparent hover:border-indigo-100"
                      >
                        <label className="text-[9px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                          Pickup Date
                        </label>
                        <div className="flex justify-between items-center font-bold text-slate-900 text-xs">
                          {format(dateRange[0].startDate, "dd MMM")}
                          <ChevronDown className="w-3.5 h-3.5 text-[#d59f54]" />
                        </div>
                      </div>

                      <div
                        onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                        className="p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-all border border-transparent hover:border-indigo-100"
                      >
                        <label className="text-[9px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                          Return Date
                        </label>
                        <div className="flex justify-between items-center font-bold text-slate-900 text-xs">
                          {format(dateRange[0].endDate, "dd MMM")}
                          <ChevronDown className="w-3.5 h-3.5 text-[#d59f54]" />
                        </div>
                      </div>
                    </div>

                    {isCalendarOpen && (
                      <div className="absolute top-[105%] right-0 z-[100] bg-white shadow-2xl rounded-2xl border border-slate-200 p-2 overflow-hidden">
                        <DateRange
                          ranges={dateRange}
                          onChange={(ranges: any) => {
                            const selection = ranges.selection;
                            const startDate = selection.startDate;
                            const minEndDate = addDays(startDate, 3);
                            const endDate = selection.endDate && selection.endDate > minEndDate ? selection.endDate : minEndDate;
                            setDateRange([{ ...selection, startDate, endDate }]);
                          }}
                          moveRangeOnFirstSelection={false}
                          months={1}
                          direction="horizontal"
                          rangeColors={["#4f46e5"]}
                          minDate={new Date()}
                        />
                      </div>
                    )}
                  </div>

                  {/* Times Selection */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-slate-50 rounded-xl flex flex-col">
                      <label className="text-[9px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" color="#d59f54"/> Pickup Time
                      </label>
                      <input
                        type="time"
                        className="bg-transparent font-bold outline-none text-slate-900 text-xs"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                      />
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl flex flex-col">
                      <label className="text-[9px] font-black text-slate-400 uppercase mb-1 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" color="#d59f54"/> Return Time
                      </label>
                      <input
                        type="time"
                        className="bg-transparent font-bold outline-none text-slate-900 text-xs"
                        value={returnTime}
                        onChange={(e) => setReturnTime(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Driver Age Selection */}
                  <div className="bg-slate-50 p-1.5 rounded-xl flex items-center justify-between border border-slate-100">
                    <span className="text-[9px] font-black uppercase text-slate-400 ml-2 flex items-center gap-2">
                      <User className="w-3.5 h-3.5" color="#d59f54"/> Age
                    </span>
                    {(["18-29", "30-69", "70+"] as const).map((age) => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => setDriverAge(age)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${driverAge === age ? "bg-white shadow-sm text-indigo-600" : "text-slate-400 hover:text-slate-600"}`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>

                  {error && <p className="text-[10px] font-bold text-red-500 text-center">{error}</p>}

                  <button
                    type="submit"
                    className="w-full bg-[#1a3626] text-white text-center py-4 rounded-xl font-black text-xs tracking-[0.1em] shadow-lg shadow-slate-200 hover:bg-indigo-600 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    RESERVE NOW <Search className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Service Badges */}
              {/* <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="flex items-center gap-3 p-4 border border-slate-100 rounded-2xl">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Fully Insured</span>
                </div>
                <div className="flex items-center gap-3 p-4 border border-slate-100 rounded-2xl">
                  <Calendar className="w-5 h-5 text-indigo-500" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Cancel Free</span>
                </div>
              </div> */}

              {/* Key Features List */}
              {car.features && car.features.length > 0 && (
                <div>
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 px-1">Top Amenities</h3>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                    {car.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#d59f54] flex-shrink-0" />
                        <span className="text-sm font-medium text-slate-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Description Section */}
        {/* <section className="mt-20 pt-20 border-t border-slate-100">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-black text-slate-900 mb-8 tracking-tight italic border-l-4 border-indigo-500 pl-6">
              The Vistara Experience
            </h2>
            <div className="prose prose-slate max-w-none prose-p:text-lg prose-p:leading-relaxed prose-p:text-slate-600">
              <p>
                {car.description || `Drive the ${car.make} ${car.carModel} and experience true freedom on the roads of Mauritius. 
                Whether you're cruising along the turquoise coast or exploring the lush interior, this ${car.type} 
                offers the perfect blend of performance and comfort.`}
              </p>
              <p className="mt-6">
                Our base in Mauritius provides reliable and well-maintained vehicles for tourists, 
                with flexible packages to suit your travel plans. Every rental comes with our commitment 
                to quality service and genuine Mauritian hospitality.
              </p>
            </div>
          </div>
        </section> */}
      </div>
    </main>
  );
}
