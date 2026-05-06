"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { CreateBookingPayload, BookingDetails, BookingDriverDetails } from "@/lib/bookingService";
import { fetchCars, Car } from "@/lib/carService";
import { fetchProtectionPlans, ProtectionPlan } from "@/lib/protectionPlanService";
import { X, Plus, Calendar, User, ShieldCheck, CreditCard, MapPin, Car as CarIcon, Info } from "lucide-react";

interface BookingFormProps {
  initialData?: any;
  onSubmit: (data: CreateBookingPayload) => Promise<void>;
  loading?: boolean;
}

export default function BookingForm({ initialData, onSubmit, loading }: BookingFormProps) {
  const [cars, setCars] = useState<Car[]>([]);
  const [protectionPlans, setProtectionPlans] = useState<ProtectionPlan[]>([]);
  const [formData, setFormData] = useState<CreateBookingPayload>({
    carId: initialData?.car?._id || "",
    startDate: initialData?.startDate ? new Date(initialData.startDate).toISOString().split('T')[0] : "",
    endDate: initialData?.endDate ? new Date(initialData.endDate).toISOString().split('T')[0] : "",
    paymentMethod: initialData?.paymentMethod || "manual",
    driverDetails: initialData?.driverDetails || {
      firstName: "",
      lastName: "",
      name: "",
      licenseNumber: "",
      phone: "",
      email: "",
      age: 25,
      ageGroup: "30-69",
      country: "Mauritius",
    },
    pickupLocation: initialData?.pickupLocation || "",
    dropoffLocation: initialData?.dropoffLocation || "",
    protectionPlanId: initialData?.protectionPlan?.plan?._id || "",
    extraServices: [],
  });

  useEffect(() => {
    const loadData = async () => {
      const [carsData, plansData] = await Promise.all([
        fetchCars(),
        fetchProtectionPlans(),
      ]);
      setCars(carsData);
      setProtectionPlans(plansData);
      
      // If adding new, set default locations if car selected
      if (!initialData && carsData.length > 0 && formData.carId) {
          const selectedCar = carsData.find(c => c._id === formData.carId);
          if (selectedCar) {
            setFormData(prev => ({
                ...prev,
                pickupLocation: selectedCar.location,
                dropoffLocation: selectedCar.location
            }));
          }
      }
    };
    loadData();
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (name.startsWith("driverDetails.")) {
      const key = name.split(".")[1];
      setFormData(prev => ({
        ...prev,
        driverDetails: {
          ...prev.driverDetails,
          [key]: type === "number" ? Number(value) : value,
        },
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCarChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const carId = e.target.value;
      const selectedCar = cars.find(c => c._id === carId);
      setFormData(prev => ({
          ...prev,
          carId,
          pickupLocation: selectedCar?.location || prev.pickupLocation,
          dropoffLocation: selectedCar?.location || prev.dropoffLocation
      }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Step 1: Car & Dates */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
             <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
                <CarIcon className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Car & Rental Details</span>
             </div>
             <CardContent className="p-6 space-y-4">
                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Select Vehicle</label>
                   <select 
                     name="carId" 
                     value={formData.carId} 
                     onChange={handleCarChange} 
                     required
                     className="w-full flex h-11 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:bg-white"
                   >
                      <option value="">Choose a car...</option>
                      {cars.map(car => (
                        <option key={car._id} value={car._id}>{car.make} {car.carModel} ({car.year})</option>
                      ))}
                   </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Start Date</label>
                      <Input 
                        type="date" 
                        name="startDate" 
                        value={formData.startDate} 
                        onChange={handleChange} 
                        required 
                        className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                      />
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">End Date</label>
                      <Input 
                        type="date" 
                        name="endDate" 
                        value={formData.endDate} 
                        onChange={handleChange} 
                        required 
                        className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                      />
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Pickup Location</label>
                      <Input 
                        name="pickupLocation" 
                        value={formData.pickupLocation} 
                        onChange={handleChange} 
                        placeholder="Airport, Hotel, etc."
                        required 
                        className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                      />
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Dropoff Location</label>
                      <Input 
                        name="dropoffLocation" 
                        value={formData.dropoffLocation} 
                        onChange={handleChange} 
                        placeholder="Airport, Hotel, etc."
                        required 
                        className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                      />
                   </div>
                </div>
             </CardContent>
          </Card>

          <Card className="border-none shadow-sm overflow-hidden">
             <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Payment & Protection</span>
             </div>
             <CardContent className="p-6 space-y-6">
                <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Protection Plan</label>
                   <div className="grid grid-cols-1 gap-2">
                      {protectionPlans.map(plan => (
                        <label key={plan._id} className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${formData.protectionPlanId === plan._id ? "border-indigo-500 bg-indigo-50" : "border-slate-100 bg-slate-50 hover:bg-white"}`}>
                           <div className="flex items-center gap-3">
                              <input 
                                type="radio" 
                                name="protectionPlanId" 
                                value={plan._id} 
                                checked={formData.protectionPlanId === plan._id}
                                onChange={handleChange}
                                className="w-4 h-4 text-indigo-600" 
                              />
                              <div>
                                <div className="text-xs font-bold text-slate-900">{plan.name}</div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase">{plan.subtitle}</div>
                              </div>
                           </div>
                           <div className="text-xs font-black text-slate-900">
                             Rs {plan.price} {plan.type === "per_day" ? "/day" : ""}
                           </div>
                        </label>
                      ))}
                   </div>
                </div>

                 <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Payment Method</label>
                    <select 
                      name="paymentMethod" 
                      value={formData.paymentMethod} 
                      onChange={handleChange} 
                      className="w-full flex h-11 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:bg-white"
                    >
                       <option value="manual">Manual / Bank Transfer</option>
                       <option value="cash">Cash on Delivery</option>
                       <option value="mobipaid">Online (MobiPaid)</option>
                    </select>
                 </div>
             </CardContent>
          </Card>
        </div>

        {/* Driver Details */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
             <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
                <User className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Driver Information</span>
             </div>
              <CardContent className="p-6 space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">First Name</label>
                       <Input 
                         name="driverDetails.firstName" 
                         value={(formData.driverDetails as any).firstName || ''} 
                         onChange={handleChange} 
                         placeholder="John" 
                         required 
                         className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                       />
                    </div>
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Last Name</label>
                       <Input 
                         name="driverDetails.lastName" 
                         value={(formData.driverDetails as any).lastName || ''} 
                         onChange={handleChange} 
                         placeholder="Doe" 
                         required 
                         className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                       />
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Phone Number</label>
                       <Input 
                         name="driverDetails.phone" 
                         value={formData.driverDetails.phone} 
                         onChange={handleChange} 
                         placeholder="+230 5..." 
                         required 
                         className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                       />
                    </div>
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Age</label>
                       <Input 
                         type="number" 
                         name="driverDetails.age" 
                         value={formData.driverDetails.age} 
                         onChange={handleChange} 
                         placeholder="25" 
                         required 
                         className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                       />
                    </div>
                 </div>

                 <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Email</label>
                    <Input 
                      name="driverDetails.email" 
                      value={(formData.driverDetails as any).email || ''} 
                      onChange={handleChange} 
                      placeholder="john@example.com" 
                      className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                    />
                 </div>

                 <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Driver's License Number</label>
                    <Input 
                      name="driverDetails.licenseNumber" 
                      value={formData.driverDetails.licenseNumber} 
                      onChange={handleChange} 
                      placeholder="ABC123456" 
                      className="rounded-xl border-slate-100 bg-slate-50 h-11" 
                    />
                 </div>

                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3">
                   <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                   <div>
                      <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest">Verify Information</p>
                      <p className="text-xs text-amber-700 font-medium">Ensure driver details match their legal identification for insurance purposes.</p>
                   </div>
                </div>
             </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-8 border-t border-slate-100">
         <Button type="button" variant="outline" className="rounded-2xl h-12 px-8 font-black text-xs tracking-widest uppercase" onClick={() => window.history.back()}>
            Cancel
         </Button>
         <Button type="submit" disabled={loading} className="rounded-2xl h-12 px-12 font-black text-xs tracking-widest uppercase shadow-lg shadow-indigo-100">
            {loading ? "Saving..." : initialData ? "Update Booking" : "Create Booking"}
         </Button>
      </div>
    </form>
  );
}
