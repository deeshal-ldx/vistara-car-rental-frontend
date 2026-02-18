"use client";

import React, { useEffect, useState, use } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import BookingForm from "@/components/Admin/BookingForm";
import { fetchBookingById, updateBooking, CreateBookingPayload, BookingDetails } from "@/lib/bookingService";
import { useRouter } from "next/navigation";

interface EditBookingPageProps {
  params: Promise<{ id: string }>;
}

export default function EditBookingPage({ params }: EditBookingPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const loadBooking = async () => {
      try {
        const data = await fetchBookingById(id);
        setBooking(data);
      } catch (error) {
        console.error("Failed to fetch booking", error);
        alert("Failed to load booking data.");
      } finally {
        setFetching(false);
      }
    };
    loadBooking();
  }, [id]);

  const handleSubmit = async (data: CreateBookingPayload) => {
    setLoading(true);
    try {
      await updateBooking(id, data);
      router.push("/admin/bookings");
    } catch (error) {
      console.error("Failed to update booking", error);
      alert("Failed to update booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <AdminLayout>
        <div className="p-8 text-center font-bold text-slate-400">Loading booking data...</div>
      </AdminLayout>
    );
  }

  if (!booking) {
    return (
      <AdminLayout>
        <div className="p-8 text-center font-bold text-red-400">Booking not found.</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight underline decoration-indigo-200 underline-offset-8">Edit Booking</h2>
          <p className="text-slate-500 font-medium mt-2">Update reservation details for #{id.slice(-6)}.</p>
        </div>

        <BookingForm initialData={booking} onSubmit={handleSubmit} loading={loading} />
      </div>
    </AdminLayout>
  );
}
