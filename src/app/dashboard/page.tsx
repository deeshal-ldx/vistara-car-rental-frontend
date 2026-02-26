"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchMyCurrentBookings,
  fetchMyPastBookings,
  BookingSummary,
} from "@/lib/bookingService";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import Link from "next/link";
import { 
  Calendar, 
  MapPin, 
  Car as CarIcon, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  History,
  TrendingUp,
  CreditCard,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { data: currentBookings = [], isLoading: isLoadingCurrent } = useQuery({
    queryKey: ["my-current-bookings"],
    queryFn: fetchMyCurrentBookings,
  });

  const { data: previousBookings = [], isLoading: isLoadingPast } = useQuery({
    queryKey: ["my-past-bookings"],
    queryFn: fetchMyPastBookings,
  });

  const isLoading = isLoadingCurrent || isLoadingPast;

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-slate-100 rounded-[2.5rem]"></div>
          ))}
        </div>
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="h-8 w-48 bg-slate-100 rounded-lg"></div>
                <div className="h-10 w-10 bg-slate-100 rounded-full"></div>
            </div>
          {[1, 2].map((i) => (
            <div key={i} className="h-64 bg-slate-100 rounded-[3rem]"></div>
          ))}
        </div>
      </div>
    );
  }

  const totalSpent = [...currentBookings, ...previousBookings].reduce((sum, b) => sum + b.totalPrice, 0);

  const stats = [
    {
      label: "Active Rentals",
      value: currentBookings.length,
      icon: Clock,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Completed",
      value: previousBookings.filter(b => b.status === "completed").length,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Total Spent",
      value: `$${totalSpent.toLocaleString()}`,
      icon: TrendingUp,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
  ];

  const BookingCard = ({ booking }: { booking: BookingSummary }) => {
    return (
      <Card className="group overflow-hidden border-slate-100 bg-white  hover:shadow-sm transition-all duration-500 rounded-2xl">
        <div className="flex flex-col lg:flex-row">

          <div className="relative w-full lg:w-72 h-48 lg:h-auto overflow-hidden bg-slate-50">
            {booking.car?.images?.[0] ? (
              <img
                src={booking.car.images[0]}
                alt={`${booking.car.make} ${booking.car.carModel}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-200">
                <CarIcon size={48} strokeWidth={1} />
              </div>
            )}
            <div className="absolute top-4 left-4">
              <Badge
                className={cn(
                  "px-3 py-1 text-[10px] font-black uppercase tracking-widest border-none shadow-md",
                  booking.status === "confirmed"
                    ? "bg-emerald-500 text-white"
                    : booking.status === "pending"
                    ? "bg-amber-500 text-white"
                    : "bg-slate-500 text-white"
                )}
              >
                {booking.status}
              </Badge>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex-1 p-6 lg:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2">
                    {booking.car?.make} {booking.car?.carModel}
                  </h3>
                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4">
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <MapPin size={12} className="text-indigo-500" />
                      {booking.pickupLocation}
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <CreditCard size={12} className="text-emerald-500" />
                      {booking.paymentMethod}
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Total</p>
                  <p className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                    {booking.totalPrice.toFixed(0)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex-1 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-white flex items-center justify-center text-slate-400 shadow-sm border border-slate-50">
                      <Calendar size={14} />
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Pick Up</p>
                    <p className="text-sm font-bold text-slate-900">
                      {format(new Date(booking.startDate), "MMM dd, yyyy")}
                    </p>
                  </div>
                </div>
                <div className="hidden sm:block w-px h-8 bg-slate-200 self-center" />
                <div className="flex-1 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-white flex items-center justify-center text-slate-400 shadow-sm border border-slate-50">
                      <Calendar size={14} />
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Drop Off</p>
                    <p className="text-sm font-bold text-slate-900">
                      {format(new Date(booking.endDate), "MMM dd, yyyy")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end mt-6">
              <Link
                href={`/dashboard/bookings/${booking._id}`}
                className="inline-flex items-center group/btn gap-2 no-underline"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-indigo-600 transition-colors">Details</span>
                <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-300">
                  <ArrowRight size={16} />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-12 pb-20 animate-in fade-in slide-in-from-bottom-6 duration-1000">
  
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="bg-white p-6 rounded-2xl border-[2px] border-slate-100  transition-all duration-300 group"
          >
            <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{stat.label}</p>
                  <h4 className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</h4>
                </div>
                <div className={cn("h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-500", stat.bg, stat.color)}>
                  <stat.icon size={22} />
                </div>
            </div>
          </div>
        ))}
      </section>

      {/* Active Bookings Section */}
      <section className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Active Rentals</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ongoing & upcoming trips</p>
          </div>
          {/* <div className="h-10 w-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm">
            <Clock size={18} />
          </div> */}
        </div>
        
        {currentBookings.length > 0 ? (
          <div className="grid gap-6">
            {currentBookings.map((booking) => (
              <BookingCard key={booking._id} booking={booking} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-dashed border-slate-200 rounded-3xl py-20 text-center shadow-sm">
            <div className="h-16 w-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-200">
              <CarIcon size={32} strokeWidth={1} />
            </div>
            <h3 className="text-xl font-black text-slate-900 uppercase">No active rentals</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 mb-8 mx-auto max-w-sm">
              Ready to hit the road? Discover your next adventure.
            </p>
            <Link
              href="/cars"
              className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 transition-all no-underline group"
            >
              Discover Fleet <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </section>

      {/* History Section */}
      <section className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Trip History</h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your past experiences</p>
          </div>
          {/* <div className="h-10 w-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm">
            <History size={18} />
          </div> */}
        </div>

        {previousBookings.length > 0 ? (
          <div className="grid gap-6">
            {previousBookings.map((booking) => (
              <BookingCard key={booking._id} booking={booking} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-[10px] font-black text-slate-200 uppercase tracking-[0.3em]">
            No trip history found
          </div>
        )}
      </section>
    </div>
  );
}
