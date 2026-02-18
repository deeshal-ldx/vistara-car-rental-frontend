import Navbar from "@/components/Navbar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <footer className="border-t border-slate-100 bg-white py-8">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            © 2026 Car Rental Mauritius. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 cursor-pointer transition-colors">
              Privacy
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 cursor-pointer transition-colors">
              Terms
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
