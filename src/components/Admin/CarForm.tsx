"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { SaveCarPayload, CarSpecs, Car } from "@/lib/carService";
import {
  X,
  Plus,
  Trash2,
  ShieldCheck,
  MapPin,
  Info,
  Car as CarIcon,
  Gauge,
  Camera,
} from "lucide-react";

interface CarFormProps {
  initialData?: Car;
  onSubmit: (
    data: SaveCarPayload,
    uploads: { featuredFile: File | null; imageFiles: File[] },
  ) => Promise<void>;
  loading?: boolean;
}

export default function CarForm({
  initialData,
  onSubmit,
  loading,
}: CarFormProps) {
  const [formData, setFormData] = useState<SaveCarPayload>({
    make: initialData?.make || "",
    carModel: initialData?.carModel || "",
    year: initialData?.year || new Date().getFullYear(),
    type: initialData?.type || "",
    pricePerDay: initialData?.pricePerDay || 0,
    currency: "MUR",
    location: initialData?.location || "",
    isAvailable:
      initialData?.isAvailable !== undefined ? initialData.isAvailable : true,
    images: initialData?.images || [],
    featuredImage: initialData?.featuredImage || "",
    description: initialData?.description || "",
    features: initialData?.features || [],
    specs: initialData?.specs || {
      seats: 5,
      transmission: "Automatic",
      fuelType: "Gasoline",
      mileage: "Unlimited",
      fuelPolicy: "Full to Full",
      airConditioning: true,
    },
    pickupDropoffLocations: initialData?.pickupDropoffLocations || [],
  });

  const [newFeature, setNewFeature] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newLocation, setNewLocation] = useState({
    name: "",
    pickUpFee: 0,
    dropOffFee: 0,
  });
  const [featuredFile, setFeaturedFile] = useState<File | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    if (name.startsWith("specs.")) {
      const specKey = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        specs: {
          ...prev.specs,
          [specKey]: type === "number" ? Number(value) : value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "number" ? Number(value) : value,
      }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    if (name.startsWith("specs.")) {
      const specKey = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        specs: {
          ...prev.specs,
          [specKey]: checked,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    }
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setFormData((prev) => ({
        ...prev,
        features: [...(prev.features || []), newFeature.trim()],
      }));
      setNewFeature("");
    }
  };

  const removeFeature = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      features: (prev.features || []).filter((_, i) => i !== idx),
    }));
  };

  const addImage = () => {
    if (newImage.trim()) {
      setFormData((prev) => ({
        ...prev,
        images: [...(prev.images || []), newImage.trim()],
      }));
      setNewImage("");
    }
  };

  const removeImage = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== idx),
    }));
  };

  const addLocation = () => {
    if (newLocation.name.trim()) {
      setFormData((prev) => ({
        ...prev,
        pickupDropoffLocations: [
          ...(prev.pickupDropoffLocations || []),
          newLocation,
        ],
      }));
      setNewLocation({ name: "", pickUpFee: 0, dropOffFee: 0 });
    }
  };

  const removeLocation = (idx: number) => {
    setFormData((prev) => ({
      ...prev,
      pickupDropoffLocations: (prev.pickupDropoffLocations || []).filter(
        (_, i) => i !== idx,
      ),
    }));
  };

  const updateLocation = (
    idx: number,
    updates: Partial<{ name: string; pickUpFee: number; dropOffFee: number }>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      pickupDropoffLocations: (prev.pickupDropoffLocations || []).map(
        (loc, i) => (i === idx ? { ...loc, ...updates } : loc),
      ),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData, { featuredFile, imageFiles });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Basic Info */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
              <Info className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                Basic Information
              </span>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Make
                  </label>
                  <Input
                    name="make"
                    value={formData.make}
                    onChange={handleChange}
                    placeholder="e.g. Toyota"
                    required
                    className="rounded-xl border-slate-100 bg-slate-50 focus:bg-white h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Model
                  </label>
                  <Input
                    name="carModel"
                    value={formData.carModel}
                    onChange={handleChange}
                    placeholder="e.g. Corolla"
                    required
                    className="rounded-xl border-slate-100 bg-slate-50 focus:bg-white h-11"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Year
                  </label>
                  <Input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    placeholder="2024"
                    required
                    className="rounded-xl border-slate-100 bg-slate-50 focus:bg-white h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Body Type
                  </label>
                  <Input
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    placeholder="e.g. SUV, Sedan"
                    required
                    className="rounded-xl border-slate-100 bg-slate-50 focus:bg-white h-11"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Price Per Day (Rs)
                  </label>
                  <Input
                    type="number"
                    name="pricePerDay"
                    value={formData.pricePerDay}
                    onChange={handleChange}
                    placeholder="1500"
                    required
                    className="rounded-xl border-slate-100 bg-slate-50 focus:bg-white h-11"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Main Location
                  </label>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Ebène"
                    required
                    className="rounded-xl border-slate-100 bg-slate-50 focus:bg-white h-11"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full rounded-xl border-slate-100 bg-slate-50 focus:bg-white p-3 text-sm min-h-[100px] outline-none transition-all"
                  placeholder="Tell customers about this car..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Specs */}
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                Specifications
              </span>
            </div>
            <CardContent className="p-6 grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Seats
                </label>
                <Input
                  type="number"
                  name="specs.seats"
                  value={formData.specs.seats}
                  onChange={handleChange}
                  className="rounded-xl border-slate-100 bg-slate-50 h-11"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Transmission
                </label>
                <select
                  name="specs.transmission"
                  value={formData.specs.transmission}
                  onChange={handleChange}
                  className="w-full flex h-11 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:bg-white"
                >
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Fuel Type
                </label>
                <select
                  name="specs.fuelType"
                  value={formData.specs.fuelType}
                  onChange={handleChange}
                  className="w-full flex h-11 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:bg-white"
                >
                  <option value="Gasoline">Gasoline</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Mileage
                </label>
                <select
                  name="specs.mileage"
                  value={formData.specs.mileage}
                  onChange={handleChange}
                  className="w-full flex h-11 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm outline-none transition-all focus:bg-white"
                >
                  <option value="Unlimited">Unlimited</option>
                  <option value="Limited">Limited</option>
                </select>
              </div>
              <div className="flex items-center gap-2 pt-4">
                <input
                  type="checkbox"
                  name="specs.airConditioning"
                  checked={formData.specs.airConditioning}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <label className="text-[10px] font-black text-slate-500 uppercase">
                  Air Conditioning
                </label>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Media & Features */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
              <Camera className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                Images
              </span>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Featured Image URL
                </label>
                <Input
                  name="featuredImage"
                  value={formData.featuredImage}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="rounded-xl border-slate-100 bg-slate-50 h-11"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Featured Image Upload
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFeaturedFile(e.target.files?.[0] || null)}
                  className="rounded-xl border-slate-100 bg-slate-50 h-11 file:mr-4 file:rounded-lg file:border-0 file:bg-white file:px-4 file:py-2 file:text-xs file:font-bold"
                />
                {featuredFile && (
                  <div className="text-[10px] font-bold text-slate-500">
                    Selected: {featuredFile.name}
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Other Images
                </label>
                <div className="flex gap-2">
                  <Input
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    placeholder="Paste image URL..."
                    className="rounded-xl border-slate-100 bg-slate-50 h-11"
                  />
                  <Button
                    type="button"
                    onClick={addImage}
                    className="rounded-xl h-11 w-11 p-0 overflow-hidden"
                  >
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {formData.images.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square rounded-xl overflow-hidden group border border-slate-100"
                    >
                      <img
                        src={img}
                        alt="car"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => removeImage(idx)}
                        type="button"
                        className="absolute inset-0 bg-red-500/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="text-white w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                  Upload Other Images
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) =>
                    setImageFiles(Array.from(e.target.files || []))
                  }
                  className="rounded-xl border-slate-100 bg-slate-50 h-11 file:mr-4 file:rounded-lg file:border-0 file:bg-white file:px-4 file:py-2 file:text-xs file:font-bold"
                />
                {imageFiles.length > 0 && (
                  <div className="text-[10px] font-bold text-slate-500">
                    Selected: {imageFiles.length} file(s)
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                Features
              </span>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="flex gap-2">
                <Input
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  placeholder="e.g. Bluetooth, Backup Camera"
                  className="rounded-xl border-slate-100 bg-slate-50 h-11"
                />
                <Button
                  type="button"
                  onClick={addFeature}
                  className="rounded-xl h-11 w-11 p-0"
                >
                  <Plus className="w-5 h-5" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.features?.map((f, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 group"
                  >
                    <span className="text-xs font-bold text-slate-700">
                      {f}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFeature(idx)}
                      className="text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">
                Pickup/Dropoff Points
              </span>
            </div>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                    Location Name
                  </label>
                  <Input
                    value={newLocation.name}
                    onChange={(e) =>
                      setNewLocation((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="e.g. Airport, Grand Baie"
                    className="rounded-xl border-slate-100 bg-slate-50 h-11"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                      Pickup Fee (Rs)
                    </label>
                    <Input
                      type="number"
                      value={newLocation.pickUpFee}
                      onChange={(e) =>
                        setNewLocation((prev) => ({
                          ...prev,
                          pickUpFee: Number(e.target.value),
                        }))
                      }
                      placeholder="0"
                      className="rounded-xl border-slate-100 bg-slate-50 h-11"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">
                      Dropoff Fee (Rs)
                    </label>
                    <Input
                      type="number"
                      value={newLocation.dropOffFee}
                      onChange={(e) =>
                        setNewLocation((prev) => ({
                          ...prev,
                          dropOffFee: Number(e.target.value),
                        }))
                      }
                      placeholder="0"
                      className="rounded-xl border-slate-100 bg-slate-50 h-11"
                    />
                  </div>
                </div>
                <Button
                  type="button"
                  onClick={addLocation}
                  className="rounded-xl h-11 w-full border-indigo-100 text-indigo-600 font-black text-[10px] uppercase tracking-widest bg-indigo-50/30 hover:bg-indigo-50"
                  variant="outline"
                >
                  <Plus className="w-4 h-4 mr-2" /> Add Location Point
                </Button>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50 mt-4">
                {formData.pickupDropoffLocations?.map((loc, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 space-y-1.5">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">
                          Location Name
                        </label>
                        <Input
                          value={loc.name}
                          onChange={(e) =>
                            updateLocation(idx, { name: e.target.value })
                          }
                          placeholder="Location name"
                          className="h-10 rounded-xl border-slate-100 bg-slate-50 text-xs font-bold focus:bg-white"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLocation(idx)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-400 hover:text-rose-600 transition-all self-end"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">
                          Pickup Fee
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                            Rs
                          </span>
                          <Input
                            type="number"
                            value={loc.pickUpFee}
                            onChange={(e) =>
                              updateLocation(idx, {
                                pickUpFee: Number(e.target.value || 0),
                              })
                            }
                            className="h-10 pl-8 rounded-xl border-slate-100 bg-slate-50 text-xs focus:bg-white"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">
                          Dropoff Fee
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                            Rs
                          </span>
                          <Input
                            type="number"
                            value={loc.dropOffFee}
                            onChange={(e) =>
                              updateLocation(idx, {
                                dropOffFee: Number(e.target.value || 0),
                              })
                            }
                            className="h-10 pl-8 rounded-xl border-slate-100 bg-slate-50 text-xs focus:bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-8 border-t border-slate-100">
        <Button
          type="button"
          variant="outline"
          className="rounded-2xl h-12 px-8 font-black text-xs tracking-widest uppercase"
          onClick={() => window.history.back()}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
          className="rounded-2xl h-12 px-12 font-black text-xs tracking-widest uppercase shadow-lg shadow-indigo-100"
        >
          {loading ? "Saving..." : initialData ? "Update Car" : "Create Car"}
        </Button>
      </div>
    </form>
  );
}
