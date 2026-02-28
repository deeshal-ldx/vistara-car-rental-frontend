"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, LayoutDashboard, UserCircle, Menu, Plane, Settings, LogOut, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<{ role: string; name: string; username?: string } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);

    const userData = localStorage.getItem("car_rental_user");
    if (userData) {
      setUser(JSON.parse(userData));
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 z-[100] w-full transition-all duration-500 ${
        isScrolled
          ? "py-3"
          : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div 
          className={`flex h-16 items-center justify-between px-6 rounded-[2rem] transition-all duration-500 ${
            isScrolled
              ? "bg-white/70 backdrop-blur-2xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
              : "bg-white/70 backdrop-blur-md border border-white/20 shadow-sm"
          }`}
        >
          {/* Logo Section */}
          <Link href="/" className="group flex items-center gap-2 outline-none">
            <div className="relative overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-110">
              <img
                src="https://vistaracarrentalmauritius.com/wp-content/uploads/2026/01/hifive-logo-1.svg"
                alt="Vistara Logo"
                className="h-9 w-auto"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            <Link 
              href="/cars" 
              className={`px-4 py-2 rounded-xl text-[11px] font-black tracking-[0.1em] transition-all duration-300 ${
                isActive('/cars') 
                  ? 'text-[#1a3626] bg-green-50' 
                  : 'text-slate-600 hover:text-green-600 hover:bg-green-50/50'
              }`}
            >
              CARS
            </Link>   
            <Link 
              href="/airport-transfer" 
              className={`px-4 py-2 rounded-xl text-[11px] font-black tracking-[0.1em] transition-all duration-300 flex items-center gap-2 ${
                isActive('/airport-transfer') 
                  ? 'text-[#1a3626] bg-green-50' 
                  : 'text-slate-600 hover:text-green-600 hover:bg-green-50/50'
              }`}
            >
              <Plane className="w-3.5 h-3.5" />
              AIRPORT TRANSFER
            </Link>
            <Link 
              href="/about-us" 
              className={`px-4 py-2 rounded-xl text-[11px] font-black tracking-[0.1em] transition-all duration-300 ${
                isActive('/about-us') 
                  ? 'text-[#1a3626] bg-green-50' 
                  : 'text-slate-600 hover:text-green-600 hover:bg-green-50/50'
              }`}
            >
              ABOUT US
            </Link>
            <Link 
              href="/contact" 
              className={`px-4 py-2 rounded-xl text-[11px] font-black tracking-[0.1em] transition-all duration-300 ${
                isActive('/contact') 
                  ? 'text-[#1a3626] bg-green-50' 
                  : 'text-slate-600 hover:text-green-600 hover:bg-green-50/50'
              }`}
            >
              CONTACT
            </Link>
          </nav>

          {/* User Section */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <Link
                href={user.role === "admin" ? "/admin" : "/dashboard"}
                className={`flex items-center gap-3 p-2 px-3 rounded-[1.25rem] border border-slate-100 transition-all duration-300 hover:shadow-lg hover:shadow-green-50 hover:bg-white group ${
                  isScrolled ? "bg-white/50" : "bg-white"
                }`}
              >
                
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">
                    {user.role === "admin" ? "Management" : "Account"}
                  </span>
                  <span className="text-xs font-black text-slate-900 leading-tight">
                    {user.name.split(' ')[0]}
                  </span>
                </div>
                <UserCircle className="w-6 h-6" />
              </Link>
            ) : (
              <Link href="/login">
                <Button 
                  className="rounded-2xl h-11 px-6 font-black text-[10px] tracking-[0.15em] bg-slate-900 hover:bg-indigo-600 text-white shadow-lg shadow-slate-200 hover:shadow-indigo-100 transition-all duration-500"
                >
                  GET STARTED
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-slate-100 text-slate-600 md:hidden shadow-sm active:scale-95 transition-all"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Basic backdrop and menu) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[110] md:hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[280px] bg-white p-8 shadow-2xl animate-in slide-in-from-right duration-300">
             <div className="flex items-center justify-between mb-10">
               <img
                  src="https://vistaracarrentalmauritius.com/wp-content/uploads/2026/01/hifive-logo-1.svg"
                  alt="Vistara"
                  className="h-8 w-auto"
                />
                <button onClick={() => setIsMobileMenuOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 font-bold">✕</button>
             </div>

             <nav className="space-y-4">
                <Link 
                  href="/cars" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-2xl text-[11px] font-black tracking-[0.1em] ${isActive('/cars') ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600'}`}
                >
                  CARS
                </Link>
                <Link 
                  href="/airport-transfer" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-2xl text-[11px] font-black tracking-[0.1em] flex items-center gap-3 ${isActive('/airport-transfer') ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600'}`}
                >
                  <Plane className="w-4 h-4" />
                  AIRPORT TRANSFER
                </Link>
                <Link 
                  href="/about-us" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-2xl text-[11px] font-black tracking-[0.1em] ${isActive('/about-us') ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600'}`}
                >
                  ABOUT US
                </Link>
                <Link 
                  href="/contact" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-2xl text-[11px] font-black tracking-[0.1em] ${isActive('/contact') ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600'}`}
                >
                  CONTACT
                </Link>
             </nav>

             <div className="mt-10 pt-10 border-t border-slate-50">
               {user ? (
                  <Link 
                    href={user.role === "admin" ? "/admin" : "/dashboard"}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center text-white">
                      <UserCircle className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">My Account</p>
                      <p className="text-sm font-black text-slate-900">{user.name}</p>
                    </div>
                  </Link>
               ) : (
                  <Link 
                    href="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button className="w-full h-12 rounded-2xl font-black text-xs tracking-widest bg-slate-900">SIGN IN</Button>
                  </Link>
               )}
             </div>
          </div>
        </div>
      )}
    </header>
  );
}
