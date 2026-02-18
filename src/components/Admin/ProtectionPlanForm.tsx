"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ProtectionPlan, SaveProtectionPlanPayload } from "@/lib/protectionPlanService";
import { Shield, Plus, Trash2, List, Landmark, Ruler, AlertCircle } from "lucide-react";

interface ProtectionPlanFormProps {
  initialData?: ProtectionPlan;
  onSubmit: (data: SaveProtectionPlanPayload) => Promise<void>;
  loading?: boolean;
}

export default function ProtectionPlanForm({ initialData, onSubmit, loading }: ProtectionPlanFormProps) {
  const [formData, setFormData] = useState<SaveProtectionPlanPayload>({
    name: initialData?.name || "",
    subtitle: initialData?.subtitle || "",
    price: initialData?.price || 0,
    type: initialData?.type || "per_day",
    features: initialData?.features || [""],
    isActive: initialData?.isActive ?? true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData(prev => ({ ...prev, features: newFeatures }));
  };

  const addFeature = () => {
    setFormData(prev => ({ ...prev, features: [...prev.features, ""] }));
  };

  const removeFeature = (index: number) => {
    if (formData.features.length <= 1) return;
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, features: newFeatures }));
  };

  const handleToggleActive = () => {
    setFormData(prev => ({ ...prev, isActive: !prev.isActive }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Filter out empty features
    const cleanedPayload = {
        ...formData,
        features: formData.features.filter(f => f.trim() !== ""),
    };
    await onSubmit(cleanedPayload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* General Info */}
          <Card className="border-none shadow-sm overflow-hidden">
             <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Base Configuration</span>
             </div>
             <CardContent className="p-6 space-y-4">
                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Plan Name</label>
                   <Input 
                     name="name" 
                     value={formData.name} 
                     onChange={handleChange} 
                     placeholder="e.g., Premium Protection" 
                     required 
                     className="rounded-xl border-slate-100 bg-slate-50 h-11 font-bold" 
                   />
                </div>

                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Subtitle / Short Description</label>
                   <Input 
                     name="subtitle" 
                     value={formData.subtitle} 
                     onChange={handleChange} 
                     placeholder="e.g., Best value for complete peace of mind" 
                     required 
                     className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                   />
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Pricing Type</label>
                      <select 
                        name="type" 
                        value={formData.type} 
                        onChange={handleChange} 
                        className="w-full flex h-11 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:bg-white font-medium"
                      >
                         <option value="per_day">Per Day</option>
                         <option value="flat">Flat Fee</option>
                      </select>
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Price (Rs)</label>
                      <div className="relative">
                         <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                            <Landmark className="w-3.5 h-3.5" />
                         </div>
                         <Input 
                           type="number" 
                           name="price" 
                           value={formData.price} 
                           onChange={handleChange} 
                           required 
                           className="pl-9 rounded-xl border-slate-100 bg-slate-50 h-11 font-bold" 
                         />
                      </div>
                   </div>
                </div>
             </CardContent>
          </Card>

          {/* Status */}
          <Card className="border-none shadow-sm overflow-hidden">
             <CardContent className="p-6">
                <div className="flex items-center justify-between">
                   <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Plan Visibility</p>
                      <p className="text-xs font-bold text-slate-900 mt-0.5">{formData.isActive ? "Visible in booking flow" : "Hidden / Disabled"}</p>
                   </div>
                   <Button 
                     type="button" 
                     variant={formData.isActive ? "success" : "secondary"} 
                     className="rounded-xl h-9 text-[10px] font-black uppercase tracking-widest px-6"
                     onClick={handleToggleActive}
                   >
                      {formData.isActive ? "DEACTIVATE" : "ACTIVATE"}
                   </Button>
                </div>
             </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Features List */}
          <Card className="border-none shadow-sm overflow-hidden">
             <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <List className="w-4 h-4 text-indigo-400" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Plan Features</span>
                </div>
                <button 
                  type="button" 
                  onClick={addFeature}
                  className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 p-1 rounded-lg transition-colors"
                >
                    <Plus className="w-4 h-4" />
                </button>
             </div>
             <CardContent className="p-6 space-y-3">
                {formData.features.map((feature, index) => (
                    <div key={index} className="flex gap-2">
                        <Input 
                          value={feature}
                          onChange={(e) => handleFeatureChange(index, e.target.value)}
                          placeholder={`Feature #${index + 1}`}
                          className="rounded-xl border-slate-100 bg-slate-50 h-10 text-sm"
                        />
                        {formData.features.length > 1 && (
                            <Button 
                              type="button" 
                              variant="ghost" 
                              size="sm"
                              className="h-10 w-10 p-0 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-xl"
                              onClick={() => removeFeature(index)}
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        )}
                    </div>
                ))}
                
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex gap-3 mt-4">
                   <AlertCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                   <div>
                      <p className="text-[10px] font-black text-emerald-900 uppercase tracking-widest">Pro Tip</p>
                      <p className="text-xs text-emerald-700 font-medium leading-relaxed">Keep features concise. Use bullet points that highlights clear benefits like "Zero Excess" or "Theft Protection".</p>
                   </div>
                </div>
             </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-8 border-t border-slate-100">
         <Button type="button" variant="outline" className="rounded-2xl h-12 px-8 font-black text-xs tracking-widest uppercase" onClick={() => window.history.back()}>
            Discard Changes
         </Button>
         <Button type="submit" disabled={loading} className="rounded-2xl h-12 px-12 font-black text-xs tracking-widest uppercase shadow-lg shadow-indigo-100">
            {loading ? "Processing..." : initialData ? "Update Protection Plan" : "Save Plan"}
         </Button>
      </div>
    </form>
  );
}
