"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import {
  KeyRound,
  Mail,
  Loader2,
  ChevronRight,
  ShieldAlert,
  Lock,
  ArrowLeft,
} from "lucide-react";

import Link from "next/link";
import { AuthResponse, loginUser } from "@/lib/authService";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const mutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      loginUser({ email, password }),
    onSuccess: (data: AuthResponse) => {
      if (data.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    },
  });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    mutation.mutate({ email, password });
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#F8FAFC] px-4 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          BACK TO HOME
        </Link>

        {/* Brand/Header */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500">
            Enter your credentials to access your dashboard.
          </p>
        </div>

        {/* Login Form Card */}
        <div className="rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-200/50 border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1"
              >
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-11 py-4 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all placeholder:font-normal placeholder:text-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/10"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label
                  htmlFor="password"
                  className="text-[10px] font-black uppercase tracking-widest text-slate-400"
                >
                  Password
                </label>
                {/* <button
                  type="button"
                  className="text-[10px] font-black text-indigo-600 hover:underline"
                >
                  FORGOT?
                </button> */}
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-11 py-4 text-sm font-bold text-slate-900 outline-none ring-2 ring-transparent transition-all placeholder:font-normal placeholder:text-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/10"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {mutation.isError && (
              <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-600 border border-red-100 animate-in fade-in slide-in-from-top-2">
                <ShieldAlert className="h-5 w-5 shrink-0" />
                <p className="text-xs font-bold leading-tight">
                  Invalid credentials. Please verify your email and password.
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="relative flex w-full items-center justify-center rounded-2xl bg-slate-900 px-6 py-4 text-xs font-black uppercase tracking-[0.15em] text-white shadow-xl transition-all hover:bg-indigo-600 hover:shadow-indigo-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 overflow-hidden group"
            >
              {mutation.isPending ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Sign In</span>
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-xs font-bold text-slate-400 uppercase tracking-tighter">
          Secure Portal · Powered by Car Rental Mauritius
        </p>
      </div>
    </div>
  );
}
