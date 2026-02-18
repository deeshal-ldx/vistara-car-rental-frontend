"use client";

import React, { useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import BookingForm from "@/components/Admin/BookingForm";
import { createBooking, CreateBookingPayload } from "@/lib/bookingService";
import { useRouter } from "next/navigation";

export default function AddBookingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: CreateBookingPayload) => {
    setLoading(true);
    try {
      await createBooking(data);
      router.push("/admin/bookings");
    } catch (error) {
      console.error("Failed to create booking", error);
      alert("Failed to create booking. Please check car availability and customer details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight underline decoration-indigo-200 underline-offset-8">New Booking</h2>
          <p className="text-slate-500 font-medium mt-2">Create a manual reservation for a client.</p>
        </div>

        <BookingForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </AdminLayout>
  );
}
