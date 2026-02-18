"use client";

import React, { useEffect, useState, use } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import PromoForm from "@/components/Admin/PromoForm";
import { fetchPromoCodeById, updatePromoCode, SavePromoCodePayload, PromoCode } from "@/lib/promoService";
import { useRouter } from "next/navigation";

interface EditPromoPageProps {
  params: Promise<{ id: string }>;
}

export default function EditPromoPage({ params }: EditPromoPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [promo, setPromo] = useState<PromoCode | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const loadPromo = async () => {
      try {
        const data = await fetchPromoCodeById(id);
        setPromo(data);
      } catch (error) {
        console.error("Failed to fetch promo", error);
        alert("Failed to load promo data.");
      } finally {
        setFetching(false);
      }
    };
    loadPromo();
  }, [id]);

  const handleSubmit = async (data: SavePromoCodePayload) => {
    setLoading(true);
    try {
      await updatePromoCode(id, data);
      router.push("/admin/promos");
    } catch (error) {
      console.error("Failed to update promo", error);
      alert("Failed to update promo code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <AdminLayout>
        <div className="p-8 text-center font-bold text-slate-400">Loading promo data...</div>
      </AdminLayout>
    );
  }

  if (!promo) {
    return (
      <AdminLayout>
        <div className="p-8 text-center font-bold text-red-400">Promo code not found.</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight underline decoration-indigo-200 underline-offset-8">Edit Promo</h2>
          <p className="text-slate-500 font-medium mt-2">Update configuration for {promo.code}.</p>
        </div>

        <PromoForm initialData={promo} onSubmit={handleSubmit} loading={loading} />
      </div>
    </AdminLayout>
  );
}
