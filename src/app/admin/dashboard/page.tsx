"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BookingSummary, fetchBookings } from "@/lib/bookingService";
import { fetchCars } from "@/lib/carService";
import { Users, Car, Calendar, TrendingUp, DollarSign } from "lucide-react";
import { format } from "date-fns";

export default function AdminDashboardPage() {
  const [bookings, setBookings] = useState<BookingSummary[]>([]);
  const [carCount, setCarCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [bookingsRes, carsData] = await Promise.all([
          fetchBookings({ page: 1, limit: 5, sortBy: "createdAt", sortOrder: "desc" }),
          fetchCars(),
        ]);
        setBookings(bookingsRes.data);
        setCarCount(carsData.length);
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: Calendar,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Active Cars",
      value: carCount,
      icon: Car,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Total Revenue",
      value: `Rs ${totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Average Order",
      value: `Rs ${(totalRevenue / (bookings.length || 1)).toLocaleString()}`,
      icon: TrendingUp,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Overview
          </h2>
          <p className="text-slate-500 font-medium">
            Welcome back, here's what's happening today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card
              key={stat.label}
              className="border-none shadow-sm overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-black text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Bookings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-lg font-black text-slate-900 uppercase">
                  Recent Bookings
                </CardTitle>
                <CardDescription className="font-medium">
                  Information about the latest orders.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-100 hover:bg-transparent">
                    <TableHead className="uppercase text-[10px] font-black">
                      Customer
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black">
                      Car
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black">
                      Total
                    </TableHead>
                    <TableHead className="uppercase text-[10px] font-black text-right">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking._id} className="border-slate-50">
                      <TableCell>
                        <div className="font-bold text-slate-900">
                          {booking.user?.name || "Guest"}
                        </div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">
                          {booking.user?.email || "No email"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-bold text-slate-700">
                          {booking.car?.make} {booking.car?.carModel}
                        </div>
                      </TableCell>
                      <TableCell className="font-black text-slate-900">
                        Rs {booking.totalPrice.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge
                          variant={
                            booking.status === "confirmed"
                              ? "success"
                              : booking.status === "pending"
                                ? "secondary"
                                : "destructive"
                          }
                          className="uppercase text-[9px] font-black tracking-widest px-3"
                        >
                          {booking.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  {bookings.length === 0 && !loading && (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="text-center py-10 font-medium text-slate-400"
                      >
                        No recent bookings found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* <Card className="border-none shadow-sm bg-indigo-600 text-white">
            <CardHeader>
              <CardTitle className="text-lg font-black uppercase">
                Fleet Status
              </CardTitle>
              <CardDescription className="text-indigo-100 font-medium">
                Overview of your car availability.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between items-end border-b border-indigo-500/50 pb-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200">
                    Total Fleet
                  </p>
                  <p className="text-4xl font-black">{carCount}</p>
                </div>
                <Car className="w-12 h-12 text-indigo-400/50" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-indigo-500/30 p-4 rounded-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Available
                  </span>
                  <span className="font-black">85%</span>
                </div>
                <div className="flex justify-between items-center bg-indigo-500/30 p-4 rounded-2xl">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    In Use
                  </span>
                  <span className="font-black">15%</span>
                </div>
              </div>
            </CardContent>
          </Card> */}
        </div>
      </div>
    </AdminLayout>
  );
}
