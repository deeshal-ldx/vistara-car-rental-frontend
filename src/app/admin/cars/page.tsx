"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Car, fetchAdminCars, deleteCar, AdminCarStats } from "@/lib/carService";
import { Plus, Search, Edit2, Trash2, Camera, MapPin, Gauge, AlertTriangle, X, Car as CarIcon, CheckCircle, XCircle, Clock } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogOverlay } from "@/components/ui/dialog";

export default function CarsManagementPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [availabilityFilter, setAvailabilityFilter] = useState<"available" | "booked" | "all">("all");
  const [typeFilter, setTypeFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [limit] = useState(10);
  const [stats, setStats] = useState<AdminCarStats>({
    totalCars: 0,
    bookedCars: 0,
    availableCars: 0,
  });

  const loadCars = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminCars({
        status: availabilityFilter !== "all" ? availabilityFilter : undefined,
        type: typeFilter || undefined,
        search: searchTerm || undefined,
        page,
        limit,
      });
      setCars(res.data);
      setTotalPages(res.pages);
      setTotalCount(res.total);
      setStats(res.stats);
    } catch (error) {
      console.error("Failed to fetch cars", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCars();
  }, [page]);

  const handleApplyFilters = () => {
    setPage(1);
    loadCars();
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setAvailabilityFilter("all");
    setTypeFilter("");
    setPage(1);
    setTimeout(loadCars, 0);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteCar(deleteId);
      loadCars();
      setDeleteId(null);
    } catch (error) {
      console.error("Failed to delete car", error);
    }
  };


  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Cars</h2>
            <p className="text-slate-500 font-medium">Manage your fleet inventory and availability.</p>
          </div>
          <Link href="/admin/cars/add">
            <Button 
              className="rounded-2xl h-12 px-8 font-black tracking-widest flex gap-2 shadow-lg shadow-indigo-100"
            >
              <Plus className="w-5 h-5" /> ADD NEW CAR
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 gap-4">
          <Card className="border-none shadow-sm bg-indigo-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-indigo-500 rounded-2xl text-white shrink-0">
                <CarIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest truncate">Total Fleet</p>
                <p className="text-xl font-black text-slate-900 truncate">{stats.totalCars} Vehicles</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-emerald-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-emerald-500 rounded-2xl text-white shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest truncate">Available Now</p>
                <p className="text-xl font-black text-slate-900 truncate">{stats.availableCars} Active</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm bg-amber-50/50 overflow-hidden">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 bg-amber-500 rounded-2xl text-white shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-black text-amber-400 uppercase tracking-widest truncate">Currently Booked</p>
                <p className="text-xl font-black text-slate-900 truncate">{stats.bookedCars} Vehicles</p>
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
                      placeholder="Search by make or model..." 
                      className="pl-11 h-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-3 flex-1 justify-end">
                    <div className="flex flex-col gap-1 w-full sm:w-auto">
                      <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">Status</span>
                      <select
                        value={availabilityFilter}
                        onChange={(e) => setAvailabilityFilter(e.target.value as any)}
                        className="h-10 rounded-2xl border border-slate-100 bg-slate-50 px-3 text-xs font-bold uppercase tracking-tight text-slate-600 w-full sm:w-32"
                      >
                        <option value="all">All Cars</option>
                        <option value="available">Available</option>
                        <option value="booked">Booked</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-1 w-full sm:w-auto">
                      <span className="text-[9px] font-black text-slate-400 uppercase pl-2 tracking-widest">Car Type</span>
                      <Input
                        placeholder="Type..."
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="h-10 rounded-2xl border border-slate-100 bg-slate-50 px-3 text-xs font-bold uppercase tracking-tight text-slate-600 w-full sm:w-32"
                      />
                    </div>
                    <div className="flex items-end gap-2 h-full mt-auto">
                      <Button 
                        onClick={handleApplyFilters}
                        className="h-10 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[10px] uppercase tracking-widest shadow-md shadow-indigo-100"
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
              </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 hover:bg-transparent">
                  <TableHead className="uppercase text-[10px] font-black pl-8 w-24">Car</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Model & Details</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Location</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Pricing</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Specs</TableHead>
                  <TableHead className="uppercase text-[10px] font-black text-right pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cars.map((car) => (
                  <TableRow key={car._id} className="border-slate-50 transition-all hover:bg-slate-50/50">
                    <TableCell className="pl-8">
                       <div className="w-16 h-12 bg-slate-100 rounded-xl overflow-hidden border border-slate-50">
                          <img 
                            src={car.featuredImage || (car.images && car.images[0]) || "https://placehold.co/100x75?text=No+Image"} 
                            alt={car.make} 
                            className="w-full h-full object-cover"
                          />
                       </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="font-black text-slate-900">{car.make} {car.carModel}</div>
                        {car.isBooked && (
                          <Badge className="bg-amber-100 text-amber-600 border-none px-2 rounded-lg text-[9px] font-black uppercase">Booked</Badge>
                        )}
                        {!car.isAvailable && (
                          <Badge className="bg-rose-100 text-rose-600 border-none px-2 rounded-lg text-[9px] font-black uppercase">Maintenance</Badge>
                        )}
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{car.year} • {car.type}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        {car.location}
                      </div>
                    </TableCell>
                    <TableCell>
                       <div className="font-black text-slate-900">Rs {car.pricePerDay?.toLocaleString()}</div>
                       <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Per Day</div>
                    </TableCell>
                    <TableCell>
                       <div className="flex gap-3">
                          <div className="flex flex-col">
                             <span className="text-[9px] font-black text-slate-300 uppercase">Seats</span>
                             <span className="text-xs font-bold text-slate-700">{car.specs?.seats}</span>
                          </div>
                          <div className="flex flex-col">
                             <span className="text-[9px] font-black text-slate-300 uppercase">Trans.</span>
                             <span className="text-xs font-bold text-slate-700 font-sans tracking-tight">{car.specs?.transmission}</span>
                          </div>
                       </div>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <div className="flex justify-end gap-2">
                        <Link href={`/admin/cars/edit/${car._id}`}>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="rounded-xl border-slate-100 text-slate-600 hover:bg-white hover:border-slate-300 h-9 w-9 p-0"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="rounded-xl border-red-50 text-red-400 hover:bg-red-50 hover:text-red-500 hover:border-red-100 h-9 w-9 p-0"
                          onClick={() => setDeleteId(car._id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {cars.length === 0 && !loading && (
                  <TableRow>
                     <TableCell colSpan={6} className="text-center py-20">
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                         <CarIcon className="w-10 h-10 opacity-20" />
                         <p className="font-bold">No cars found matching your filters.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pagination Section */}
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-500">
            Showing {cars.length} of {totalCount} vehicles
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
        <Dialog className="flex items-center justify-center">
           <DialogOverlay onClick={() => setDeleteId(null)} />
           <DialogContent className="max-w-sm rounded-[2rem] p-8 border-none overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500" />
              <DialogHeader className="items-center text-center space-y-4">
                 <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-500">
                    <AlertTriangle className="w-8 h-8" />
                 </div>
                 <DialogTitle className="text-2xl font-black text-slate-900 leading-tight">Wait! Delete this vehicle?</DialogTitle>
                 <DialogDescription className="text-slate-500 font-medium">
                    This action is permanent and will remove this car from your inventory.
                 </DialogDescription>
              </DialogHeader>
              <DialogFooter className="mt-8 flex flex-col gap-2 sm:flex-col sm:space-x-0">
                 <Button 
                    onClick={handleDelete}
                    className="w-full h-12 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-black tracking-widest text-xs uppercase"
                 >
                    YES, DELETE IT
                 </Button>
                 <Button 
                    variant="ghost" 
                    onClick={() => setDeleteId(null)}
                    className="w-full h-12 rounded-2xl text-slate-400 font-bold text-xs uppercase"
                 >
                    CANCEL
                 </Button>
              </DialogFooter>
           </DialogContent>
        </Dialog>
      )}
    </AdminLayout>
  );
}
