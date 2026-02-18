"use client";

import React, { useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import CarForm from "@/components/Admin/CarForm";
import { createCar, SaveCarPayload } from "@/lib/carService";
import { useRouter } from "next/navigation";

export default function AddCarPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: SaveCarPayload) => {
    setLoading(true);
    try {
      await createCar(data);
      router.push("/admin/cars");
    } catch (error) {
      console.error("Failed to create car", error);
      alert("Failed to create car. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight underline decoration-indigo-200 underline-offset-8">Add New Car</h2>
          <p className="text-slate-500 font-medium mt-2">Enter the details of the new vehicle to add it to your fleet.</p>
        </div>

        <CarForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </AdminLayout>
  );
}
