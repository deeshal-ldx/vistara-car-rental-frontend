"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PromoCode, fetchPromoCodes, deletePromoCode } from "@/lib/promoService";
import { Plus, Search, Trash2, Tag, Calendar, Copy, Check, Edit2, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";
import Link from "next/link";
import { Dialog, DialogContent, DialogOverlay } from "@/components/ui/dialog";

export default function PromosManagementPage() {
  const [promos, setPromos] = useState<PromoCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadPromos = async () => {
    setLoading(true);
    try {
      const data = await fetchPromoCodes();
      setPromos(data);
    } catch (error) {
      console.error("Failed to fetch promos", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPromos();
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deletePromoCode(deleteId);
      loadPromos();
      setDeleteId(null);
    } catch (error) {
      console.error("Failed to delete promo", error);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPromos = promos.filter(p => 
    p.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Promo Codes</h2>
            <p className="text-slate-500 font-medium">Create and manage discounts for your customers.</p>
          </div>
          <Link href="/admin/promos/add">
            <Button 
                className="rounded-2xl h-12 px-8 font-black tracking-widest flex gap-2 shadow-lg shadow-indigo-100"
            >
                <Plus className="w-5 h-5" /> NEW PROMO CODE
            </Button>
          </Link>
        </div>

        <Card className="border-none shadow-sm">
           <CardHeader className="p-6 pb-0">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input 
                    placeholder="Search by promo code..." 
                    className="pl-11 h-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
             </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 hover:bg-transparent">
                  <TableHead className="uppercase text-[10px] font-black pl-8">Code</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Discount</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Min. Order</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Expiry</TableHead>
                  <TableHead className="uppercase text-[10px] font-black text-right">Status</TableHead>
                  <TableHead className="uppercase text-[10px] font-black text-right pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPromos.map((promo) => (
                  <TableRow key={promo._id} className="border-slate-50 transition-all hover:bg-slate-50/50">
                    <TableCell className="pl-8">
                       <div className="flex items-center gap-3">
                          <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                             <Tag className="w-4 h-4" />
                          </div>
                          <div className="flex items-center gap-2 group">
                             <span className="font-black text-slate-900 tracking-wider uppercase text-sm">{promo.code}</span>
                             <button 
                                onClick={() => copyToClipboard(promo.code, promo._id)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-100 rounded"
                             >
                                {copiedId === promo._id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3 text-slate-400" />}
                             </button>
                          </div>
                       </div>
                    </TableCell>
                    <TableCell>
                       <div className="font-bold text-slate-700">
                          {promo.discountType === "percentage" ? `${promo.value}% OFF` : `Rs ${promo.value.toLocaleString()} OFF`}
                       </div>
                    </TableCell>
                    <TableCell>
                       <span className="text-xs font-bold text-slate-500">
                          {promo.minOrderValue ? `Rs ${promo.minOrderValue.toLocaleString()}` : "No minimum"}
                       </span>
                    </TableCell>
                    <TableCell>
                       <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {format(new Date(promo.expiryDate), "MMM dd, yyyy")}
                       </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <Badge variant={promo.isActive ? "success" : "secondary"} className="uppercase text-[9px] font-black tracking-widest px-3">
                          {promo.isActive ? "Active" : "Disabled"}
                       </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <div className="flex justify-end gap-2">
                        <Link href={`/admin/promos/edit/${promo._id}`}>
                          <Button size="sm" variant="outline" className="rounded-xl border-slate-100 text-slate-600 h-9 w-9 p-0">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="rounded-xl border-red-50 text-red-400 hover:bg-red-50 hover:text-red-500 hover:border-red-100 h-9 w-9 p-0"
                          onClick={() => setDeleteId(promo._id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredPromos.length === 0 && !loading && (
                   <TableRow>
                     <TableCell colSpan={6} className="text-center py-20">
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                         <Tag className="w-10 h-10 opacity-20" />
                         <p className="font-bold">No promo codes found.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Delete Confirmation Dialog */}
      {deleteId && (
        <Dialog>
           <DialogOverlay onClick={() => setDeleteId(null)} />
           <DialogContent className="max-w-sm rounded-[2rem] p-8 border-none overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500" />
              <div className="flex flex-col items-center text-center space-y-4">
                 <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-500">
                    <AlertTriangle className="w-8 h-8" />
                 </div>
                 <h2 className="text-2xl font-black text-slate-900 leading-tight">Delete Promo?</h2>
                 <p className="text-slate-500 font-medium text-sm">
                    This action is permanent and will remove the discount code.
                 </p>
              </div>
              <div className="mt-8 flex flex-col gap-2">
                 <Button 
                    onClick={handleDelete}
                    className="w-full h-12 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-black tracking-widest text-xs uppercase"
                 >
                    CONFIRM DELETE
                 </Button>
                 <Button 
                    variant="ghost" 
                    onClick={() => setDeleteId(null)}
                    className="w-full h-12 rounded-2xl text-slate-400 font-bold text-xs uppercase"
                 >
                    KEEP PROMO
                 </Button>
              </div>
           </DialogContent>
        </Dialog>
      )}
    </AdminLayout>
  );
}
