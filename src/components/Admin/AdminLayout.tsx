"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Car,
  ShieldCheck,
  Tag,
  Users,
  LogOut,
  ChevronRight,
} from "lucide-react";

const sidebarItems = [
  { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Bookings", href: "/admin/bookings", icon: Calendar },
  { name: "Cars", href: "/admin/cars", icon: Car },
  {
    name: "Protection Plans",
    href: "/admin/protection-plans",
    icon: ShieldCheck,
  },
  { name: "Promo Codes", href: "/admin/promos", icon: Tag },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-200">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <img
              src="https://vistaracarrentalmauritius.com/wp-content/uploads/2026/01/hifive-logo-1.svg"
              alt=""
            />
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </div>
                {isActive && <ChevronRight className="w-4 h-4" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl text-sm font-bold transition-all">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-end px-8 sticky top-0 z-40">
          {/* <h1 className="text-lg font-black text-slate-900 uppercase tracking-wider">
            {sidebarItems.find((item) => item.href === pathname)?.name ||
              "Admin"}
          </h1> */}

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-lg font-black text-slate-900">Admin User</p>
              {/* <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Administrator
              </p> */}
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
                alt="Avatar"
              />
            </div>
          </div>
        </header>

        <main className="p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
