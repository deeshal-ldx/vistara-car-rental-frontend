"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { logout } from "@/lib/authService";
import {
  Calendar,
  User,
  LogOut,
  LayoutDashboard,
  Settings,
  Bell,
  Search,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

const sidebarNavItems = [
  {
    title: "My Bookings",
    href: "/dashboard",
    icon: Calendar,
  },
  {
    title: "Profile Settings",
    href: "/dashboard/profile",
    icon: Settings,
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("car_rental_user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);


  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white">
      <div className="h-20 flex items-center justify-between px-8 border-b border-slate-50">
        <Link href="/" className="flex items-center gap-2 group">
          <img src="https://vistaracarrentalmauritius.com/wp-content/uploads/2026/01/hifive-logo-1.svg" alt="logo" className="h-16 w-100 object-contain "/>
        </Link>
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-xl"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 px-4 py-8 space-y-8 overflow-y-auto">
        <div className="space-y-1">
          {sidebarNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all no-underline",
                  isActive
                    ? "bg-indigo-600 text-white "
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900")} />
                {item.title}
                {isActive && <ChevronRight className="ml-auto w-4 h-4 opacity-70" />}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="p-4 border-t border-slate-100">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl text-sm font-bold transition-all"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-outfit">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col fixed inset-y-0 z-50 bg-white border-r border-slate-200">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-[60] w-72 transform transition-transform duration-300 ease-in-out lg:hidden",
        isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
      )}>
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-72 flex flex-col min-h-screen w-full overflow-x-hidden">
        {/* Top Dashboard Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex flex-col">
              <h1 className="text-sm md:text-base font-black text-slate-900 uppercase tracking-tight truncate max-w-[150px] md:max-w-none">
                {pathname === "/dashboard" ? "Booking Overview" : pathname === "/dashboard/profile" ? "Profile Control" : "User Portal"}
              </h1>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl py-2 px-3 md:px-4 flex items-center gap-2 md:gap-3 border border-slate-100 max-w-[200px] md:max-w-none">
            <div className="h-8 w-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold shrink-0">
              {user?.name?.charAt(0) || "U"}
            </div>
            <div className="flex-1 truncate hidden sm:block">
              <p className="text-xs font-black text-slate-900 truncate uppercase mt-0.5">{user?.name || "User"}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{user?.role || "Customer"}</p>
            </div>
          </div>
        </header>

        {/* Dynamic Content Wrapper */}
        <div className="p-4 md:p-8 flex-1 w-full max-w-full overflow-x-hidden">
          <div className="max-w-5xl mx-auto space-y-8 w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
