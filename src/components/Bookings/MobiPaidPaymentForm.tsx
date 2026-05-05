"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle, ExternalLink, Loader2 } from "lucide-react";
import { createMobiPaidPayment } from "@/lib/paymentService";

interface MobiPaidPaymentFormProps {
  onSuccess: () => void;
  onError: (message: string) => void;
  totalAmount: number;
  bookingId: string;
}

export default function MobiPaidPaymentForm({
  onSuccess,
  totalAmount,
  bookingId,
  onError,
}: MobiPaidPaymentFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      const data = await createMobiPaidPayment({ bookingId });

      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      } else {
        const errorMsg = "Failed to create payment request";
        setMessage(errorMsg);
        // onError(errorMsg);
        setIsLoading(false);
      }
    } catch (error: any) {
      console.error("Payment failed", error);
      const errorMsg =
        error.response?.data?.message ||
        "Failed to initiate payment. Please try again.";
      setMessage(errorMsg);
      // onError(errorMsg);
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-xl bg-blue-50 border border-blue-100 text-center space-y-4">
        <h3 className="font-bold text-blue-900">Pay with MobiPaid</h3>
        <p className="text-sm text-blue-700">
          You will be redirected to MobiPaid's secure payment page to complete
          your payment of{" "}
          <span className="font-bold">Rs {totalAmount.toLocaleString()}</span>
        </p>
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
        className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Redirecting...
          </div>
        ) : (
          <>
            <ExternalLink className="w-4 h-4" />
            PAY Rs {totalAmount.toLocaleString()} VIA MOBIPAID
          </>
        )}
      </Button>

      <div className="flex items-center justify-center gap-4 pt-4 opacity-40">
        <p className="text-[10px] font-bold uppercase tracking-widest">
          Secure Payment Powered by MobiPaid
        </p>
      </div>
    </div>
  );
}
