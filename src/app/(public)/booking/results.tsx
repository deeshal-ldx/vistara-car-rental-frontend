"use client";

import { useSearchParams } from "next/navigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { differenceInCalendarDays } from "date-fns";
import { Car, fetchCarById, fetchCars } from "@/lib/carService";
import {
  BookingDetails,
  createBooking,
  CreateBookingPayload,
} from "@/lib/bookingService";
import {
  createMobiPaidPayment,
  CreateMobiPaidPaymentResponse,
} from "@/lib/paymentService";
import { applyPromoCode, ApplyPromoResponse } from "@/lib/promoService";
import { ExtraService, fetchExtraServices } from "@/lib/extrasService";
import {
  fetchProtectionPlans,
  ProtectionPlan,
} from "@/lib/protectionPlanService";
import BookingTabs from "@/components/Bookings/BookingTabs";
import VehicleList from "@/components/Bookings/VehicleList";
import AddOptions from "@/components/Bookings/AddOptions";
import DriverDetails from "@/components/Bookings/DriverDetails";
import BookingConfirmation from "@/components/Bookings/BookingConfirmation";
import {
  ArrowLeft,
  ChevronLeft,
  Car as CarIcon,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function BookingResultsContent() {
  const searchParams = useSearchParams();

  const pickupLocation = searchParams.get("pickupLocation") || "";
  const dropoffLocation = searchParams.get("dropoffLocation") || "";
  const pickupDate = searchParams.get("pickupDate") || "";
  const pickupTime = searchParams.get("pickupTime") || "";
  const returnDate = searchParams.get("returnDate") || "";
  const returnTime = searchParams.get("returnTime") || "";
  const startDateParam =
    searchParams.get("startDate") ||
    (pickupDate && pickupTime ? `${pickupDate}T${pickupTime}:00` : "");
  const endDateParam =
    searchParams.get("endDate") ||
    (returnDate && returnTime ? `${returnDate}T${returnTime}:00` : "");
  const carIdParam = searchParams.get("carId");

  const [minPrice, setMinPrice] = useState<number | undefined>(500);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(10000);
  const [transmission, setTransmission] = useState<string | undefined>(
    undefined,
  );
  const [fuelType, setFuelType] = useState<string | undefined>(undefined);
  const [seats, setSeats] = useState<number | undefined>(undefined);
  const [mileage, setMileage] = useState<string | undefined>(undefined);
  const [fuelPolicy, setFuelPolicy] = useState<string | undefined>(undefined);

  const {
    data: cars,
    isLoading: carsLoading,
    isError: carsError,
  } = useQuery<Car[]>({
    queryKey: [
      "cars",
      {
        pickupLocation,
        dropoffLocation,

        startDate: startDateParam,
        endDate: endDateParam,
        minPrice,
        maxPrice,
        transmission,
        fuelType,
        seats,
        mileage,
        fuelPolicy,
      },
    ],
    queryFn: () =>
      fetchCars({
        pickupLocation,
        dropoffLocation,
        startDate: startDateParam || undefined,
        endDate: endDateParam || undefined,
        minPrice,
        maxPrice,
        transmission,
        fuelType,
        seats,
        mileage,
        fuelPolicy,
      }),
  });

  const directCarQuery = useQuery<Car>({
    queryKey: ["car", carIdParam],
    queryFn: () => fetchCarById(carIdParam!),
    enabled: Boolean(carIdParam),
  });

  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedCar, setSelectedCar] = useState<any | null>(null);
  const [selectedExtras, setSelectedExtras] = useState<Record<string, number>>(
    {},
  );
  const [selectedProtectionPlan, setSelectedProtectionPlan] =
    useState<ProtectionPlan | null>(null);
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discountAmount: number;
  } | null>(null);
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [paymentIntent, setPaymentIntent] =
    useState<CreateMobiPaidPaymentResponse | null>(null);

  // Load car from URL even when date filters exclude it from the list
  useEffect(() => {
    if (!carIdParam || selectedCar) return;

    const carFromList = cars?.find((c) => c._id === carIdParam);
    const car = carFromList || directCarQuery.data;
    if (!car) return;

    setSelectedCar(car);
    if (activeStep === 1) {
      setActiveStep(2);
    }
  }, [carIdParam, cars, directCarQuery.data, selectedCar, activeStep]);

  const carUnavailableForDates = Boolean(
    carIdParam &&
      selectedCar &&
      cars &&
      !carsLoading &&
      !cars.some((c) => c._id === carIdParam),
  );

  // Driver States
  const [driverTitle, setDriverTitle] = useState<"Mr." | "Ms." | "Mrs.">("Mr.");
  const [driverFirstName, setDriverFirstName] = useState("");
  const [driverLastName, setDriverLastName] = useState("");
  const [driverEmail, setDriverEmail] = useState("");
  const [driverPhone, setDriverPhone] = useState("");
  const [driverLicense, setDriverLicense] = useState("");
  const [driverAgeGroup, setDriverAgeGroup] = useState<
    "18-29" | "30-69" | "70+"
  >("30-69");
  const [driverCountry, setDriverCountry] = useState("");
  const [paymentMode, setPaymentMode] = useState<"mobipaid" | "cash">(
    "mobipaid",
  );
  const [bookingError, setBookingError] = useState<string | null>(null);

  const extrasQuery = useQuery<ExtraService[]>({
    queryKey: ["extra-services"],
    queryFn: fetchExtraServices,
    enabled: activeStep >= 2,
  });
  const extras = extrasQuery.data || [];

  const protectionPlansQuery = useQuery<ProtectionPlan[]>({
    queryKey: ["protection-plans"],
    queryFn: fetchProtectionPlans,
    enabled: activeStep >= 2,
  });
  const protectionPlans = protectionPlansQuery.data || [];

  // --- Calculations ---
  const hasSearch =
    Boolean(pickupLocation) &&
    Boolean(pickupDate) &&
    Boolean(pickupTime) &&
    Boolean(returnDate) &&
    Boolean(returnTime);
  let rentalDays = 1;
  if (startDateParam && endDateParam) {
    const start = new Date(startDateParam);
    const end = new Date(endDateParam);
    const diff = differenceInCalendarDays(end, start);
    rentalDays = Math.max(diff, 1);
  }
  const baseRental = selectedCar ? selectedCar.pricePerDay * rentalDays : 0;
  const normalizedPickupLocation = pickupLocation.trim().toLowerCase();
  const normalizedDropoffLocation = (dropoffLocation || pickupLocation)
    .trim()
    .toLowerCase();

  const pickupLocationConfig = selectedCar?.pickupDropoffLocations?.find(
    (loc: { name: string }) =>
      loc.name.trim().toLowerCase() === normalizedPickupLocation,
  );
  const dropoffLocationConfig = selectedCar?.pickupDropoffLocations?.find(
    (loc: { name: string }) =>
      loc.name.trim().toLowerCase() === normalizedDropoffLocation,
  );

  const deliveryFee =
    selectedCar && pickupLocationConfig ? pickupLocationConfig.pickUpFee : 0;
  const dropoffFee =
    selectedCar && dropoffLocationConfig ? dropoffLocationConfig.dropOffFee : 0;
  const extrasTotal = extras.reduce((sum, extra) => {
    const qty = selectedExtras[extra._id] || 0;
    if (qty === 0) return sum;
    const priceBase =
      extra.type === "per_day" ? extra.price * rentalDays : extra.price;
    return sum + priceBase * qty;
  }, 0);

  const protectionTotal = selectedProtectionPlan
    ? selectedProtectionPlan.type === "per_day"
      ? selectedProtectionPlan.price * rentalDays
      : selectedProtectionPlan.price
    : 0;

  const subtotal =
    baseRental + deliveryFee + dropoffFee + extrasTotal + protectionTotal;
  const discountAmount = appliedPromo?.discountAmount || 0;
  const totalAmount = Math.max(subtotal - discountAmount, 0);

  // --- Mutations (Keep unchanged) ---
  const bookingMutation = useMutation({
    mutationFn: (payload: CreateBookingPayload) => createBooking(payload),
  });
  const paymentIntentMutation = useMutation({
    mutationFn: createMobiPaidPayment,
  });

  const isConfirmingBooking =
    bookingMutation.isPending || paymentIntentMutation.isPending;

  const { mutateAsync: applyPromo } = useMutation({
    mutationFn: (code: string) => applyPromoCode(code, subtotal),
  });

  const handleApplyPromo = async (code: string) => {
    try {
      const res: ApplyPromoResponse = await applyPromo(code);
      setAppliedPromo({ code: res.code, discountAmount: res.discountAmount });
      return { success: true };
    } catch (err: any) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to apply promo",
      };
    }
  };

  const handleRemovePromo = () => setAppliedPromo(null);

  const getBackAction = () => {
    switch (activeStep) {
      case 2:
        return { label: "Back to Vehicles", action: () => setActiveStep(1) };
      case 3:
        return {
          label: "Back to Extra Options",
          action: () => setActiveStep(2),
        };
      default:
        return null;
    }
  };
  const backBtn = getBackAction();

  // --- Handlers ---
  const handleSelectCar = (car: Car) => {
    setSelectedCar(car);
    setActiveStep(2);
  };
  const handleExtraChange = (extraId: string, delta: number) => {
    setSelectedExtras((prev) => {
      const current = prev[extraId] || 0;
      return { ...prev, [extraId]: Math.max(current + delta, 0) };
    });
  };
  const handleBackToVehicles = () => setActiveStep(1);
  const handleContinueToDriverDetails = () => setActiveStep(3);

  const handleChangeStep = (step: number) => {
    if (step > 1 && !selectedCar) {
      setBookingError(
        directCarQuery.isLoading
          ? "Loading vehicle details…"
          : "Please select a vehicle before continuing.",
      );
      return;
    }
    if (step === 4 && !booking) return;
    setBookingError(null);
    setActiveStep(step as 1 | 2 | 3 | 4);
  };

  const handleCreateBookingAndContinue = async () => {
    if (!selectedCar) {
      setBookingError("Vehicle data is missing. Go back and select a car.");
      return;
    }
    if (!startDateParam || !endDateParam) {
      setBookingError("Pickup and return dates are required.");
      return;
    }
    setBookingError(null);
    const age =
      driverAgeGroup === "18-29" ? 24 : driverAgeGroup === "30-69" ? 45 : 70;
    const driverDetails: any = {
      firstName: driverFirstName,
      lastName: driverLastName,
      name: `${driverFirstName} ${driverLastName}`.trim() || "Guest driver",
      licenseNumber: driverLicense || "N/A",
      phone: driverPhone,
      email: driverEmail,
      ageGroup: driverAgeGroup,
      age,
      country: driverCountry,
    };
    const extrasPayload = Object.entries(selectedExtras)
      .filter(([, q]) => q > 0)
      .map(([serviceId, quantity]) => ({ serviceId, quantity }));
    const effectiveDropoffLocation = dropoffLocation || pickupLocation || "";
    const payload: CreateBookingPayload = {
      carId: selectedCar._id,
      startDate: startDateParam,
      endDate: endDateParam,
      paymentMethod: paymentMode === "mobipaid" ? "mobipaid" : "cash",
      driverDetails,
      pickupLocation: pickupLocation || "",
      dropoffLocation: effectiveDropoffLocation,
      pickupDropoffFees:
        deliveryFee > 0 || dropoffFee > 0
          ? {
              pickupLocation: pickupLocation || "",
              dropoffLocation: effectiveDropoffLocation,
              pickUpFee: deliveryFee,
              dropOffFee: dropoffFee,
              total: deliveryFee + dropoffFee,
            }
          : undefined,
      extraServices: extrasPayload,
      protectionPlanId: selectedProtectionPlan?._id,
      promoCode: appliedPromo?.code,
    };
    try {
      const createdBooking = await bookingMutation.mutateAsync(payload);
      setBooking(createdBooking);
      if (paymentMode === "mobipaid") {
        const intent = await paymentIntentMutation.mutateAsync({
          bookingId: createdBooking._id,
        });
        setPaymentIntent(intent);
      } else {
        setPaymentIntent(null);
      }
      setActiveStep(4);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Could not create booking. Try again.";
      setBookingError(msg);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Dynamic Hero Section */}
      <div className="relative h-[35vh] w-full overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-slate-900/90 z-10" />
        <img
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000"
          className="h-full w-full object-cover opacity-50"
          alt="Banner"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          {/* <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-200 mb-4 border border-white/10">
            <Sparkles className="w-3.5 h-3.5" /> Secure Booking Process
          </div> */}
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            {activeStep === 1 && "Choose Your Perfect Ride"}
            {activeStep === 2 && "Personalize Your Trip"}
            {activeStep === 3 && "Driver Information"}
            {activeStep === 4 && "Booking Confirmed!"}
          </h1>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-6xl px-4 pb-20 -mt-24 relative z-30">
        <div className="flex flex-col gap-6">
          {/* Dynamic Top Navigation Bar */}
          <div className="flex items-center justify-between min-h-[40px]">
            {backBtn ? (
              <button
                onClick={backBtn.action}
                className="group flex items-center gap-2 text-sm font-bold text-white transition-all hover:text-indigo-200"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-all group-hover:bg-indigo-600">
                  <ChevronLeft className="h-5 w-5" />
                </div>
                {backBtn.label}
              </button>
            ) : (
              <div />
            )}

            {/* <div className="hidden md:flex items-center gap-6 text-[11px] font-black uppercase tracking-tighter text-white/60">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Secure Payment
              </span>
              <span className="flex items-center gap-2">
                <CarIcon className="w-4 h-4" /> Instant Confirmation
              </span>
            </div> */}
          </div>

          {/* Main Card */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50">
            {/* Steps Progress Wrapper */}
            <div className="border-b border-slate-100 bg-slate-50/50 px-4 md:px-8 py-4">
              <BookingTabs
                activeStep={activeStep}
                onChangeStep={handleChangeStep}
              />
            </div>

            {/* Component Body */}
            <div className="p-4 md:p-8">
              {activeStep === 1 && (
                <VehicleList
                  cars={cars}
                  isLoading={carsLoading}
                  isError={carsError}
                  pickupLocation={pickupLocation}
                  dropoffLocation={dropoffLocation}
                  pickupDate={pickupDate}
                  pickupTime={pickupTime}
                  returnDate={returnDate}
                  returnTime={returnTime}
                  hasSearch={hasSearch}
                  minPrice={minPrice}
                  maxPrice={maxPrice}
                  transmission={transmission}
                  fuelType={fuelType}
                  seats={seats}
                  mileage={mileage}
                  fuelPolicy={fuelPolicy}
                  onApplyFilters={({
                    minPrice: nextMin,
                    maxPrice: nextMax,
                    transmission: nextTransmission,
                    fuelType: nextFuelType,
                    seats: nextSeats,
                    mileage: nextMileage,
                    fuelPolicy: nextFuelPolicy,
                  }) => {
                    setMinPrice(nextMin);
                    setMaxPrice(nextMax);
                    setTransmission(nextTransmission);
                    setFuelType(nextFuelType);
                    setSeats(nextSeats);
                    setMileage(nextMileage);
                    setFuelPolicy(nextFuelPolicy);
                  }}
                  onSelectCar={handleSelectCar}
                />
              )}

              {activeStep === 2 && (
                <AddOptions
                  selectedCar={selectedCar}
                  extras={extras}
                  selectedExtras={selectedExtras}
                  protectionPlans={protectionPlans}
                  selectedProtectionPlan={selectedProtectionPlan}
                  rentalDays={rentalDays}
                  baseRental={baseRental}
                  deliveryFee={deliveryFee}
                  dropoffFee={dropoffFee}
                  extrasTotal={extrasTotal}
                  protectionTotal={protectionTotal}
                  totalAmount={totalAmount}
                  pickupLocation={pickupLocation}
                  dropoffLocation={dropoffLocation}
                  pickupDate={pickupDate}
                  pickupTime={pickupTime}
                  returnDate={returnDate}
                  returnTime={returnTime}
                  isLoadingExtras={
                    extrasQuery.isLoading || protectionPlansQuery.isLoading
                  }
                  extrasError={
                    extrasQuery.isError || protectionPlansQuery.isError
                  }
                  onExtraChange={handleExtraChange}
                  onProtectionPlanChange={setSelectedProtectionPlan}
                  onBack={handleBackToVehicles}
                  onContinue={handleContinueToDriverDetails}
                />
              )}

              {activeStep === 3 && carUnavailableForDates && (
                <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
                  This car may already be booked for your selected dates. You
                  can still confirm below, or go back and choose different dates
                  / another vehicle.
                </div>
              )}

              {activeStep === 3 && (
                <DriverDetails
                  driverTitle={driverTitle}
                  setDriverTitle={setDriverTitle}
                  driverFirstName={driverFirstName}
                  setDriverFirstName={setDriverFirstName}
                  driverLastName={driverLastName}
                  setDriverLastName={setDriverLastName}
                  driverEmail={driverEmail}
                  setDriverEmail={setDriverEmail}
                  driverPhone={driverPhone}
                  setDriverPhone={setDriverPhone}
                  driverLicense={driverLicense}
                  setDriverLicense={setDriverLicense}
                  driverAgeGroup={driverAgeGroup}
                  setDriverAgeGroup={setDriverAgeGroup}
                  driverCountry={driverCountry}
                  setDriverCountry={setDriverCountry}
                  paymentMode={paymentMode}
                  setPaymentMode={setPaymentMode}
                  bookingError={bookingError}
                  appliedPromo={appliedPromo}
                  subtotal={subtotal}
                  discountAmount={discountAmount}
                  totalAmount={totalAmount}
                  extrasTotal={extrasTotal}
                  protectionTotal={protectionTotal}
                  baseRental={baseRental}
                  deliveryFee={deliveryFee}
                  dropoffFee={dropoffFee}
                  onApplyPromo={handleApplyPromo}
                  onRemovePromo={handleRemovePromo}
                  selectedCar={selectedCar}
                  rentalDays={rentalDays}
                  pickupLocation={pickupLocation}
                  dropoffLocation={dropoffLocation}
                  pickupDate={pickupDate}
                  returnDate={returnDate}
                  onBack={() => setActiveStep(2)}
                  onContinue={handleCreateBookingAndContinue}
                  isConfirmingBooking={isConfirmingBooking}
                />
              )}

              {activeStep === 4 && booking && (
                <BookingConfirmation
                  booking={booking}
                  selectedCar={selectedCar}
                  pickupLocation={pickupLocation}
                  dropoffLocation={dropoffLocation}
                  pickupDate={pickupDate}
                  pickupTime={pickupTime}
                  returnDate={returnDate}
                  returnTime={returnTime}
                  rentalDays={rentalDays}
                  baseRental={baseRental}
                  deliveryFee={deliveryFee}
                  dropoffFee={dropoffFee}
                  extrasTotal={extrasTotal}
                  protectionTotal={protectionTotal}
                  discountAmount={discountAmount}
                  totalAmount={totalAmount}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
