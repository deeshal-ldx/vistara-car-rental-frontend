"use client"

import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Centered Logo Header */}
      <div className="pt-12 pb-4 flex justify-center">
        <Link href="/" className="group transition-transform duration-300 hover:scale-105">
          <img
            src="https://vistaracarrentalmauritius.com/wp-content/uploads/2026/01/hifive-logo-1.svg"
            alt="Vistara Logo"
            className="h-12 w-auto"
          />
        </Link>
      </div>
      
      <main className="flex-grow flex items-center justify-center p-4">
        {children}
      </main>
    </div>
  );
}
