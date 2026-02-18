"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProtectionPlan, fetchProtectionPlans, deleteProtectionPlan } from "@/lib/protectionPlanService";
import { Plus, Search, Trash2, Shield, Edit2, AlertTriangle, Layers } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Dialog, DialogContent, DialogOverlay } from "@/components/ui/dialog";

export default function ProtectionPlansManagementPage() {
  const [plans, setPlans] = useState<ProtectionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadPlans = async () => {
    setLoading(true);
    try {
      const data = await fetchProtectionPlans();
      setPlans(data);
    } catch (error) {
      console.error("Failed to fetch protection plans", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlans();
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteProtectionPlan(deleteId);
      loadPlans();
      setDeleteId(null);
    } catch (error) {
      console.error("Failed to delete plan", error);
    }
  };

  const filteredPlans = plans.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Protection Plans</h2>
            <p className="text-slate-500 font-medium">Configure insurance and safety packages for bookings.</p>
          </div>
          <Link href="/admin/protection-plans/add">
            <Button 
                className="rounded-2xl h-12 px-8 font-black tracking-widest flex gap-2 shadow-lg shadow-indigo-100"
            >
                <Plus className="w-5 h-5" /> NEW PROTECTION PLAN
            </Button>
          </Link>
        </div>

        <Card className="border-none shadow-sm">
           <CardHeader className="p-6 pb-0">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="relative w-full md:w-96">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                   <Input 
                     placeholder="Search by plan name..." 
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
                  <TableHead className="uppercase text-[10px] font-black pl-8">Name & Subtitle</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Price</TableHead>
                  <TableHead className="uppercase text-[10px] font-black text-right">Visible</TableHead>
                  <TableHead className="uppercase text-[10px] font-black text-right pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPlans.map((plan) => (
                  <TableRow key={plan._id} className="border-slate-50 transition-all hover:bg-slate-50/50">
                    <TableCell className="pl-8">
                       <div className="flex items-center gap-4 py-1">
                          <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
                             <Shield className="w-5 h-5" />
                          </div>
                          <div>
                             <p className="font-black text-slate-900 text-sm">{plan.name}</p>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{plan.subtitle}</p>
                          </div>
                       </div>
                    </TableCell>
                    <TableCell>
                       <div className="flex flex-col">
                          <span className="font-black text-slate-900">Rs {plan.price.toLocaleString()}</span>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{plan.type === "per_day" ? "/ Day" : "Flat Fee"}</span>
                       </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <Badge variant={plan.isActive ? "success" : "secondary"} className="uppercase text-[9px] font-black tracking-widest px-3">
                          {plan.isActive ? "Visible" : "Hidden"}
                       </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <div className="flex justify-end gap-2">
                        <Link href={`/admin/protection-plans/edit/${plan._id}`}>
                          <Button size="sm" variant="outline" className="rounded-xl border-slate-100 text-slate-600 h-9 w-9 p-0">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="rounded-xl border-red-50 text-red-400 hover:bg-red-50 hover:text-red-500 hover:border-red-100 h-9 w-9 p-0"
                          onClick={() => setDeleteId(plan._id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredPlans.length === 0 && !loading && (
                   <TableRow>
                     <TableCell colSpan={4} className="text-center py-20">
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                         <Layers className="w-10 h-10 opacity-20" />
                         <p className="font-bold">No protection plans found.</p>
                      </div>
                    </TableCell>
                   </TableRow>
                )}
                {loading && (
                   <TableRow>
                     <TableCell colSpan={4} className="text-center py-10 italic text-slate-400 font-bold">
                        Loading plans...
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
                 <h2 className="text-2xl font-black text-slate-900 leading-tight">Delete Plan?</h2>
                 <p className="text-slate-500 font-medium text-sm">
                    This will permanently remove this protection package from the booking flow.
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
                    KEEP PLAN
                 </Button>
              </div>
           </DialogContent>
        </Dialog>
      )}
    </AdminLayout>
  );
}
