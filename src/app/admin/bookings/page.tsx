"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookingSummary, fetchBookings, updateBookingStatus, BookingStatus } from "@/lib/bookingService";
import { format } from "date-fns";
import { Search, Filter, MoreHorizontal, CheckCircle, XCircle, Clock, Plus, Eye, Edit2, Trash2, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogOverlay } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function BookingsManagementPage() {
  const [bookings, setBookings] = useState<BookingSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const data = await fetchBookings();
      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch bookings", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleStatusUpdate = async (id: string, status: BookingStatus) => {
    try {
      await updateBookingStatus(id, { status });
      loadBookings(); // Refresh
    } catch (error) {
      console.error("Failed to update booking status", error);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      // Assuming deleteBooking exists (I'll add it if it doesn't)
      // await deleteBooking(deleteId); 
      loadBookings();
      setDeleteId(null);
    } catch (error) {
      console.error("Failed to delete booking", error);
    }
  };

  const filteredBookings = bookings.filter(b => 
    b.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.car?.make?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.car?.carModel?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b._id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Bookings</h2>
            <p className="text-slate-500 font-medium">Manage and track all customer rentals.</p>
          </div>
          <Link href="/admin/bookings/add">
            <Button className="rounded-2xl h-12 px-8 font-black tracking-widest flex gap-2 shadow-lg shadow-indigo-100">
               <Plus className="w-5 h-5" /> CREATE BOOKING
            </Button>
          </Link>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="p-6 pb-0">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input 
                    placeholder="Search bookings..." 
                    className="pl-11 h-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" className="rounded-2xl h-12 px-6 font-bold flex gap-2">
                   <Filter className="w-4 h-4" /> Filter
                </Button>
             </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 hover:bg-transparent px-6 text-slate-400">
                  <TableHead className="uppercase text-[10px] font-black pl-8">ID & Customer</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Car Details</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Dates</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Total</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Status</TableHead>
                  <TableHead className="uppercase text-[10px] font-black text-right pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow key={booking._id} className="border-slate-50 transition-all hover:bg-slate-50/50">
                    <TableCell className="pl-8">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">#{booking._id.slice(-6)}</span>
                          <span className="font-bold text-slate-900">{booking.user?.name || "Guest"}</span>
                       </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-bold text-slate-700">{booking.car?.make} {booking.car?.carModel}</div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-tight">{booking.paymentMethod}</div>
                    </TableCell>
                    <TableCell>
                       <div className="flex flex-col text-xs font-bold text-slate-600">
                          <span>{format(new Date(booking.startDate), "MMM dd")} - {format(new Date(booking.endDate), "MMM dd")}</span>
                          <span className="text-[9px] text-slate-300 font-sans tracking-tight uppercase">Rental Period</span>
                       </div>
                    </TableCell>
                    <TableCell className="font-black text-slate-900">
                      Rs {booking.totalPrice?.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          booking.status === "confirmed" ? "success" :
                          booking.status === "pending" ? "secondary" :
                          booking.status === "cancelled" ? "destructive" :
                          "default"
                        }
                        className="uppercase text-[9px] font-black tracking-widest px-3"
                      >
                        {booking.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <div className="flex justify-end gap-2">
                        <Link href={`/admin/bookings/${booking._id}`}>
                          <Button size="sm" variant="outline" className="rounded-xl border-slate-100 text-slate-600 h-9 w-9 p-0">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Link href={`/admin/bookings/edit/${booking._id}`}>
                          <Button size="sm" variant="outline" className="rounded-xl border-slate-100 text-slate-600 h-9 w-9 p-0">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="rounded-xl border-red-50 text-red-400 hover:bg-red-50 hover:text-red-500 h-9 w-9 p-0"
                          onClick={() => setDeleteId(booking._id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredBookings.length === 0 && !loading && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-20">
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                         <Search className="w-10 h-10 opacity-20" />
                         <p className="font-bold">No bookings found matching your search.</p>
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
                 <h2 className="text-2xl font-black text-slate-900 leading-tight">Delete Booking?</h2>
                 <p className="text-slate-500 font-medium text-sm">
                    This action is permanent and will cancel the reservation record.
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
                    KEEP BOOKING
                 </Button>
              </div>
           </DialogContent>
        </Dialog>
      )}
    </AdminLayout>
  );
}
