"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Car, fetchCars, deleteCar, SaveCarPayload, createCar, updateCar } from "@/lib/carService";
import { Plus, Search, Edit2, Trash2, Camera, MapPin, Gauge, AlertTriangle, X } from "lucide-react";
import Link from "next/link";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogOverlay } from "@/components/ui/dialog";

export default function CarsManagementPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadCars = async () => {
    setLoading(true);
    try {
      const data = await fetchCars();
      setCars(data);
    } catch (error) {
      console.error("Failed to fetch cars", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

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

  const filteredCars = cars.filter(c => 
    c.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.carModel.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

        <Card className="border-none shadow-sm">
           <CardHeader className="p-6 pb-0">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input 
                    placeholder="Search by make, model or location..." 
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
                  <TableHead className="uppercase text-[10px] font-black pl-8 w-24">Car</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Model & Details</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Location</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Pricing</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Specs</TableHead>
                  <TableHead className="uppercase text-[10px] font-black text-right pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCars.map((car) => (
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
                      <div className="font-black text-slate-900">{car.make} {car.carModel}</div>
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
                {filteredCars.length === 0 && !loading && (
                  <TableRow>
                     <TableCell colSpan={6} className="text-center py-20">
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                         {/* <CarIcon className="w-10 h-10 opacity-20" /> */}
                         <p className="font-bold">Your fleet is empty. Add a car to get started.</p>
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
