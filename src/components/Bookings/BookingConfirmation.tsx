"use client";

import React, { useState } from "react";
import type { Car } from "../../lib/carService";
import type { BookingDetails } from "../../lib/bookingService";
import type { CreatePaymentIntentResponse } from "../../lib/paymentService";
import {
  CheckCircle2,
  Receipt,
  CreditCard,
  Calendar,
  MapPin,
  ArrowRight,
  Copy,
  ShieldCheck,
  Info,
  Car as CarIcon,
  PartyPopper,
} from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import StripePaymentForm from "./StripePaymentForm";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_placeholder",
);

type BookingConfirmationProps = {
  booking: BookingDetails;
  paymentIntent: CreatePaymentIntentResponse | null;
  selectedCar: Car | null;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  rentalDays: number;
  baseRental: number;
  deliveryFee: number;
  dropoffFee: number;
  extrasTotal: number;
  protectionTotal: number;
  discountAmount: number;
  totalAmount: number;
};

export default function BookingConfirmation({
  booking,
  paymentIntent,
  selectedCar,
  pickupLocation,
  dropoffLocation,
  pickupDate,
  pickupTime,
  returnDate,
  returnTime,
  rentalDays,
  baseRental,
  deliveryFee,
  dropoffFee,
  extrasTotal,
  protectionTotal,
  discountAmount,
  totalAmount,
}: BookingConfirmationProps) {
  const [isPaid, setIsPaid] = useState(booking.paymentStatus === "paid");

  const handleCopyId = () => {
    navigator.clipboard.writeText(booking._id);
    alert("Booking ID copied!");
  };

  const handlePaymentSuccess = () => {
    setIsPaid(true);
  };

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[1fr_380px] lg:gap-8 min-h-screen pb-20 lg:pb-0">
      <div className="order-1 lg:col-start-1 lg:row-start-1 space-y-6 mb-8 lg:mb-0">
        {/* Success Message */}
        <div
          className={`rounded-3xl p-8 text-center md:text-left transition-all duration-500 ${isPaid ? "bg-indigo-600 text-white shadow-xl shadow-indigo-100" : "bg-emerald-50 border border-emerald-100"}`}
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full shadow-xl transition-all duration-500 ${isPaid ? "bg-white text-indigo-600" : "bg-emerald-500 text-white shadow-emerald-200"}`}
            >
              {isPaid ? (
                <PartyPopper className="h-8 w-8" />
              ) : (
                <CheckCircle2 className="h-8 w-8" />
              )}
            </div>
            <div>
              <h2 className="text-2xl font-black">
                {isPaid
                  ? "Payment Confirmed!"
                  : "Booking Successfully Created!"}
              </h2>
              <p
                className={`mt-1 font-medium ${isPaid ? "text-indigo-100" : "text-slate-600"}`}
              >
                {isPaid
                  ? "Thank you! Your car is now fully reserved. We've sent the details to your email."
                  : "Your reservation is held. Please complete the final step below."}
              </p>
            </div>
          </div>
        </div>

        {/* Booking Reference Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <Receipt className="w-4 h-4" /> Reservation Details
            </h3>
            <span
              className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-tight transition-colors duration-500 ${isPaid ? "bg-emerald-100 text-emerald-700" : "bg-indigo-100 text-indigo-700"}`}
            >
              {isPaid ? "confirmed" : booking.status}
            </span>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">
                  Booking ID
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-mono text-xs font-bold text-slate-900 truncate">
                    {booking._id.slice(-8)}
                  </span>
                  <button
                    onClick={handleCopyId}
                    className="text-slate-400 hover:text-indigo-600"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">
                  Method
                </p>
                <p className="text-xs font-bold text-slate-900 mt-1 capitalize">
                  {booking.paymentMethod}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">
                  Payment Status
                </p>
                <p
                  className={`text-xs font-bold mt-1 capitalize transition-colors duration-500 ${isPaid ? "text-emerald-600" : "text-slate-900"}`}
                >
                  {isPaid ? "paid" : booking.paymentStatus}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">
                  Created On
                </p>
                <p className="text-xs font-bold text-slate-900 mt-1">
                  {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Integration Section */}
      <div className="order-3 lg:col-start-1 lg:row-start-2 space-y-6 mt-8 lg:mt-0">
        {booking.paymentMethod === "stripe" && !isPaid && (
          <div className="rounded-2xl border-2 border-indigo-600 bg-white p-6 shadow-xl shadow-indigo-100 animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-600 rounded-lg text-white">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Secure Payment
                </h3>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-tight">
                  Finalize your reservation
                </p>
              </div>
            </div>

            {paymentIntent?.clientSecret ? (
              <Elements
                stripe={stripePromise}
                options={{
                  clientSecret: paymentIntent.clientSecret,
                  appearance: {
                    theme: "stripe",
                    variables: {
                      colorPrimary: "#4f46e5",
                      borderRadius: "12px",
                    },
                  },
                }}
              >
                <StripePaymentForm
                  onSuccess={handlePaymentSuccess}
                  totalAmount={totalAmount}
                  bookingId={booking._id}
                />
              </Elements>
            ) : (
              <div className="flex flex-col items-center py-10 text-slate-400 animate-pulse">
                <div className="h-8 w-8 rounded-full border-2 border-t-indigo-600 border-slate-200 animate-spin mb-4" />
                <p className="text-sm font-medium">
                  Initializing secure channel...
                </p>
              </div>
            )}
          </div>
        )}

        {booking.paymentMethod === "cash" && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 flex gap-4">
            <div className="h-10 w-10 shrink-0 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-amber-900">
                Pay on Delivery Instructions
              </h3>
              <p className="mt-1 text-xs text-amber-800/80 leading-relaxed font-medium">
                Your reservation is confirmed! Please ensure you have a valid
                credit card or cash ready at the pick-up desk at{" "}
                <strong>{pickupLocation}</strong>. Our representative will meet
                you with the keys.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Right Column - Final Review (or Middle on Mobile) */}
      <aside className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 space-y-6 mb-8 lg:mb-0">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
            <CarIcon className="w-4 h-4" /> Trip Summary
          </h3>

          {selectedCar && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-14 w-20 overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-100">
                  <img
                    src={selectedCar.featuredImage || selectedCar.images?.[0]}
                    alt={selectedCar.carModel}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900">
                    {selectedCar.make} {selectedCar.carModel}
                  </p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    {selectedCar.type}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative pl-5 border-l-2 border-indigo-500">
                  <p className="text-[10px] font-bold text-indigo-600 uppercase">
                    Pickup
                  </p>
                  <p className="text-xs font-bold text-slate-800">
                    {pickupLocation}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {pickupDate} @ {pickupTime}
                  </p>
                </div>
                <div className="relative pl-5 border-l-2 border-slate-200">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Drop-off
                  </p>
                  <p className="text-xs font-bold text-slate-800">
                    {dropoffLocation || pickupLocation}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {returnDate} @ {returnTime}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 space-y-3 pt-6 border-t border-slate-100">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Rental ({rentalDays} days)</span>
              <span className="font-bold text-slate-900">
                Rs {baseRental.toFixed(2)}
              </span>
            </div>
            {deliveryFee > 0 && (
              <div className="flex justify-between text-xs text-slate-500">
                <span>Pick-up Fee</span>
                <span className="font-bold text-slate-900">
                  Rs {deliveryFee.toFixed(2)}
                </span>
              </div>
            )}
            {dropoffFee > 0 && (
              <div className="flex justify-between text-xs text-slate-500">
                <span>Drop-off Fee</span>
                <span className="font-bold text-slate-900">
                  Rs {dropoffFee.toFixed(2)}
                </span>
              </div>
            )}
            {extrasTotal > 0 && (
              <div className="flex justify-between text-xs text-slate-500">
                <span>Extra Add-ons</span>
                <span className="font-bold text-slate-900">
                  +Rs {extrasTotal.toFixed(2)}
                </span>
              </div>
            )}
            {protectionTotal > 0 && (
              <div className="flex justify-between text-xs text-slate-500">
                <span>Protection Coverage</span>
                <span className="font-bold text-slate-900">
                  +Rs {protectionTotal.toFixed(2)}
                </span>
              </div>
            )}
            {discountAmount > 0 && (
              <div className="flex justify-between items-center rounded-lg bg-indigo-50 px-3 py-2 border border-indigo-100">
                <span className="text-[10px] font-black uppercase text-indigo-600">
                  Promo Discount
                </span>
                <span className="text-sm font-black text-indigo-600">
                  -Rs {discountAmount.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between pt-4">
              <span className="text-sm font-black text-slate-900">
                Total Price
              </span>
              <span className="text-xl font-black text-indigo-600">
                Rs {totalAmount.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5" />
            <div>
              <p className="text-[11px] font-black uppercase text-emerald-800">
                Fully Protected
              </p>
              <p className="mt-1 text-xs text-emerald-700 leading-relaxed font-medium">
                Full coverage protection active. A refundable security deposit
                of €30.00 is due at pick-up.
              </p>
            </div>
          </div>
        </div> */}
      </aside>
    </div>
  );
}
