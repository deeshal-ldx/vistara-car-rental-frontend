"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/Admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Location, fetchLocations, deleteLocation, createLocation, updateLocation } from "@/lib/locationService";
import { Plus, Search, Edit2, Trash2, MapPin, AlertTriangle, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogOverlay } from "@/components/ui/dialog";

export default function LocationsManagementPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  
  // Form State
  const [name, setName] = useState("");
  const [pickUpFee, setPickUpFee] = useState(0);
  const [dropOffFee, setDropOffFee] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [limit] = useState(10);

  const loadLocations = async () => {
    setLoading(true);
    try {
      const res = await fetchLocations({
        search: searchTerm || undefined,
        page,
        limit,
      });
      setLocations(res.data);
      setTotalPages(res.pages);
      setTotalCount(res.total);
    } catch (error) {
      console.error("Failed to fetch locations", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocations();
  }, [page]);

  const handleApplyFilters = () => {
    setPage(1);
    loadLocations();
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setPage(1);
    setTimeout(loadLocations, 0);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteLocation(deleteId);
      loadLocations();
      setDeleteId(null);
    } catch (error) {
      console.error("Failed to delete location", error);
    }
  };

  const openAddDialog = () => {
    setEditingLocation(null);
    setName("");
    setPickUpFee(0);
    setDropOffFee(0);
    setIsActive(true);
    setIsDialogOpen(true);
  };

  const openEditDialog = (location: Location) => {
    setEditingLocation(location);
    setName(location.name);
    setPickUpFee(location.pickUpFee);
    setDropOffFee(location.dropOffFee);
    setIsActive(location.isActive);
    setIsDialogOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { name, pickUpFee, dropOffFee, isActive };
      if (editingLocation) {
        await updateLocation(editingLocation._id, payload);
      } else {
        await createLocation(payload);
      }
      setIsDialogOpen(false);
      loadLocations();
    } catch (error) {
      console.error("Failed to save location", error);
      alert("Failed to save location. Name might already exist.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Locations</h2>
            <p className="text-slate-500 font-medium">Manage pickup and drop-off points and their fees.</p>
          </div>
          <Button 
            onClick={openAddDialog}
            className="rounded-2xl h-12 px-8 font-black tracking-widest flex gap-2 shadow-lg shadow-indigo-100"
          >
            <Plus className="w-5 h-5" /> ADD NEW LOCATION
          </Button>
        </div>

        <Card className="border-none shadow-sm">
           <CardHeader className="p-6 pb-0">
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder="Search by name..." 
                      className="pl-11 h-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyFilters()}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      onClick={handleApplyFilters}
                      className="h-12 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[10px] uppercase tracking-widest shadow-md shadow-indigo-100"
                    >
                      Search
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={handleResetFilters}
                      className="h-12 px-4 rounded-2xl border-slate-100 text-slate-400 hover:text-slate-600 font-bold text-[10px] uppercase tracking-widest"
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 hover:bg-transparent">
                  <TableHead className="uppercase text-[10px] font-black pl-8">Location Name</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Pickup Fee</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Drop-off Fee</TableHead>
                  <TableHead className="uppercase text-[10px] font-black">Status</TableHead>
                  <TableHead className="uppercase text-[10px] font-black text-right pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {locations.map((loc) => (
                  <TableRow key={loc._id} className="border-slate-50 transition-all hover:bg-slate-50/50">
                    <TableCell className="pl-8">
                       <div className="flex items-center gap-3">
                         <div className="p-2 bg-indigo-50 rounded-lg text-indigo-500">
                           <MapPin className="w-4 h-4" />
                         </div>
                         <div className="font-black text-slate-900">{loc.name}</div>
                       </div>
                    </TableCell>
                    <TableCell>
                       <div className="font-bold text-slate-700 text-sm">Rs {loc.pickUpFee.toLocaleString()}</div>
                    </TableCell>
                    <TableCell>
                       <div className="font-bold text-slate-700 text-sm">Rs {loc.dropOffFee.toLocaleString()}</div>
                    </TableCell>
                    <TableCell>
                      {loc.isActive ? (
                        <Badge className="bg-emerald-100 text-emerald-600 border-none px-2 rounded-lg text-[9px] font-black uppercase flex w-fit gap-1 items-center">
                          <CheckCircle className="w-3 h-3" /> Active
                        </Badge>
                      ) : (
                        <Badge className="bg-slate-100 text-slate-500 border-none px-2 rounded-lg text-[9px] font-black uppercase flex w-fit gap-1 items-center">
                          <XCircle className="w-3 h-3" /> Inactive
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <div className="flex justify-end gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="rounded-xl border-slate-100 text-slate-600 hover:bg-white hover:border-slate-300 h-9 w-9 p-0"
                          onClick={() => openEditDialog(loc)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="rounded-xl border-red-50 text-red-400 hover:bg-red-50 hover:text-red-500 hover:border-red-100 h-9 w-9 p-0"
                          onClick={() => setDeleteId(loc._id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {locations.length === 0 && !loading && (
                  <TableRow>
                     <TableCell colSpan={5} className="text-center py-20">
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                         <MapPin className="w-10 h-10 opacity-20" />
                         <p className="font-bold">No locations found.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
                {loading && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-20">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto text-indigo-500 opacity-50" />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Pagination Section */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2">
            <p className="text-xs text-slate-500">
              Showing {locations.length} of {totalCount} locations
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
        )}
      </div>

      {/* Add/Edit Dialog */}
      {isDialogOpen && (
        <Dialog>
           <DialogOverlay onClick={() => setIsDialogOpen(false)} />
           <DialogContent className="max-w-md rounded-[2.5rem] p-8 border-none overflow-hidden">
            <DialogHeader className="mb-6">
               <DialogTitle className="text-2xl font-black text-slate-900 leading-tight">
                 {editingLocation ? "Edit Location" : "Add New Location"}
               </DialogTitle>
               <DialogDescription className="text-slate-500 font-medium italic">
                 Define pickup/drop-off point and associated fees.
               </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-5">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Location Name</label>
                  <Input 
                    required
                    placeholder="e.g. SSR International Airport"
                    className="h-12 rounded-2xl border-slate-100 bg-slate-50 font-bold"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Pickup Fee (Rs)</label>
                    <Input 
                      type="number"
                      required
                      className="h-12 rounded-2xl border-slate-100 bg-slate-50 font-bold"
                      value={pickUpFee}
                      onChange={(e) => setPickUpFee(Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Drop-off Fee (Rs)</label>
                    <Input 
                      type="number"
                      required
                      className="h-12 rounded-2xl border-slate-100 bg-slate-50 font-bold"
                      value={dropOffFee}
                      onChange={(e) => setDropOffFee(Number(e.target.value))}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex-1">
                    <p className="text-xs font-black text-slate-700 uppercase">Active Status</p>
                    <p className="text-[10px] text-slate-400 font-medium">Show this location in search results</p>
                  </div>
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded-lg accent-indigo-600 cursor-pointer"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                  />
                </div>
              </div>
              <DialogFooter className="mt-8 pt-4 border-t border-slate-50 flex flex-col sm:flex-row gap-2">
                 <Button 
                    type="button"
                    variant="ghost" 
                    onClick={() => setIsDialogOpen(false)}
                    className="flex-1 h-14 rounded-2xl text-slate-400 font-bold text-xs uppercase"
                 >
                    CANCEL
                 </Button>
                 <Button 
                    type="submit"
                    disabled={saving}
                    className="flex-[2] h-14 rounded-2xl bg-[#1a3626] hover:bg-black text-white font-black tracking-widest text-xs uppercase shadow-xl disabled:opacity-50"
                 >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : (editingLocation ? "UPDATE LOCATION" : "SAVE LOCATION")}
                 </Button>
              </DialogFooter>
            </form>
         </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteId && (
        <Dialog>
           <DialogOverlay onClick={() => setDeleteId(null)} />
           <DialogContent className="max-w-sm rounded-[2rem] p-8 border-none overflow-hidden text-center">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500" />
              <DialogHeader className="items-center text-center space-y-4">
                 <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-500">
                    <AlertTriangle className="w-8 h-8" />
                 </div>
                 <DialogTitle className="text-2xl font-black text-slate-900 leading-tight">Delete this location?</DialogTitle>
                 <DialogDescription className="text-slate-500 font-medium italic">
                    This action cannot be undone. It will remove this pickup/drop-off point.
                 </DialogDescription>
              </DialogHeader>
              <DialogFooter className="mt-8 flex flex-col gap-2">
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
