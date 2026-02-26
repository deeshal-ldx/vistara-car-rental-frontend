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
  BookingSummary,
  fetchBookings,
  updateBookingStatus,
  BookingStatus,
  BookingStats,
} from "@/lib/bookingService";
import { format } from "date-fns";
import {
  Search,
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock,
  Plus,
  Eye,
  Edit2,
  Trash2,
  AlertTriangle,
  DollarSign,
  CreditCard,
} from "lucide-react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function BookingsManagementPage() {
  const [bookings, setBookings] = useState<BookingSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>("");
  const [pickupFilter, setPickupFilter] = useState("");
  const [dropoffFilter, setDropoffFilter] = useState("");
  const [startDateFrom, setStartDateFrom] = useState("");
  const [startDateTo, setStartDateTo] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [limit] = useState(10);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [bookingType, setBookingType] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [stats, setStats] = useState<BookingStats>({
    totalRevenue: 0,
    pendingCount: 0,
    confirmedCount: 0,
    completedCount: 0,
    cancelledCount: 0,
    paidRevenue: 0,
  });

  const loadBookings = async () => {
    setLoading(true);
    try {
      const res = await fetchBookings({
        status: statusFilter || undefined,
        paymentStatus: paymentStatusFilter || undefined,
        pickupLocation: pickupFilter || undefined,
        dropoffLocation: dropoffFilter || undefined,
        startDateFrom: startDateFrom || undefined,
        startDateTo: startDateTo || undefined,
        bookingDate: bookingDate || undefined,
        bookingType: bookingType || undefined,
        search: searchTerm || undefined,
        page,
        limit,
        sortBy: "createdAt",
        sortOrder: "desc",
      });
      setBookings(res.data);
      setTotalPages(res.pages);
      setTotalCount(res.total);
      setStats(res.stats);
    } catch (error) {
      console.error("Failed to fetch bookings", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [page]);

  const handleApplyFilters = () => {
    setPage(1);
    loadBookings();
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("");
    setPaymentStatusFilter("");
    setPickupFilter("");
    setDropoffFilter("");
    setStartDateFrom("");
    setStartDateTo("");
    setBookingType("");
    setBookingDate("");
    setPage(1);

    setTimeout(loadBookings, 0);
  };

  const handleStatusUpdate = async (id: string, status: BookingStatus) => {
    try {
      await updateBookingStatus(id, { status });
      loadBookings();
    } catch (error) {
      console.error("Failed to update booking status", error);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      loadBookings();
      setDeleteId(null);
    } catch (error) {
      console.error("Failed to delete booking", error);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Bookings
            </h2>
            <p className="text-slate-500 font-medium">
              Manage and track all customer rentals.
            </p>
          </div>
          <Link href="/admin/bookings/add">
            <Button className="rounded-2xl h-12 px-8 font-black tracking-widest flex gap-2 shadow-lg shadow-indigo-100">
              <Plus className="w-5 h-5" /> CREATE BOOKING
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-6 gap-4">
          <Card className="border-none shadow-sm bg-indigo-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-indigo-500 rounded-2xl text-white shrink-0">
                <DollarSign className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest truncate">
                  Total Revenue
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  Rs {stats.totalRevenue.toLocaleString()}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-emerald-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-emerald-500 rounded-2xl text-white shrink-0">
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest truncate">
                  Paid Revenue
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  Rs {stats.paidRevenue.toLocaleString()}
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
                  Pending
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  {stats.pendingCount}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-blue-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-blue-500 rounded-2xl text-white shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest truncate">
                  Confirmed
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  {stats.confirmedCount}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-purple-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-purple-500 rounded-2xl text-white shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest truncate">
                  Completed
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  {stats.completedCount}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-rose-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-rose-500 rounded-2xl text-white shrink-0">
                <XCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest truncate">
                  Cancelled
                </p>
                <p className="text-xl font-black text-slate-900 truncate">
                  {stats.cancelledCount}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="p-6 pb-0">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    placeholder="Search by customer, car or ID..."
                    className="pl-11 h-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all"
                    value={searchTerm}
                    onChange={(e) => {
                      setPage(1);
                      setSearchTerm(e.target.value);
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3 flex-1 justify-end">
                  <div className="flex flex-col gap-1 w-full sm:w-auto">
                    <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                      Status
                    </span>
                    <select
                      value={statusFilter}
                      onChange={(e) => {
                        setPage(1);
                        setStatusFilter(e.target.value);
                      }}
                      className="h-10 rounded-2xl border border-slate-100 bg-slate-50 px-3 text-xs font-bold uppercase tracking-tight text-slate-600 w-full sm:w-32"
                    >
                      <option value="">All Statuses</option>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1 w-full sm:w-auto">
                    <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                      Payment
                    </span>
                    <select
                      value={paymentStatusFilter}
                      onChange={(e) => {
                        setPage(1);
                        setPaymentStatusFilter(e.target.value);
                      }}
                      className="h-10 rounded-2xl border border-slate-100 bg-slate-50 px-3 text-xs font-bold uppercase tracking-tight text-slate-600 w-full sm:w-32"
                    >
                      <option value="">All Payments</option>
                      <option value="pending">Payment Pending</option>
                      <option value="paid">Paid</option>
                      <option value="failed">Failed</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1 w-full sm:w-auto">
                    <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                      Type
                    </span>
                    <select
                      value={bookingType}
                      onChange={(e) => {
                        setPage(1);
                        setBookingType(e.target.value);
                      }}
                      className="h-10 rounded-2xl border border-slate-100 bg-slate-50 px-3 text-xs font-bold uppercase tracking-tight text-slate-600 w-full sm:w-32"
                    >
                      <option value="">All Types</option>
                      <option value="rental">Rental</option>
                      <option value="airport_transfer">Transfer</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                    Pickup
                  </span>
                  <Input
                    placeholder="Filter by pickup location"
                    className="h-10 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white text-xs"
                    value={pickupFilter}
                    onChange={(e) => {
                      setPage(1);
                      setPickupFilter(e.target.value);
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                    Dropoff
                  </span>
                  <Input
                    placeholder="Filter by drop-off location"
                    className="h-10 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white text-xs"
                    value={dropoffFilter}
                    onChange={(e) => {
                      setPage(1);
                      setDropoffFilter(e.target.value);
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                    Start From
                  </span>
                  <Input
                    type="date"
                    className="h-10 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white text-xs"
                    value={startDateFrom}
                    onChange={(e) => {
                      setPage(1);
                      setStartDateFrom(e.target.value);
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                    Start To
                  </span>
                  <Input
                    type="date"
                    className="h-10 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white text-xs"
                    value={startDateTo}
                    onChange={(e) => {
                      setPage(1);
                      setStartDateTo(e.target.value);
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">
                    Active On Date
                  </span>
                  <Input
                    type="date"
                    className="h-10 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white text-xs"
                    value={bookingDate}
                    onChange={(e) => {
                      setPage(1);
                      setBookingDate(e.target.value);
                    }}
                  />
                </div>
                <div className="flex items-end gap-2 lg:col-span-1 sm:col-span-2">
                  <Button
                    onClick={handleApplyFilters}
                    className="h-10 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[10px] uppercase tracking-widest flex-1 shadow-md shadow-indigo-100 min-w-[120px]"
                  >
                    Apply Filters
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleResetFilters}
                    className="h-10 px-4 rounded-2xl border-slate-100 text-slate-400 hover:text-slate-600 font-bold text-[10px] uppercase tracking-widest"
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table className="min-w-[1500px]">
                <TableHeader>
                  <TableRow className="border-slate-100 hover:bg-transparent px-6 text-slate-400">
                    <TableHead className="uppercase text-[10px] font-black pl-8 w-24">
                      ID
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-40">
                      Vehicle/Car
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-24">
                      Status
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-24">
                      Type
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-40">
                      Customer Info
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-32">
                      Booking Date
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-32">
                      Pickup Loc
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-32">
                      Dropoff Loc
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-32">
                      Pickup Time
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-32">
                      Dropoff Time
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black w-32">
                      Amount
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black text-right pr-8 w-32">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow
                      key={booking._id}
                      className="border-slate-50 transition-all hover:bg-slate-50/50"
                    >
                      <TableCell className="pl-8">
                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">
                          #{booking._id.slice(-6).toUpperCase()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="font-bold text-slate-900 truncate">
                          {booking.car?.make} {booking.car?.carModel}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            booking.status === "confirmed"
                              ? "success"
                              : booking.status === "pending"
                                ? "secondary"
                                : booking.status === "cancelled"
                                  ? "destructive"
                                  : "default"
                          }
                          className="uppercase text-[9px] font-black tracking-widest px-3 border-none"
                        >
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn(
                            "uppercase text-[9px] font-black tracking-widest px-3 border-none",
                            booking.bookingType === "airport_transfer"
                              ? "bg-purple-600 text-white shadow-sm shadow-purple-100"
                              : "bg-blue-600 text-white shadow-sm shadow-blue-100",
                          )}
                        >
                          {booking.bookingType === "airport_transfer"
                            ? "Transfer"
                            : "Rental"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 text-sm truncate">
                            {booking.user?.name || "Guest"}
                          </span>
                          <span className="text-[10px] font-medium text-slate-400 lowercase truncate">
                            {booking.user?.email || "No email"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-xs font-bold text-slate-700">
                          {booking.createdAt
                            ? format(
                                new Date(booking.createdAt),
                                "MMM dd, yyyy",
                              )
                            : "N/A"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-xs font-bold text-slate-700 truncate max-w-[120px]">
                          {booking.pickupLocation || "N/A"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-xs font-bold text-slate-700 truncate max-w-[120px]">
                          {booking.dropoffLocation ||
                            booking.pickupLocation ||
                            "N/A"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-700">
                            {format(
                              new Date(booking.startDate),
                              "MMM dd, yyyy",
                            )}
                          </span>
                          <span className="text-[10px] font-black text-indigo-500 uppercase">
                            {format(new Date(booking.startDate), "HH:mm")}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-700">
                            {format(new Date(booking.endDate), "MMM dd, yyyy")}
                          </span>
                          <span className="text-[10px] font-black text-amber-500 uppercase">
                            {format(new Date(booking.endDate), "HH:mm")}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="font-black text-slate-900">
                        Rs {booking.totalPrice?.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <div className="flex justify-end gap-2">
                          <Link href={`/admin/bookings/${booking._id}`}>
                            <Button
                              size="sm"
                              variant="outline"
                              className="rounded-xl border-slate-100 text-slate-400 hover:text-indigo-600 h-10 w-10 p-0 shadow-sm"
                            >
                              <Eye className="w-5 h-5" />
                            </Button>
                          </Link>
                          <Link href={`/admin/bookings/edit/${booking._id}`}>
                            <Button
                              size="sm"
                              variant="outline"
                              className="rounded-xl border-slate-100 text-slate-400 hover:text-indigo-600 h-10 w-10 p-0 shadow-sm"
                            >
                              <Edit2 className="w-5 h-5" />
                            </Button>
                          </Link>
                          <Button
                            size="sm"
                            variant="outline"
                            className="rounded-xl border-red-50 text-red-300 hover:bg-red-50 hover:text-red-500 h-10 w-10 p-0 shadow-sm"
                            onClick={() => setDeleteId(booking._id)}
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {bookings.length === 0 && !loading && (
                    <TableRow>
                      <TableCell colSpan={12} className="text-center py-20">
                        <div className="flex flex-col items-center gap-2 text-slate-400">
                          <Search className="w-10 h-10 opacity-20" />
                          <p className="font-bold">
                            No bookings found for the selected filters.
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
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-500">
            Showing {bookings.length} of {totalCount} bookings
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="h-8 rounded-xl text-xs"
            >
              Previous
            </Button>
            <span className="text-xs font-bold text-slate-500">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="h-8 rounded-xl text-xs"
            >
              Next
            </Button>
          </div>
        </div>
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
              <h2 className="text-2xl font-black text-slate-900 leading-tight">
                Delete Booking?
              </h2>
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
