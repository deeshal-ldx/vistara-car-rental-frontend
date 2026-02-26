"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { SavePromoCodePayload, PromoCode } from "@/lib/promoService";
import { Tag, Calendar, Percent, Landmark, AlertCircle } from "lucide-react";

interface PromoFormProps {
  initialData?: PromoCode;
  onSubmit: (data: SavePromoCodePayload) => Promise<void>;
  loading?: boolean;
}

export default function PromoForm({
  initialData,
  onSubmit,
  loading,
}: PromoFormProps) {
  const [formData, setFormData] = useState<SavePromoCodePayload>({
    code: initialData?.code || "",
    discountType: initialData?.discountType || "percentage",
    value: initialData?.value || 0,
    minOrderValue: initialData?.minOrderValue || 0,
    expiryDate: initialData?.expiryDate
      ? new Date(initialData.expiryDate).toISOString().split("T")[0]
      : "",
    isActive: initialData?.isActive ?? true,
    maxUsage: initialData?.maxUsage || 0,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleToggleActive = () => {
    setFormData((prev) => ({ ...prev, isActive: !prev.isActive }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
              <Tag className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                General Information
              </span>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Promo Code
                </label>
                <Input
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="SUMMER25"
                  required
                  className="rounded-xl border-slate-100 bg-slate-50 h-11 uppercase font-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Discount Type
                  </label>
                  <select
                    name="discountType"
                    value={formData.discountType}
                    onChange={handleChange}
                    className="w-full flex h-11 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:bg-white"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (Rs)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Value
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                      {formData.discountType === "percentage" ? (
                        <Percent className="w-3.5 h-3.5" />
                      ) : (
                        <Landmark className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <Input
                      type="number"
                      name="value"
                      value={formData.value}
                      onChange={handleChange}
                      required
                      className="pl-9 rounded-xl border-slate-100 bg-slate-50 h-11"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Expiry Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    required
                    className="pl-10 rounded-xl border-slate-100 bg-slate-50 h-11"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
              <Landmark className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                Usage Rules
              </span>
            </div>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Minimum Order Value
                  </label>
                  <Input
                    type="number"
                    name="minOrderValue"
                    value={formData.minOrderValue}
                    onChange={handleChange}
                    placeholder="0"
                    className="rounded-xl border-slate-100 bg-slate-50 h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Max Usage Limit
                  </label>
                  <Input
                    type="number"
                    name="maxUsage"
                    value={formData.maxUsage || ""}
                    onChange={handleChange}
                    placeholder="Unlimited"
                    className="rounded-xl border-slate-100 bg-slate-50 h-11"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Promo Status
                    </p>
                    <p className="text-xs font-bold text-slate-900 mt-0.5">
                      {formData.isActive
                        ? "Currently Active"
                        : "Inactive / Draft"}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant={formData.isActive ? "success" : "secondary"}
                    className="rounded-xl h-9 text-[10px] font-black uppercase tracking-widest px-6"
                    onClick={handleToggleActive}
                  >
                    {formData.isActive ? "DISABLE" : "ENABLE"}
                  </Button>
                </div>
              </div>

              <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex gap-3">
                <AlertCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-black text-indigo-900 uppercase tracking-widest">
                    Admin Tip
                  </p>
                  <p className="text-xs text-indigo-700 font-medium leading-relaxed">
                    Ensure min order value is greater than the fixed discount
                    amount to prevent negative totals.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-8 border-t border-slate-100">
        <Button
          type="button"
          variant="outline"
          className="rounded-2xl h-12 px-8 font-black text-xs tracking-widest uppercase"
          onClick={() => window.history.back()}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
          className="rounded-2xl h-12 px-12 font-black text-xs tracking-widest uppercase shadow-lg shadow-indigo-100"
        >
          {loading
            ? "Saving..."
            : initialData
              ? "Update Promo"
              : "Create Promo"}
        </Button>
      </div>
    </form>
  );
}
