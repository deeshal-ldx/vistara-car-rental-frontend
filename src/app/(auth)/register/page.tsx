"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import {
  User,
  Mail,
  KeyRound,
  Loader2,
  ChevronRight,
  ShieldAlert,
  Eye,
  EyeOff,
} from "lucide-react";
import Link from "next/link";
import { AuthResponse, registerUser } from "@/lib/authService";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const mutation = useMutation({
    mutationFn: ({ name, email, password }: any) =>
      registerUser({ name, email, password, role: "customer" }),
    onSuccess: () => {
      router.push("/dashboard");
    },
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    mutation.mutate({ name, email, password });
  };

  return (
    <div className="relative w-full max-w-md animate-in fade-in zoom-in duration-500">
      {/* Brand/Header */}
      <div className="mb-8 text-center md:text-left">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight text-center md:text-left text-[#1a3626] uppercase">
          Create Account
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-500 text-center md:text-left">
          Join Vistara and start your island journey today.
        </p>
      </div>

      {/* Register Form Card */}
      <div className="rounded-[2.5rem] bg-white p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name Field */}
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1"
            >
              Full Name
            </label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#1a3626] transition-colors">
                <User className="w-4 h-4" />
              </div>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-11 py-4 text-sm font-bold text-slate-900 outline-none ring-4 ring-transparent transition-all placeholder:font-normal placeholder:text-slate-300 focus:border-[#1a3626] focus:bg-white focus:ring-[#1a3626]/5"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1"
            >
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#1a3626] transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-11 py-4 text-sm font-bold text-slate-900 outline-none ring-4 ring-transparent transition-all placeholder:font-normal placeholder:text-slate-300 focus:border-[#1a3626] focus:bg-white focus:ring-[#1a3626]/5"
                placeholder="name@example.com"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1"
            >
              Password
            </label>
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#1a3626] transition-colors">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-2xl border border-slate-100 bg-slate-50 pl-11 pr-12 py-4 text-sm font-bold text-slate-900 outline-none ring-4 ring-transparent transition-all placeholder:font-normal placeholder:text-slate-300 focus:border-[#1a3626] focus:bg-white focus:ring-[#1a3626]/5"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {mutation.isError && (
            <div className="flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-red-600 border border-red-100 animate-in fade-in slide-in-from-top-2">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <p className="text-xs font-bold leading-tight">
                Failed to create account. Email may already be in use.
              </p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="group relative flex w-full items-center justify-center rounded-2xl bg-[#1a3626] px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-white shadow-xl shadow-green-900/10 transition-all hover:bg-[#1a3626]/90 hover:shadow-green-900/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 overflow-hidden"
          >
            {mutation.isPending ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Processing...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span>Create Account</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-50 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Already have an account?{" "}
              <Link href="/login" className="text-[#1a3626] font-black hover:underline">
                Sign In
              </Link>
            </p>
        </div>
      </div>
    </div>
  );
}
