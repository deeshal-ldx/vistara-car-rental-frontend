"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Lead,
  fetchLeads,
  updateLeadStatus,
  deleteLead,
} from "@/lib/leadService";
import { format } from "date-fns";
import {
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Trash2,
  AlertTriangle,
  Mail,
  User,
  Filter,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function LeadsManagementPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [limit] = useState(10);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    contactedLeads: 0,
    resolvedLeads: 0,
  });

  const loadLeads = async () => {
    setLoading(true);
    try {
      const res = await fetchLeads({
        status: statusFilter || undefined,
        search: searchTerm || undefined,
        page,
        limit,
      });
      setLeads(res.data);
      setTotalPages(res.pages);
      setTotalCount(res.total);
      setStats(res.stats);
    } catch (error) {
      console.error("Failed to fetch leads", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, [page, statusFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    loadLeads();
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await updateLeadStatus(id, status);
      loadLeads();
    } catch (error) {
      console.error("Failed to update lead status", error);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteLead(deleteId);
      loadLeads();
      setDeleteId(null);
    } catch (error) {
      console.error("Failed to delete lead", error);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Customer Leads
            </h2>
            <p className="text-slate-500 font-medium">
              Manage inquiries and contact requests from the website.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-none shadow-sm bg-indigo-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-indigo-500 rounded-2xl text-white shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest truncate">
                  Total Enquiries
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  {stats.totalLeads}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-amber-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-amber-500 rounded-2xl text-white shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest truncate">
                  New / Pending
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  {stats.newLeads}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-blue-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-blue-500 rounded-2xl text-white shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest truncate">
                  Contacted
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  {stats.contactedLeads}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-emerald-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-emerald-500 rounded-2xl text-white shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest truncate">
                  Resolved
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  {stats.resolvedLeads}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <form onSubmit={handleSearch} className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search by name, email, or message..."
                  className="pl-11 h-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </form>
              <div className="flex items-center gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                    Status Filter
                  </span>
                  <select
                    value={statusFilter}
                    onChange={(e) => {
                      setPage(1);
                      setStatusFilter(e.target.value);
                    }}
                    className="h-10 rounded-2xl border border-slate-100 bg-slate-50 px-3 text-xs font-bold uppercase tracking-tight text-slate-600 w-full sm:w-40 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  >
                    <option value="">All Statuses</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="resolved">Resolved</option>
                    <option value="ignored">Ignored</option>
                  </select>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-100 hover:bg-transparent px-6">
                    <TableHead className="uppercase text-[10px] font-black pl-8 w-40">
                      Customer
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-24">
                      Status
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-64">
                      Message Snippet
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-32">
                      Date
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black text-right pr-8 w-32">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead._id} className="border-slate-50 transition-all hover:bg-slate-50/50">
                      <TableCell className="pl-8">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm truncate max-w-[150px]">
                            {lead.fullName}
                          </span>
                          <span className="text-[10px] font-medium text-slate-400 lowercase truncate max-w-[150px]">
                            {lead.email}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            lead.status === "resolved"
                              ? "success"
                              : lead.status === "new"
                                ? "secondary"
                                : lead.status === "contacted"
                                  ? "default"
                                  : "destructive"
                          }
                          className="uppercase text-[9px] font-black tracking-widest px-3 border-none"
                        >
                          {lead.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <p className="text-xs font-medium text-slate-600 truncate max-w-[300px]">
                          {lead.message}
                        </p>
                      </TableCell>
                      <TableCell className="text-xs font-bold text-slate-700">
                        {format(new Date(lead.createdAt), "MMM dd, yyyy")}
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="rounded-xl border-slate-100 text-slate-400 hover:text-indigo-600 h-10 w-10 p-0 shadow-sm"
                            onClick={() => setSelectedLead(lead)}
                          >
                            <Eye className="w-5 h-5" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="rounded-xl border-red-50 text-red-300 hover:bg-red-50 hover:text-red-500 h-10 w-10 p-0 shadow-sm"
                            onClick={() => setDeleteId(lead._id)}
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {leads.length === 0 && !loading && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-20">
                        <div className="flex flex-col items-center gap-2 text-slate-400">
                          <Search className="w-10 h-10 opacity-20" />
                          <p className="font-bold uppercase text-[10px] tracking-widest">
                            No leads found
                          </p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-2 px-2">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Showing {leads.length} of {totalCount} leads
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="h-10 px-4 rounded-xl text-xs font-bold border-slate-100"
            >
              Previous
            </Button>
            <span className="text-xs font-black text-slate-500 px-2">
              {page} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="h-10 px-4 rounded-xl text-xs font-bold border-slate-100"
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation */}
      {deleteId && (
        <Dialog>
          <DialogOverlay onClick={() => setDeleteId(null)} className="z-[100] bg-slate-900/40 backdrop-blur-sm" />
          <DialogContent className="max-w-sm rounded-[2.5rem] p-10 border-none overflow-hidden z-[101]">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500" />
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 bg-red-50 rounded-[2rem] flex items-center justify-center text-red-500 shadow-inner">
                <AlertTriangle className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-black text-slate-900 leading-tight">
                  Delete Lead?
                </h2>
                <p className="text-slate-500 font-medium text-sm">
                  This action cannot be undone. The enquiry record will be permanently removed.
                </p>
              </div>
            </div>
            <div className="mt-10 flex flex-col gap-3">
              <Button
                onClick={handleDelete}
                className="w-full h-14 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-black tracking-widest text-xs uppercase shadow-xl shadow-red-100"
              >
                CONFIRM DELETE
              </Button>
              <Button
                variant="ghost"
                onClick={() => setDeleteId(null)}
                className="w-full h-14 rounded-2xl text-slate-400 font-black text-xs uppercase tracking-widest"
              >
                CANCEL
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* View/Update Lead Details */}
      {selectedLead && (
        <Dialog>
          <DialogOverlay onClick={() => setSelectedLead(null)} className="z-[100] bg-slate-900/40 backdrop-blur-sm" />
          <DialogContent className="max-w-2xl rounded-[2.5rem] p-10 border-none overflow-hidden z-[101]">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-indigo-600" />
            <div className="space-y-8">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900">Enquiry Details</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Source: {selectedLead.source?.replace('_', ' ') || 'Website'}
                  </p>
                </div>
                <Badge className="uppercase text-[10px] font-black tracking-widest px-4 py-1.5 rounded-full">
                  {selectedLead.status}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</p>
                  <p className="font-bold text-slate-900">{selectedLead.fullName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</p>
                  <p className="font-bold text-slate-900">{selectedLead.email}</p>
                </div>
              </div>

              <div className="space-y-2 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Message</p>
                <p className="text-slate-700 font-medium leading-relaxed whitespace-pre-wrap">
                  {selectedLead.message}
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Update Status</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['new', 'contacted', 'resolved', 'ignored'].map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        handleStatusUpdate(selectedLead._id, status);
                        setSelectedLead(prev => prev ? { ...prev, status: status as any } : null);
                      }}
                      className={cn(
                        "px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                        selectedLead.status === status
                          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-105"
                          : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                      )}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Button
                  variant="ghost"
                  onClick={() => setSelectedLead(null)}
                  className="w-full h-14 rounded-2xl text-slate-900 font-black text-xs uppercase tracking-widest border border-slate-100 hover:bg-slate-50"
                >
                  CLOSE DETAILS
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </AdminLayout>
  );
}
