"use client";

import React, { useEffect, useState, use } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import CarForm from "@/components/Admin/CarForm";
import {
  fetchCarById,
  updateCar,
  SaveCarPayload,
  Car,
  uploadCarFeaturedImage,
  uploadCarImages,
} from "@/lib/carService";
import { useRouter } from "next/navigation";

interface EditCarPageProps {
  params: Promise<{ id: string }>;
}

export default function EditCarPage({ params }: EditCarPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const loadCar = async () => {
      try {
        const data = await fetchCarById(id);
        setCar(data);
      } catch (error) {
        console.error("Failed to fetch car", error);
        alert("Failed to load car data.");
      } finally {
        setFetching(false);
      }
    };
    loadCar();
  }, [id]);

  const handleSubmit = async (
    data: SaveCarPayload,
    uploads: { featuredFile: File | null; imageFiles: File[] },
  ) => {
    setLoading(true);
    try {
      const updated = await updateCar(id, data);
      if (uploads.featuredFile) {
        await uploadCarFeaturedImage(updated._id, uploads.featuredFile);
      }
      if (uploads.imageFiles.length > 0) {
        await uploadCarImages(updated._id, uploads.imageFiles);
      }
      router.push("/admin/cars");
    } catch (error) {
      console.error("Failed to update car", error);
      alert("Failed to update car. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <AdminLayout>
        <div className="p-8 text-center font-bold text-slate-400">Loading car data...</div>
      </AdminLayout>
    );
  }

  if (!car) {
    return (
      <AdminLayout>
        <div className="p-8 text-center font-bold text-red-400">Car not found.</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight underline decoration-indigo-200 underline-offset-8">Edit Car</h2>
          <p className="text-slate-500 font-medium mt-2">Update the details for {car.make} {car.carModel}.</p>
        </div>

        <CarForm initialData={car} onSubmit={handleSubmit} loading={loading} />
      </div>
    </AdminLayout>
  );
}
