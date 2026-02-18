"use client";

import React, { useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { AlertCircle, Lock } from "lucide-react";
import { confirmPayment } from "@/lib/paymentService";

interface StripePaymentFormProps {
  onSuccess: () => void;
  totalAmount: number;
  bookingId: string;
}

export default function StripePaymentForm({ onSuccess, totalAmount, bookingId }: StripePaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.href,
      },
      redirect: "if_required",
    });

    if (error) {
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(error.message || "An error occurred.");
      } else {
        setMessage("An unexpected error occurred.");
      }
      setIsLoading(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      try {
        await confirmPayment({
            bookingId,
            paymentIntentId: paymentIntent.id
        });
        onSuccess();
      } catch (confirmError: any) {
        console.error("Confirmation failed", confirmError);
        setMessage(confirmError.response?.data?.message || "Payment succeeded but confirmation failed. Please contact support.");
        setIsLoading(false);
      }
    } else {
      setMessage("Payment status: " + (paymentIntent?.status || "unknown"));
      setIsLoading(false);
    }
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement id="payment-element" options={{ layout: "tabs" }} />
      
      {message && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-xs font-bold animate-in fade-in slide-in-from-top-1">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {message}
        </div>
      )}

      <Button
        disabled={isLoading || !stripe || !elements}
        className="w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Processing...
          </div>
        ) : (
          <>
            <Lock className="w-4 h-4" />
            PAY Rs {totalAmount.toLocaleString()} SECURELY
          </>
        )}
      </Button>

      <div className="flex items-center justify-center gap-4 pt-4 opacity-40">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-5" />
        <div className="h-4 w-[1px] bg-slate-400" />
        <p className="text-[10px] font-bold uppercase tracking-widest">SSL Secure Payment</p>
      </div>
    </form>
  );
}
