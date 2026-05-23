"use client";

import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  loginUser,
  upsertUser,
  type AuthResponse,
} from "../../lib/authService";
import {
  User,
  Mail,
  Phone,
  Globe,
  CreditCard,
  Wallet,
  ChevronLeft,
  ChevronRight,
  Lock,
  ShieldCheck,
  UserPlus,
  LogIn,
  Ticket,
  Car,
  Calendar,
  MapPin,
  Tag,
  Loader2,
  X,
} from "lucide-react";

type DriverDetailsProps = {
  driverTitle: "Mr." | "Ms." | "Mrs.";
  setDriverTitle: (val: "Mr." | "Ms." | "Mrs.") => void;
  driverFirstName: string;
  setDriverFirstName: (val: string) => void;
  driverLastName: string;
  setDriverLastName: (val: string) => void;
  driverEmail: string;
  setDriverEmail: (val: string) => void;
  driverPhone: string;
  setDriverPhone: (val: string) => void;
  driverLicense: string;
  setDriverLicense: (val: string) => void;
  driverAgeGroup: "18-29" | "30-69" | "70+";
  setDriverAgeGroup: (val: "18-29" | "30-69" | "70+") => void;
  driverCountry: string;
  setDriverCountry: (val: string) => void;
  paymentMode: "mobipaid" | "cash";
  setPaymentMode: (val: "mobipaid" | "cash") => void;
  bookingError: string | null;
  appliedPromo: { code: string; discountAmount: number } | null;
  subtotal: number;
  discountAmount: number;
  totalAmount: number;
  extrasTotal: number;
  protectionTotal: number;
  baseRental: number;
  deliveryFee: number;
  dropoffFee: number;
  onApplyPromo: (
    code: string,
  ) => Promise<{ success: boolean; message?: string }>;
  onRemovePromo: () => void;
  selectedCar: any;
  rentalDays: number;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  returnDate: string;
  onBack: () => void;
  onContinue: () => void | Promise<void>;
  isConfirmingBooking?: boolean;
};

