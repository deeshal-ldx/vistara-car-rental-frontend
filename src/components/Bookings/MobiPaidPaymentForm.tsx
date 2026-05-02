"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle, ExternalLink } from "lucide-react";
import { createMobiPaidPayment } from "@/lib/paymentService";

interface MobiPaidPaymentFormProps {
  onSuccess: () => void;
  onError: (message: string) => void;
  totalAmount: number;
  bookingId: string;
}

export default function MobiPaidPaymentForm({ 
  onSuccess, 
  onError, 
  totalAmount, 
  bookingId 
}: MobiPaidPaymentFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      const data = await createMobiPaidPayment({ bookingId });
      
      if (data.paymentUrl) {
        // Redirect to MobiPaid payment page
        window.location.href = data.paymentUrl;
      } else {
        throw new Error("No payment URL received");
      }
    } catch (error: any) {
      console.error("Payment request failed", error);
      const errorMsg = error.response?.data?.message || "Failed to initiate payment. Please try again.";
      setMessage(errorMsg);
      onError(errorMsg);
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 text-xs">
        <p className="font-bold mb-2">How it works:</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>Click "PAY NOW" to proceed to MobiPaid</li>
          <li>Complete payment on the MobiPaid page</li>
          <li>You'll be redirected back after payment</li>
        </ol>
      </div>

      {message && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-xs font-bold animate-in fade-in slide-in-from-top-1">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {message}
        </div>
      )}

      <Button
        onClick={handlePayment}
        disabled={isLoading}
        className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Processing...
          </div>
        ) : (
          <>
            <ExternalLink className="w-4 h-4" />
            PAY Rs {totalAmount.toLocaleString()} VIA MOBIPAID
          </>
        )}
      </Button>

      <div className="flex items-center justify-center gap-4 pt-4 opacity-40">
        <img src="https://docs.mobipaid.com/assets/img/logos/mobipaid_logo_dr.svg" alt="MobiPaid" className="h-5" />
        <div className="h-4 w-[1px] bg-slate-400" />
        <p className="text-[10px] font-bold uppercase tracking-widest">Secure Payment</p>
      </div>
    </div>
  );
}
