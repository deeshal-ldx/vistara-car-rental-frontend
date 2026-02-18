"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { useRouter, useParams } from "next/navigation";
import {
  fetchProtectionPlanById,
  updateProtectionPlan,
  SaveProtectionPlanPayload,
  ProtectionPlan,
} from "@/lib/protectionPlanService";
import ProtectionPlanForm from "@/components/Admin/ProtectionPlanForm";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function EditProtectionPlanPage() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [plan, setPlan] = useState<ProtectionPlan | null>(null);
  const router = useRouter();
  const { id } = useParams();

  useEffect(() => {
    const loadPlan = async () => {
      try {
        const data = await fetchProtectionPlanById(id as string);
        setPlan(data);
      } catch (error) {
        console.error("Failed to fetch plan", error);
      } finally {
        setFetching(false);
      }
    };
    if (id) loadPlan();
  }, [id]);

  const handleSubmit = async (data: SaveProtectionPlanPayload) => {
    setLoading(true);
    try {
      await updateProtectionPlan(id as string, data);
      router.push("/admin/protection-plans");
    } catch (error) {
      console.error("Failed to update protection plan", error);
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
          <div className="bg-slate-900 p-3 rounded-2xl text-emerald-400 shadow-lg shadow-emerald-100/20">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Edit Protection Plan
            </h2>
            <p className="text-slate-500 font-medium">
              Fine-tune the coverage details and pricing.
            </p>
          </div>
        </div>

        <div className="pt-4">
          {fetching ? (
            <div className="h-64 flex items-center justify-center text-slate-400 font-bold italic">
              Fetching plan details...
            </div>
          ) : plan ? (
            <ProtectionPlanForm
              initialData={plan}
              onSubmit={handleSubmit}
              loading={loading}
            />
          ) : (
            <div className="h-64 flex flex-col items-center justify-center gap-4 text-slate-400">
              <p className="font-bold">Plan not found.</p>
              <Link href="/admin/protection-plans">
                <Button variant="outline" className="rounded-xl">
                  Go Back
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
