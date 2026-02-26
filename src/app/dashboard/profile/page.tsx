"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchProfile, updateProfile } from "@/lib/authService";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { 
    User, 
    Mail, 
    Phone, 
    MapPin, 
    Loader2, 
    CheckCircle2, 
    ShieldCheck, 
    Camera,
    Save,
    Info
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const queryClient = useQueryClient();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["user-profile"],
    queryFn: fetchProfile,
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
        address: profile.address || "",
      });
    }
  }, [profile]);

  const updateMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      setSuccessMessage("Account synchronized successfully!");
      setTimeout(() => setSuccessMessage(null), 4000);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
    });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="animate-spin text-slate-900" size={40} />
        <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Loading Profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Profile Settings</h1>
        {/* <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Manage your account information</p> */}
      </div>

      <Card className="rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-2xl shadow-slate-200/50 bg-white">
        <form onSubmit={handleSubmit} className="space-y-8">
          {successMessage && (
            <div className="flex items-center p-5 text-emerald-800 bg-emerald-50 rounded-2xl border border-emerald-100 animate-in zoom-in-95 duration-300">
              <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center mr-4">
                <CheckCircle2 size={18} />
              </div>
              <p className="text-sm font-black uppercase tracking-tight">{successMessage}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="h-12 pl-12 bg-slate-100 border-transparent rounded-2xl font-bold text-slate-900 placeholder:text-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100 transition-all"
                  />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="h-12 pl-12 bg-slate-100 border-transparent rounded-2xl font-bold text-slate-900 placeholder:text-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100 transition-all"
                  />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
              <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="h-12 pl-12 bg-slate-100 border-transparent rounded-2xl font-bold text-slate-900 placeholder:text-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100 transition-all"
                  />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Home Address</label>
              <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Complete address"
                    className="h-12 pl-12 bg-slate-100 border-transparent rounded-2xl font-bold text-slate-900 placeholder:text-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100 transition-all"
                  />
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              disabled={updateMutation.isPending}
              className="w-full h-12 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-800 shadow-xl transition-all active:scale-[0.98] group"
            >
              {updateMutation.isPending ? (
                <>
                  <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                  Updating Profile...
                </>
              ) : (
                <>
                  <Save className="mr-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
