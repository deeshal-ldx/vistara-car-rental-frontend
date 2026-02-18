"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, LayoutDashboard, UserCircle, Menu, Search } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 z-[100] w-full border-b transition-colors duration-300 ${
        isScrolled
          ? "border-slate-200/60 bg-white/80 backdrop-blur-xl shadow-sm"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo Section */}
        <Link href="/" className="group flex items-center gap-3">
          <img
            src="https://vistaracarrentalmauritius.com/wp-content/uploads/2026/01/hifive-logo-1.svg"
            alt=""
            className="h-12 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {/* <Link
            href="/"
            className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-colors ${
              isActive("/")
                ? "text-indigo-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            Browse Fleet
          </Link>
          <Link
            href="/admin"
            className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-colors ${
              isActive("/admin")
                ? "text-indigo-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Admin Panel
          </Link> */}
          {/* <div className="h-6 w-[1px] bg-slate-200" />  */}
          <Link
            href="/login"
            className="group flex items-center gap-3 rounded-2xl bg-slate-900 px-5 py-2.5 transition-all hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-200"
          >
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-white leading-tight">
                Sign In
              </span>
            </div>
            <UserCircle className="h-6 w-6 text-white" />
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-600 md:hidden">
          <Menu className="h-6 w-6" />
        </button>
      </div>
    </header>
  );
}
