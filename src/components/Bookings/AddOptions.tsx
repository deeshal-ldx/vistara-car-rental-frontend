"use client";

import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Info,
  Car,
  Calendar,
  MapPin,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default function AddOptions({
  selectedCar,
  extras,
  selectedExtras,
  protectionPlans,
  selectedProtectionPlan,
  rentalDays,
  baseRental,
  deliveryFee,
  dropoffFee,
  extrasTotal,
  protectionTotal,
  totalAmount,
  pickupLocation,
  dropoffLocation,
  pickupDate,
  pickupTime,
  returnDate,
  returnTime,
  isLoadingExtras,
  extrasError,
  onExtraChange,
  onProtectionPlanChange,
  onBack,
  onContinue,
}: any) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_350px] items-start">
      {/* LEFT COLUMN - Selection */}
      <div className="space-y-6">
        {/* Travel Together banner */}
        {/* <div className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5">
          <div className="relative z-10 flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-200">
              <Plus className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900">
                Travel Together, Drive Together – It's Free!
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Add an extra driver at no cost in the next step. Perfect for
                long trips and sharing the adventure.
              </p>
            </div>
          </div>
          
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-indigo-500/5" />
        </div> */}

        {/* Protection Plans section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Choose your protection plan
              </h3>
              <p className="text-sm text-slate-500">
                Drive with peace of mind by selecting a coverage that fits your
                needs.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {protectionPlans?.map((plan: any) => {
              const isSelected = selectedProtectionPlan?._id === plan._id;
              return (
                <button
                  type="button"
                  key={plan._id}
                  onClick={() =>
                    onProtectionPlanChange(isSelected ? null : plan)
                  }
                  className={`group relative flex flex-col justify-between text-left rounded-2xl border p-5 transition-all duration-200 ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600 shadow-md shadow-indigo-100"
                      : "border-slate-100 bg-slate-50/60 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div className="mb-4 space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-black text-slate-900 uppercase tracking-tight text-sm">
                          {plan.name}
                        </p>
                        <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                          {plan.type === "per_day"
                            ? "Daily coverage"
                            : "Trip coverage"}
                        </p>
                      </div>
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                          isSelected
                            ? "border-indigo-600 bg-indigo-50"
                            : "border-slate-300 bg-white"
                        }`}
                        aria-hidden="true"
                      >
                        <div
                          className={`h-2.5 w-2.5 rounded-full transition-colors ${
                            isSelected ? "bg-indigo-600" : "bg-transparent"
                          }`}
                        />
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      {plan.description}
                    </p>
                  </div>

                  <div className="flex items-end justify-between border-t border-slate-100/60 pt-4">
                    <div className="text-left">
                      <p className="text-lg font-black text-slate-900">
                        Rs {plan.price.toFixed(2)}
                      </p>
                      <p className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">
                        {plan.type === "per_day" ? "per day" : "fixed price"}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Extras section */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Enhance your trip
              </h3>
              <p className="text-sm text-slate-500">
                Select the optional extras you need for a comfortable journey.
              </p>
            </div>
            {isLoadingExtras && (
              <span className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <div className="h-2 w-2 animate-pulse rounded-full bg-slate-400" />{" "}
                Updating...
              </span>
            )}
          </div>

          {extrasError && (
            <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              <Info className="h-4 w-4" /> Could not load extra services.
            </div>
          )}

          {!isLoadingExtras && !extrasError && extras.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center">
              <p className="text-sm text-slate-500">
                No extra services available for this booking.
              </p>
            </div>
          )}

          {!isLoadingExtras && extras.length > 0 && (
            <div className="grid gap-4">
              {extras.map((extra: any) => {
                const quantity = selectedExtras[extra._id] || 0;
                const isSelected = quantity > 0;

                return (
                  <div
                    key={extra._id}
                    className={`group flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-2xl border p-5 gap-4 transition-all duration-200 ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/30 ring-1 ring-indigo-600"
                        : "border-slate-100 bg-slate-50/50 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <div className="flex-1 w-full sm:pr-4">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-slate-900">{extra.name}</p>
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {extra.description}
                      </p>
                      {extra.maxPrice && (
                        <p className="mt-2 inline-block rounded bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border border-slate-100">
                          Capped at Rs {extra.maxPrice.toFixed(2)}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3">
                      <div className="text-left sm:text-right">
                        <p className="text-lg font-black text-slate-900">
                          Rs {extra.price.toFixed(2)}
                        </p>
                        <p className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">
                          {extra.type === "per_day" ? "per day" : "fixed price"}
                        </p>
                      </div>

                      <div className="flex h-10 items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-2 shadow-sm min-w-[120px]">
                        <button
                          type="button"
                          onClick={() => onExtraChange(extra._id, -1)}
                          disabled={quantity === 0}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 disabled:opacity-30"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[1rem] text-center text-sm font-black text-slate-900">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onExtraChange(extra._id, 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white transition hover:bg-indigo-600"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN - Sticky Summary */}
      <aside className="space-y-6 lg:sticky lg:top-8">
        {/* Booking Details */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-slate-50 px-5 py-3 border-b border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" /> Your Reservation
            </h3>
          </div>

          <div className="p-5">
            {selectedCar ? (
              <>
                <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={
                        selectedCar.featuredImage ||
                        selectedCar.images?.[0] ||
                        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=200"
                      }
                      alt={selectedCar.carModel}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900 leading-tight">
                      {selectedCar.make} {selectedCar.carModel}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 flex items-center gap-1">
                      <Car className="h-3 w-3" /> {selectedCar.type}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <MapPin className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
                        Pickup & Return
                      </p>
                      <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                        {pickupLocation}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Calendar className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
                        Duration
                      </p>
                      <p className="text-xs font-semibold text-slate-800">
                        {rentalDays} {rentalDays === 1 ? "Day" : "Days"}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {pickupDate} — {returnDate}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-500">No car selected.</p>
            )}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">
            Price Breakdown
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Base Rental Rate</span>
              <span className="text-sm font-bold text-slate-900">
                Rs {baseRental.toFixed(2)}
              </span>
            </div>

            {deliveryFee > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Pick-up Fee</span>
                <span className="text-sm font-bold text-slate-900">
                  Rs {deliveryFee.toFixed(2)}
                </span>
              </div>
            )}
            {dropoffFee > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Drop-off Fee</span>
                <span className="text-sm font-bold text-slate-900">
                  Rs {dropoffFee.toFixed(2)}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Selected Extras</span>
              <span className="text-sm font-bold text-indigo-600">
                +Rs {extrasTotal.toFixed(2)}
              </span>
            </div>

            {selectedProtectionPlan && (
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm text-slate-600">
                    Insurance ({selectedProtectionPlan.name})
                  </span>
                </div>
                <span className="text-sm font-bold text-indigo-600">
                  +Rs {protectionTotal.toFixed(2)}
                </span>
              </div>
            )}

            <div className="mt-4 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-base font-black text-slate-900">
                  Total Amount
                </span>
                <div className="text-right">
                  <span className="text-2xl font-black text-slate-900">
                    Rs {totalAmount.toFixed(2)}
                  </span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                    Included VAT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onContinue}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-10 py-4 text-sm font-bold text-white transition-all hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-95"
          >
            Continue <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </aside>
    </div>
  );
}
