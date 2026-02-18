"use client";

import React, { useEffect, useState, use } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { fetchBookingById, BookingDetails, updateBookingStatus, BookingStatus, PaymentStatus } from "@/lib/bookingService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { ArrowLeft, Calendar, User, Car, ShieldCheck, MapPin, CreditCard, Clock, CheckCircle, XCircle, Trash2, Printer } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface BookingDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function BookingDetailsPage({ params }: BookingDetailsPageProps) {
  const { id } = use(params);
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const loadBooking = async () => {
    try {
      const data = await fetchBookingById(id);
      setBooking(data);
    } catch (error) {
      console.error("Failed to fetch booking", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooking();
  }, [id]);

  const handleStatusUpdate = async (status: BookingStatus) => {
    try {
      await updateBookingStatus(id, { status });
      loadBooking();
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const handlePaymentUpdate = async (paymentStatus: PaymentStatus) => {
      try {
        await updateBookingStatus(id, { paymentStatus });
        loadBooking();
      } catch (error) {
        console.error("Failed to update payment status", error);
      }
  };

  if (loading) return <AdminLayout><div className="p-8 text-center text-slate-400 font-bold">Loading booking details...</div></AdminLayout>;
  if (!booking) return <AdminLayout><div className="p-8 text-center text-red-400 font-bold">Booking not found.</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
            <Link href="/admin/bookings" className="group flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-900 transition-colors">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                BACK TO LIST
            </Link>
            <div className="flex gap-2">
                <Button variant="outline" className="rounded-xl h-9 text-xs font-bold gap-2">
                    <Printer className="w-4 h-4" /> PRINT INVOICE
                </Button>
                <Link href={`/admin/bookings/edit/${booking._id}`}>
                    <Button variant="outline" className="rounded-xl h-9 text-xs font-bold bg-slate-900 text-black hover:bg-slate-800">
                        EDIT BOOKING
                    </Button>
                </Link>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                {/* Header Information */}
                <Card className="border-none shadow-sm overflow-hidden bg-slate-900">
                    <CardContent className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">ORDER #{booking._id.slice(-6)}</span>
                                <Badge variant={booking.status === "confirmed" ? "success" : booking.status === "pending" ? "secondary" : "destructive"} className="uppercase text-[9px] font-black tracking-widest">
                                    {booking.status}
                                </Badge>
                            </div>
                            <h2 className="text-3xl font-black text-blue-900 tracking-tight">Booking Overview</h2>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">TOTAL AMOUNT</span>
                            <span className="text-3xl font-black text-blue-900">Rs {booking.totalPrice?.toLocaleString()}</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Rental Details */}
                <Card className="border-none shadow-sm overflow-hidden">
                    <CardHeader className="p-6 border-b border-slate-50">
                        <CardTitle className="text-sm font-black uppercase text-slate-900">Rental Details</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 self-start">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Collection & Return</p>
                                    <div className="mt-1 flex items-center gap-3">
                                        <div>
                                            <p className="text-sm font-black text-slate-900">{format(new Date(booking.startDate), "MMM dd, yyyy")}</p>
                                            <p className="text-[10px] font-bold text-slate-400">10:00 AM</p>
                                        </div>
                                        <div className="h-4 w-px bg-slate-200" />
                                        <div>
                                            <p className="text-sm font-black text-slate-900">{format(new Date(booking.endDate), "MMM dd, yyyy")}</p>
                                            <p className="text-[10px] font-bold text-slate-400">10:00 AM</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600 self-start">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Locations</p>
                                    <div className="mt-1 space-y-1">
                                        <p className="text-xs font-bold text-slate-700"><span className="text-slate-400 mr-2 uppercase text-[9px]">P/U:</span> {booking.pickupLocation || booking.car?.location || "Main Office"}</p>
                                        <p className="text-xs font-bold text-slate-700"><span className="text-slate-400 mr-2 uppercase text-[9px]">D/O:</span> {booking.dropoffLocation || booking.car?.location || "Main Office"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                             <div className="flex gap-4">
                                <div className="p-3 bg-orange-50 rounded-2xl text-orange-600 self-start">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protection Plan</p>
                                    <p className="text-sm font-black text-slate-900 mt-1">{booking.protectionPlan?.plan?.name || "No Protection"}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Rs {booking.protectionPlan?.plan?.price || 0} PER DAY</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="p-3 bg-blue-50 rounded-2xl text-blue-600 self-start">
                                    <CreditCard className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment Status</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Badge variant={booking.paymentStatus === "paid" ? "success" : booking.paymentStatus === "failed" ? "destructive" : "secondary"} className="uppercase text-[9px] font-black">
                                            {booking.paymentStatus}
                                        </Badge>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">via {booking.paymentMethod}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Billing Summary */}
                <Card className="border-none shadow-sm overflow-hidden">
                    <CardHeader className="p-6 border-b border-slate-50">
                        <CardTitle className="text-sm font-black uppercase text-slate-900">Billing Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 space-y-4">
                        <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                            <span>Base Rental</span>
                            <span>Rs {(booking.totalPrice + (booking.promo?.discountAmount || 0) - (booking.protectionPlan?.total || 0) - (booking.extraServices?.reduce((acc, s) => acc + s.total, 0) || 0)).toLocaleString()}</span>
                        </div>
                        {booking.protectionPlan && (
                            <div className="flex justify-between items-center text-sm font-bold text-slate-400">
                                <span>Protection Plan ({booking.protectionPlan.plan.name})</span>
                                <span>+ Rs {booking.protectionPlan.total.toLocaleString()}</span>
                            </div>
                        )}
                        {booking.extraServices?.map(service => (
                             <div key={service.service._id} className="flex justify-between items-center text-sm font-bold text-slate-400">
                                <span>{service.service.name} (x{service.quantity})</span>
                                <span>+ Rs {service.total.toLocaleString()}</span>
                             </div>
                        ))}
                        {booking.promo && (
                            <div className="flex justify-between items-center text-sm font-bold text-indigo-600 bg-indigo-50/50 p-2 rounded-lg border border-indigo-100/50">
                                <span className="flex items-center gap-2 uppercase text-[10px]">
                                    Promo Code ({booking.promo.code})
                                </span>
                                <span>- Rs {booking.promo.discountAmount.toLocaleString()}</span>
                            </div>
                        )}
                        <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                            <span className="text-lg font-black text-slate-900 uppercase">Total amount</span>
                            <span className="text-xl font-black text-indigo-600">Rs {booking.totalPrice.toLocaleString()}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-6">
                {/* Status Controls */}
                <Card className="border-none shadow-sm overflow-hidden">
                    <CardHeader className="p-6 bg-black border-b border-slate-100">
                         <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-slate-400" />
                            <CardTitle className="text-[10px] font-black uppercase text-white tracking-widest">Update Order Status</CardTitle>
                         </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-3">
                         {booking.status === "pending" && (
                            <>
                                <Button style={{color: "#000"}} onClick={() => handleStatusUpdate("confirmed")} className="w-full justify-start h-12 rounded-2xl font-black text-xs gap-3 border-emerald-100 text-blue-900 hover:bg-emerald-50 bg-white border">
                                    <CheckCircle className="w-4 h-4" /> CONFIRM BOOKING
                                </Button>
                                <Button style={{color: "#000"}} onClick={() => handleStatusUpdate("cancelled")} className="w-full justify-start h-12 rounded-2xl font-black text-blue-900 text-xs gap-3 border-red-100 hover:bg-red-50 bg-white border">
                                    <XCircle className="w-4 h-4" /> CANCEL ORDER
                                </Button>
                            </>
                         )}
                         {booking.status === "confirmed" && (
                             <Button style={{color: "#000"}} onClick={() => handleStatusUpdate("completed")} className="w-full justify-start h-12 rounded-2xl font-black text-xs gap-3 border-indigo-100 text-blue-900 hover:bg-indigo-50 bg-white border">
                                <CheckCircle className="w-4 h-4" /> MARK AS COMPLETED
                            </Button>
                         )}

                         <div className="pt-4 mt-4 border-t border-slate-100 space-y-3">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Payment</p>
                            {booking.paymentStatus !== "paid" && (
                                <Button onClick={() => handlePaymentUpdate("paid")} variant="outline" className="w-full justify-start h-12 rounded-2xl font-black text-xs gap-3">
                                    SET AS PAID
                                </Button>
                            )}
                            <Button variant="ghost" className="w-full justify-start h-12 rounded-2xl font-black text-xs gap-3 text-red-400 hover:text-red-500 hover:bg-red-50">
                                <Trash2 className="w-4 h-4" /> DELETE BOOKING
                            </Button>
                         </div>
                    </CardContent>
                </Card>

                {/* Customer Details */}
                <Card className="border-none shadow-sm overflow-hidden">
                    <CardHeader className="p-6 border-b border-slate-50">
                        <CardTitle className="text-sm font-black uppercase text-slate-900">Customer</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${booking.user?.name || "Guest"}`} alt="Avatar" />
                            </div>
                            <div>
                                <p className="text-sm font-black text-slate-900">{booking.user?.name || "Registered User"}</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">{booking.user?.email || "No email provided"}</p>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-slate-50">
                            <div className="flex justify-between">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone</span>
                                <span className="text-xs font-bold text-slate-900">{booking.driverDetails?.phone || "N/A"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">License</span>
                                <span className="text-xs font-bold text-slate-900 uppercase">{booking.driverDetails?.licenseNumber || "N/A"}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Vehicle Mini-card */}
                <Card className="border-none shadow-sm overflow-hidden">
                    <CardContent className="p-0">
                         <div className="h-40 bg-slate-100 overflow-hidden">
                             <img 
                                src={booking.car?.images?.[0] || "https://placehold.co/400x300?text=No+Vehicle+Image"} 
                                alt="Car" 
                                className="w-full h-full object-cover" 
                             />
                         </div>
                         <div className="p-6">
                             <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">VEHICLE DETAILS</p>
                             <p className="text-lg font-black text-slate-900 mt-1">{booking.car?.make} {booking.car?.carModel}</p>
                             <Link href={`/admin/cars/edit/${booking.car?._id}`}>
                                <Button variant="link" className="px-0 h-auto text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors">
                                    View Full Specs
                                </Button>
                             </Link>
                         </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </AdminLayout>
  );
}
