"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { fetchMyBookingDetails } from "@/lib/bookingService";
import BookingConfirmation from "@/components/Bookings/BookingConfirmation";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

export default function BookingDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const {
    data: booking,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["my-booking-details", id],
    queryFn: () => fetchMyBookingDetails(id as string),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="animate-spin text-indigo-600" size={40} />
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
          Retreiving Reservation...
        </p>
      </div>
    );
  }

  if (isError || !booking) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-12 bg-white rounded-[4rem] border border-slate-100 shadow-xl shadow-slate-200/50">
        <div className="h-24 w-24 bg-red-50 text-red-500 rounded-[2rem] flex items-center justify-center mb-8">
          <svg
            className="w-12 h-12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-4">
          Access Denied
        </h2>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10 max-w-sm mx-auto leading-relaxed">
          This reservation could not be located or you lack the necessary
          permissions to view it.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center rounded-[2rem] bg-slate-900 px-12 py-5 text-xs font-black text-white uppercase tracking-[0.2em] transition-all hover:bg-indigo-600 shadow-2xl shadow-slate-200 no-underline"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  // Calculate derived values for BookingConfirmation component
  const start = new Date(booking.startDate);
  const end = new Date(booking.endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const rentalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  const baseRental = (booking.car as any)?.pricePerDay * rentalDays || 0;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
        <div className="space-y-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors group no-underline"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </Link>
          <div className="space-y-1.5">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">
              Reservation Details
            </h2>
            {/* <div className="flex items-center gap-2">
                <div className="h-1 w-8 bg-indigo-600 rounded-full" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Booking ID: {booking._id.slice(-8).toUpperCase()}</p>
            </div> */}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 md:p-6 shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden">
        <BookingConfirmation
          booking={booking}
          selectedCar={booking.car as any}
          pickupLocation={booking.pickupLocation || ""}
          dropoffLocation={booking.dropoffLocation || ""}
          pickupDate={format(new Date(booking.startDate), "yyyy-MM-dd")}
          pickupTime={format(new Date(booking.startDate), "HH:mm")}
          returnDate={format(new Date(booking.endDate), "yyyy-MM-dd")}
          returnTime={format(new Date(booking.endDate), "HH:mm")}
          rentalDays={rentalDays}
          baseRental={baseRental}
          deliveryFee={booking.pickupDropoffFees?.pickUpFee || 0}
          dropoffFee={booking.pickupDropoffFees?.dropOffFee || 0}
          extrasTotal={
            booking.extraServices?.reduce((sum, e) => sum + e.total, 0) || 0
          }
          protectionTotal={booking.protectionPlan?.total || 0}
          discountAmount={booking.promo?.discountAmount || 0}
          totalAmount={booking.totalPrice}
        />
      </div>
    </div>
  );
}
