"use client";

import React, { useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { useRouter } from "next/navigation";
import { createProtectionPlan, SaveProtectionPlanPayload } from "@/lib/protectionPlanService";
import ProtectionPlanForm from "@/components/Admin/ProtectionPlanForm";
import { ArrowLeft, ShieldPlus } from "lucide-react";
import Link from "next/link";

export default function AddProtectionPlanPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (data: SaveProtectionPlanPayload) => {
    setLoading(true);
    try {
      await createProtectionPlan(data);
      router.push("/admin/protection-plans");
    } catch (error) {
      console.error("Failed to create protection plan", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <Link 
            href="/admin/protection-plans" 
            className="group flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-900 transition-colors"
        >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            BACK TO CONFIGURATION
        </Link>

        <div className="flex items-center gap-4 mb-2">
            <div className="bg-slate-900 p-3 rounded-2xl text-indigo-400 shadow-lg shadow-indigo-100/20">
                <ShieldPlus className="w-6 h-6" />
            </div>
            <div>
               <h2 className="text-3xl font-black text-slate-900 tracking-tight">New Protection Plan</h2>
               <p className="text-slate-500 font-medium">Define a new safety package for your fleet.</p>
            </div>
        </div>

        <div className="pt-4">
            <ProtectionPlanForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </div>
    </AdminLayout>
  );
}
