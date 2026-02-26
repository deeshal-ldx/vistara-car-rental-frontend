"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Plane, Users, Calendar, Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface AirportTransferFormProps {
  transferType: "one_way" | "two_way";
  setTransferType: (type: "one_way" | "two_way") => void;
  numberOfTravelers: number;
  setNumberOfTravelers: (val: number) => void;
  customerName: string;
  setCustomerName: (val: string) => void;
  customerEmail: string;
  setCustomerEmail: (val: string) => void;
  customerPhone: string;
  setCustomerPhone: (val: string) => void;
  pickupLocation: string;
  setPickupLocation: (val: string) => void;
  dropoffLocation: string;
  setDropoffLocation: (val: string) => void;
  startDate: string;
  setStartDate: (val: string) => void;
  flightNumber: string;
  setFlightNumber: (val: string) => void;
  pickupTime: string;
  setPickupTime: (val: string) => void;
  returnDate: string;
  setReturnDate: (val: string) => void;
  returnTime: string;
  setReturnTime: (val: string) => void;
  additionalInfo: string;
  setAdditionalInfo: (val: string) => void;
}

export default function AirportTransferForm({
  transferType,
  setTransferType,
  numberOfTravelers,
  setNumberOfTravelers,
  customerName,
  setCustomerName,
  customerEmail,
  setCustomerEmail,
  customerPhone,
  setCustomerPhone,
  pickupLocation,
  setPickupLocation,
  dropoffLocation,
  setDropoffLocation,
  startDate,
  setStartDate,
  flightNumber,
  setFlightNumber,
  pickupTime,
  setPickupTime,
  returnDate,
  setReturnDate,
  returnTime,
  setReturnTime,
  additionalInfo,
  setAdditionalInfo,
}: AirportTransferFormProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4  duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Transfer Type Selection */}
        <div className="space-y-4">
          <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Transfer Type</Label>
          <RadioGroup
            value={transferType}
            onValueChange={(val: any) => setTransferType(val)}
            className="grid grid-cols-2 gap-4"
          >
            <div 
              onClick={() => setTransferType("one_way")}
              className={cn(
                "flex items-center space-x-2 rounded-2xl border p-4 transition-all cursor-pointer hover:border-indigo-100",
                transferType === "one_way" ? "border-[#1a3626] bg-green-50/50" : "border-slate-100"
              )}
            >
              <RadioGroupItem value="one_way" id="one_way" />
              <Label htmlFor="one_way" className="font-bold text-slate-700 cursor-pointer">One Way</Label>
            </div>
            <div 
              onClick={() => setTransferType("two_way")}
              className={cn(
                "flex items-center space-x-2 rounded-2xl border p-4 transition-all cursor-pointer hover:border-indigo-100",
                transferType === "two_way" ? "border-[#1a3626] bg-green-50/50" : "border-slate-100"
              )}
            >
              <RadioGroupItem value="two_way" id="two_way" />
              <Label htmlFor="two_way" className="font-bold text-slate-700 cursor-pointer">Two Way</Label>
            </div>
          </RadioGroup>
        </div>

        {/* Travelers */}
        <div className="space-y-4">
          <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Number of Travelers</Label>
          <div className="relative">
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              type="number"
              min={1}
              value={numberOfTravelers}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNumberOfTravelers(parseInt(e.target.value) || 1)}
              className="pl-12 h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Name */}
        <div className="space-y-4">
          <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Customer Name</Label>
          <Input
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="John Doe"
            className="h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
          />
        </div>

        {/* Email */}
        <div className="space-y-4">
          <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Email Address</Label>
          <Input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="john@example.com"
            className="h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
          />
        </div>

        {/* Phone */}
        <div className="space-y-4">
          <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Phone Number</Label>
          <Input
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="+230 123 4567"
            className="h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Locations */}
        <div className="space-y-6">
            <div className="space-y-4">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Pickup Location</Label>
                <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        placeholder="e.g. SSR International Airport"
                        className="pl-12 h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
                    />
                </div>
            </div>

            <div className="space-y-4">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Dropoff Location</Label>
                <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        value={dropoffLocation}
                        onChange={(e) => setDropoffLocation(e.target.value)}
                        placeholder="e.g. Hilton Resort, Flic en Flac"
                        className="pl-12 h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
                    />
                </div>
            </div>
        </div>

        {/* Pickup Date & Time */}
        <div className="space-y-6">
            <div className="space-y-4">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Pickup Date</Label>
                <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="pl-12 h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
                    />
                </div>
            </div>

            <div className="space-y-4">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Pickup Time</Label>
                <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="pl-12 h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
                    />
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Flight Details */}
        <div className="space-y-6">
            <div className="space-y-4">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Flight Number (Optional)</Label>
                <div className="relative">
                    <Plane className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        value={flightNumber}
                        onChange={(e) => setFlightNumber(e.target.value)}
                        placeholder="MK 852"
                        className="pl-12 h-14 rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold"
                    />
                </div>
            </div>
        </div>

        {/* Return Details (if two-way) */}
        {transferType === "two_way" && (
            <div className="space-y-6 p-6 rounded-xl  border border-indigo-100 animate-in zoom-in-95 duration-300">
                <h3 className="text-sm font-black text-slate-600 uppercase tracking-widest">Return Journey Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Return Date</Label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                            <Input
                                type="date"
                                value={returnDate}
                                onChange={(e) => setReturnDate(e.target.value)}
                                className="pl-10 h-12 rounded-xl border-white focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold shadow-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Return Time</Label>
                        <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                            <Input
                                type="time"
                                value={returnTime}
                                onChange={(e) => setReturnTime(e.target.value)}
                                className="pl-10 h-12 rounded-xl border-white focus:border-indigo-600 focus:ring-indigo-100 transition-all font-bold shadow-sm"
                            />
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* Additional Info */}
      <div className="space-y-4">
        <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Additional Information</Label>
        <Textarea
          value={additionalInfo}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setAdditionalInfo(e.target.value)}
          placeholder="e.g. Extra large luggage, baby seat requirements, etc."
          className="rounded-2xl border-slate-100 focus:border-indigo-600 focus:ring-indigo-100 transition-all font-medium py-4 px-6 min-h-[120px]"
        />
      </div>
    </div>
  );
}
