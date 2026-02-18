"use client";

import React, { useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import PromoForm from "@/components/Admin/PromoForm";
import { createPromoCode, SavePromoCodePayload } from "@/lib/promoService";
import { useRouter } from "next/navigation";

export default function AddPromoPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: SavePromoCodePayload) => {
    setLoading(true);
    try {
      await createPromoCode(data);
      router.push("/admin/promos");
    } catch (error) {
      console.error("Failed to create promo", error);
      alert("Failed to create promo code. Please check for duplicate codes.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight underline decoration-indigo-200 underline-offset-8">New Promo Code</h2>
          <p className="text-slate-500 font-medium mt-2">Create a new discount for marketing campaigns.</p>
        </div>

        <PromoForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </AdminLayout>
  );
}