export default function DriverDetails({
  driverTitle,
  setDriverTitle,
  driverFirstName,
  setDriverFirstName,
  driverLastName,
  setDriverLastName,
  driverEmail,
  setDriverEmail,
  driverPhone,
  setDriverPhone,
  driverLicense,
  setDriverLicense,
  driverAgeGroup,
  setDriverAgeGroup,
  driverCountry,
  setDriverCountry,
  paymentMode,
  setPaymentMode,
  bookingError,
  appliedPromo,
  subtotal,
  discountAmount,
  totalAmount,
  extrasTotal,
  protectionTotal,
  baseRental,
  deliveryFee,
  dropoffFee,
  onApplyPromo,
  onRemovePromo,
  selectedCar,
  rentalDays,
  pickupLocation,
  dropoffLocation,
  pickupDate,
  returnDate,
  onBack,
  onContinue,
  isConfirmingBooking = false,
}: DriverDetailsProps) {
  const [authUser, setAuthUser] = useState<{
    name: string;
    email: string;
  } | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  useEffect(() => {
    if (driverCountry !== "Mauritius") {
      setDriverCountry("Mauritius");
    }
  }, [driverCountry, setDriverCountry]);
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [isApplying, setIsApplying] = useState(false);
  const [promoMsg, setPromoMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [guestPassword, setGuestPassword] = useState("");
  const [errors, setErrors] = useState<{
    driverFirstName?: string;
    driverLastName?: string;
    driverEmail?: string;
    driverPhone?: string;
    driverLicense?: string;
    guestPassword?: string;
  }>({});

  // Keep auth effect logic
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("car_rental_user");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed?.name && parsed?.email)
          setAuthUser({ name: parsed.name, email: parsed.email });
      } catch {
        setAuthUser(null);
      }
    }
  }, []);

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      loginUser({ email, password }),
    onSuccess: (data: AuthResponse) => {
      setAuthUser({ name: data.name, email: data.email });
    },
  });

  const upsertMutation = useMutation({
    mutationFn: (payload: any) => upsertUser(payload),
    onSuccess: (data: AuthResponse) => {
      setAuthUser({ name: data.name, email: data.email });
    },
  });

  const handleUseMeAsDriver = () => {
    if (!authUser) return;
    const parts = authUser.name.trim().split(" ");
    setDriverFirstName(parts[0] || "");
    setDriverLastName(parts.slice(1).join(" "));
    setDriverEmail(authUser.email);
  };

  const handleApply = async () => {
    if (!promoCodeInput) return;
    setIsApplying(true);
    setPromoMsg(null);
    const res = await onApplyPromo(promoCodeInput);
    if (res.success) {
      setPromoMsg({ type: "success", text: "Promo code applied!" });
      setPromoCodeInput("");
    } else {
      setPromoMsg({ type: "error", text: res.message || "Invalid code" });
    }
    setIsApplying(false);
  };

  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!driverFirstName.trim()) newErrors.driverFirstName = "First name is required";
    if (!driverLastName.trim()) newErrors.driverLastName = "Last name is required";
    if (!driverEmail.trim()) {
      newErrors.driverEmail = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(driverEmail)) {
      newErrors.driverEmail = "Invalid email format";
    }
    if (!driverPhone.trim()) {
      newErrors.driverPhone = "Phone number is required";
    } else if (!/^[\d\s\+\-\(\)]{7,}$/.test(driverPhone.trim())) {
      newErrors.driverPhone = "Invalid phone number";
    }
    if (!authUser && !guestPassword) newErrors.guestPassword = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFinalize = async () => {
    if (!validateForm()) return;
    if (!selectedCar) return;
    // If not logged in, upsert the user first
    if (!authUser) {
      try {
        await upsertMutation.mutateAsync({
          name: `${driverFirstName} ${driverLastName}`.trim(),
          email: driverEmail,
          password: guestPassword,
          role: "customer",
        });
      } catch (err: any) {
        console.error("Upsert failed", err);
        return;
      }
    }
    await onContinue();
  };

  const isSubmitting = upsertMutation.isPending || isConfirmingBooking;
  const confirmLabel = upsertMutation.isPending
    ? "Setting up account..."
    : isConfirmingBooking
      ? paymentMode === "mobipaid"
        ? "Creating booking & payment..."
        : "Creating booking..."
      : "Confirm Booking";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px] items-start">
      <div className="space-y-6">
        {/* Auth Section */}
        {!authUser ? (
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <LogIn className="w-4 h-4 text-indigo-600" /> Returning
                customer?
              </h3>
              <p className="text-xs text-slate-500">
                Sign in to sync your profile
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-xl border border-white bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-xl border border-white bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
              <button
                onClick={() =>
                  upsertMutation.mutate({
                    email: loginEmail,
                    password: loginPassword,
                  })
                }
                disabled={upsertMutation.isPending}
                className="rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-600 disabled:opacity-50"
              >
                {loginMutation.isPending ? "..." : "Sign In"}
              </button>
            </div>
            {loginMutation.isError && (
              <p className="mt-2 text-[10px] text-red-500 font-medium">
                Invalid credentials. Please try again.
              </p>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between rounded-2xl bg-emerald-50 p-4 border border-emerald-100">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">
                {authUser.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Signed in as {authUser.name}
                </p>
                <p className="text-xs text-emerald-700/70">{authUser.email}</p>
              </div>
            </div>
            <button
              onClick={handleUseMeAsDriver}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-800 underline underline-offset-4"
            >
              Use my details
            </button>
          </div>
        )}

        {/* Form Section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-600" /> Main Driver Details
            </h3>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Required *
            </span>
          </div>

          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-[120px_1fr_1fr]">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Title
                </label>
                <select
                  value={driverTitle}
                  onChange={(e) => setDriverTitle(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm outline-none focus:border-indigo-500"
                >
                  <option>Mr.</option>
                  <option>Ms.</option>
                  <option>Mrs.</option>
                </select>
              </div>
               <div className="space-y-1.5">
                 <label className="text-xs font-bold text-slate-700">
                   First Name
                 </label>
                 <input
                   type="text"
                   value={driverFirstName}
                   onChange={(e) => {
                     setDriverFirstName(e.target.value);
                     setErrors((prev) => ({ ...prev, driverFirstName: undefined }));
                   }}
                   className={`w-full rounded-xl border p-2.5 text-sm outline-none focus:border-indigo-500 ${
                     errors.driverFirstName ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"
                   }`}
                 />
                 {errors.driverFirstName && (
                   <p className="text-[10px] font-bold text-red-500">{errors.driverFirstName}</p>
                 )}
               </div>
               <div className="space-y-1.5">
                 <label className="text-xs font-bold text-slate-700">
                   Last Name
                 </label>
                 <input
                   type="text"
                   value={driverLastName}
                   onChange={(e) => {
                     setDriverLastName(e.target.value);
                     setErrors((prev) => ({ ...prev, driverLastName: undefined }));
                   }}
                   className={`w-full rounded-xl border p-2.5 text-sm outline-none focus:border-indigo-500 ${
                     errors.driverLastName ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"
                   }`}
                 />
                 {errors.driverLastName && (
                   <p className="text-[10px] font-bold text-red-500">{errors.driverLastName}</p>
                 )}
               </div>
            </div>

             <div className="grid gap-4 md:grid-cols-2">
               <div className="space-y-1.5">
                 <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                   <Mail className="w-3 h-3" /> Email *
                 </label>
                 <input
                   type="email"
                   value={driverEmail}
                   onChange={(e) => {
                     setDriverEmail(e.target.value);
                     setErrors((prev) => ({ ...prev, driverEmail: undefined }));
                   }}
                   className={`w-full rounded-xl border p-2.5 text-sm outline-none focus:border-indigo-500 ${
                     errors.driverEmail ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"
                   }`}
                 />
                 {errors.driverEmail && (
                   <p className="text-[10px] font-bold text-red-500">{errors.driverEmail}</p>
                 )}
               </div>
               <div className="space-y-1.5">
                 <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                   <Phone className="w-3 h-3" /> Phone *
                 </label>
                 <input
                   type="tel"
                   value={driverPhone}
                   onChange={(e) => {
                     setDriverPhone(e.target.value);
                     setErrors((prev) => ({ ...prev, driverPhone: undefined }));
                   }}
                   className={`w-full rounded-xl border p-2.5 text-sm outline-none focus:border-indigo-500 ${
                     errors.driverPhone ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50"
                   }`}
                 />
                 {errors.driverPhone && (
                   <p className="text-[10px] font-bold text-red-500">{errors.driverPhone}</p>
                 )}
               </div>
             </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-700">
                  Driver's Age Group
                </label>
                <div className="flex gap-2">
                  {(["18-29", "30-69", "70+"] as const).map((group) => (
                    <button
                      key={group}
                      onClick={() => setDriverAgeGroup(group)}
                      className={`flex-1 rounded-lg py-2 text-xs font-bold border transition-all ${
                        driverAgeGroup === group
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200"
                          : "bg-white border-slate-200 text-slate-500 hover:border-slate-400"
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>
              {/* <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                  <Globe className="w-3 h-3" /> Country
                </label>
                <div className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm text-slate-700">
                  Mauritius
                </div>
              </div> */}
            </div>

             <div className="space-y-1.5 pt-2">
               <label className="text-xs font-bold text-slate-700">
                 Driver's License Number
               </label>
               <input
                 type="text"
                 placeholder="e.g. ABC12345678"
                 value={driverLicense}
                 onChange={(e) => setDriverLicense(e.target.value)}
                 className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm outline-none focus:border-indigo-500"
               />
             </div>

            {!authUser && (
              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-bold text-indigo-600 flex items-center gap-2">
                  <Lock className="w-3 h-3" /> Create Account Password
                </label>
               <input
                 type="password"
                 placeholder="Set a password for your new account"
                 value={guestPassword}
                 onChange={(e) => {
                   setGuestPassword(e.target.value);
                   setErrors((prev) => ({ ...prev, guestPassword: undefined }));
                 }}
                 className={`w-full rounded-xl p-2.5 text-sm outline-none focus:border-indigo-500 ${
                   errors.guestPassword ? "border border-red-300 bg-red-50" : "border border-indigo-100 bg-indigo-50/30"
                 }`}
               />
               {errors.guestPassword && (
                 <p className="text-[10px] font-bold text-red-500">{errors.guestPassword}</p>
               )}
                <p className="text-[10px] text-slate-500">
                  We'll create an account for you so you can manage your
                  bookings later.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Payment & Options */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-5 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-indigo-600" /> Choose Payment
              Method
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div
                onClick={() => setPaymentMode("mobipaid")}
                className={`relative cursor-pointer rounded-2xl border-2 p-4 transition-all ${
                  paymentMode === "mobipaid"
                    ? "border-indigo-600 bg-indigo-50/50"
                    : "border-slate-100 bg-slate-50 hover:border-slate-300"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-slate-900">Pay via MobiPaid</p>
                    <p className="text-[10px] font-medium text-slate-500">
                      Secure Online Payment
                    </p>
                  </div>
                  <Lock
                    className={`w-4 h-4 ${paymentMode === "mobipaid" ? "text-indigo-600" : "text-slate-400"}`}
                  />
                </div>
              </div>

              <div
                onClick={() => setPaymentMode("cash")}
                className={`relative cursor-pointer rounded-2xl border-2 p-4 transition-all ${
                  paymentMode === "cash"
                    ? "border-indigo-600 bg-indigo-50/50"
                    : "border-slate-100 bg-slate-50 hover:border-slate-300"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-slate-900">Pay on Pickup</p>
                    <p className="text-[10px] font-medium text-slate-500">
                      Cash or Card at Delivery
                    </p>
                  </div>
                  <Wallet
                    className={`w-4 h-4 ${paymentMode === "cash" ? "text-indigo-600" : "text-slate-400"}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {bookingError && (
          <div className="rounded-xl bg-red-50 border border-red-100 p-4 text-xs font-bold text-red-600">
            {bookingError}
          </div>
        )}
      </div>

      {/* Sidebar Summary */}
      <aside className="space-y-6 lg:sticky lg:top-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-50 px-5 py-3 border-b border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" /> Trip Summary
            </h3>
          </div>
          <div className="p-5">
            {selectedCar ? (
              <>
                <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={selectedCar.featuredImage || selectedCar.images?.[0]}
                      alt={selectedCar.carModel}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 leading-tight">
                      {selectedCar.make} {selectedCar.carModel}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedCar.type} • {rentalDays}{" "}
                      {rentalDays === 1 ? "Day" : "Days"}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <div className="mt-1 flex flex-col items-center">
                      <MapPin className="h-4 w-4 text-indigo-500 shrink-0" />
                      <div className="w-px h-8 bg-indigo-100 my-1"></div>
                      <MapPin className="h-4 w-4 text-slate-300 shrink-0" />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                          Pick-up
                        </p>
                        <p className="text-xs font-semibold text-slate-800 leading-tight">
                          {pickupLocation}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                          Drop-off
                        </p>
                        <p className="text-xs font-semibold text-slate-800 leading-tight">
                          {dropoffLocation}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Calendar className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                    <div className="text-xs font-semibold text-slate-800">
                      {pickupDate} — {returnDate}
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-3 pt-6 border-t border-slate-100">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Base Rental</span>
                    <span className="font-bold text-slate-900">
                      Rs {baseRental.toFixed(2)}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Pick-up Fee</span>
                      <span className="font-bold text-slate-900">
                        Rs {deliveryFee.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {dropoffFee > 0 && (
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Drop-off Fee</span>
                      <span className="font-bold text-slate-900">
                        Rs {dropoffFee.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {extrasTotal > 0 && (
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Extras</span>
                      <span className="font-bold text-slate-900">
                        +Rs {extrasTotal.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {protectionTotal > 0 && (
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Insurance</span>
                      <span className="font-bold text-slate-900">
                        +Rs {protectionTotal.toFixed(2)}
                      </span>
                    </div>
                  )}

                  {appliedPromo && (
                    <div className="flex justify-between items-center rounded-lg bg-indigo-50 px-3 py-2 border border-indigo-100">
                      <div className="flex items-center gap-2">
                        <Tag className="h-3 w-3 text-indigo-600" />
                        <span className="text-[10px] font-black uppercase text-indigo-600">
                          {appliedPromo.code}
                        </span>
                      </div>
                      <span className="text-xs font-black text-indigo-600">
                        -Rs {discountAmount.toFixed(2)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-sm font-black text-slate-900 uppercase">
                      Total
                    </span>
                    <div className="text-right">
                      <span className="text-xl font-black text-slate-900">
                        Rs {totalAmount.toFixed(2)}
                      </span>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        incl. tax
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-400 text-center py-10 italic">
                Vehicle data unavailable
              </p>
            )}
          </div>
        </div>

        {/* Promo Code Section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Ticket className="w-4 h-4 text-indigo-600" /> Have a Promo Code?
          </h3>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Enter code"
                disabled={!!appliedPromo || isApplying}
                value={promoCodeInput}
                onChange={(e) =>
                  setPromoCodeInput(e.target.value.toUpperCase())
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold uppercase tracking-widest outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
              />
              <Tag className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300" />
            </div>
            {appliedPromo ? (
              <button
                onClick={onRemovePromo}
                className="rounded-xl border border-red-100 bg-red-50 px-6 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100"
              >
                Remove
              </button>
            ) : (
              <button
                onClick={handleApply}
                disabled={!promoCodeInput || isApplying}
                className="rounded-xl bg-slate-900 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-600 disabled:opacity-50 flex items-center gap-2"
              >
                {isApplying ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  "Apply"
                )}
              </button>
            )}
          </div>
          {promoMsg && (
            <p
              className={`mt-2 text-[10px] font-bold ${promoMsg.type === "success" ? "text-emerald-600" : "text-red-500"}`}
            >
              {promoMsg.text}
            </p>
          )}
        </div>

        {/* <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5" />
            <div>
              <p className="text-[11px] font-black uppercase text-emerald-800">
                No Hidden Costs
              </p>
              <p className="mt-1 text-[10px] text-emerald-700 leading-relaxed font-medium">
                Your price includes unlimited mileage and 24/7 roadside
                assistance. A refundable security deposit of €30.00 is due at
                pick-up.
              </p>
            </div>
          </div>
        </div> */}
        {/* Action Buttons */}
        <div className="flex items-center justify-end pt-4">
          <button
            onClick={handleFinalize}
            disabled={isSubmitting || !selectedCar}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
            {confirmLabel}
          </button>
        </div>
      </aside>
    </div>
  );
}
