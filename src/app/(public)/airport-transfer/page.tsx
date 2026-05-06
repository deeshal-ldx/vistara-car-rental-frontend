"use client";

import { useSearchParams } from "next/navigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { Car, fetchCars } from "@/lib/carService";
import {
  BookingDetails,
  createBooking,
  CreateBookingPayload,
} from "@/lib/bookingService";
import {
  createMobiPaidPayment,
  CreateMobiPaidPaymentResponse,
} from "@/lib/paymentService";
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
import AirportTransferForm from "@/components/Bookings/AirportTransferForm";
import SignUpModal from "@/components/Auth/SignUpModal";
import { ChevronLeft, ArrowRight } from "lucide-react";
import { useEffect } from "react";

const TRANSFER_STEPS = [
  { id: 1, name: "Transfer Details" },
  { id: 2, name: "Payment & Confirmation" },
];

export default function AirportTransferPage() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  // Airport Transfer Specific States
  const [transferType, setTransferType] = useState<"one_way" | "two_way">(
    "one_way",
  );
  const [numberOfTravelers, setNumberOfTravelers] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [pickupLocation, setPickupLocation] = useState(
    "International Airport SSR",
  );
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [flightNumber, setFlightNumber] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");

  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [paymentIntent, setPaymentIntent] =
    useState<CreateMobiPaidPaymentResponse | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [user, setUser] = useState<{ role: string; name: string } | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("car_rental_user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Queries
  const { data: cars } = useQuery<Car[]>({
    queryKey: ["cars", { supportsTransfer: true }],
    queryFn: () => fetchCars({ supportsTransfer: true }),
  });

  // Mutations
  const bookingMutation = useMutation({
    mutationFn: (payload: CreateBookingPayload) => createBooking(payload),
  });
  const paymentIntentMutation = useMutation({
    mutationFn: createMobiPaidPayment,
  });

  // Handlers
  const handleBookingFromForm = async () => {
    if (
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !pickupLocation ||
      !dropoffLocation ||
      !startDate ||
      !pickupTime
    ) {
      setBookingError("Please fill in all required transfer details.");
      return;
    }
    if (transferType === "two_way" && (!returnDate || !returnTime)) {
      setBookingError("Please fill in return journey details.");
      return;
    }

    if (!cars || cars.length === 0) {
      setBookingError(
        "No vehicles available for airport transfer at the moment.",
      );
      return;
    }

    if (!user) {
      setShowSignUpModal(true);
      return;
    }

    setBookingError(null);
    setIsCreating(true);

    const car = cars[0];
    setSelectedCar(car);

    const driverName = user.name || customerName;
    const nameParts = driverName.trim().split(" ");
    const driverDetails: any = {
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" ") || "",
      name: driverName,
      licenseNumber: "N/A",
      phone: customerPhone,
      email: customerEmail,
      ageGroup: "18-29" as const,
      age: 25,
      country: "Mauritius",
    };

    const payload: CreateBookingPayload = {
      carId: car._id,
      startDate: `${startDate}T${pickupTime}:00`,
      endDate:
        transferType === "two_way"
          ? returnDate
            ? `${returnDate}T${returnTime}:00`
            : `${startDate}T${pickupTime}:00`
          : `${startDate}T${pickupTime}:00`,
      paymentMethod: "mobipaid",
      driverDetails,
      pickupLocation,
      dropoffLocation,
      bookingType: "airport_transfer",
      airportTransferDetails: {
        transferType,
        numberOfTravelers,
        customerName: user.name || customerName,
        customerEmail: customerEmail,
        customerPhone,
        flightNumber,
        pickupTime,
        returnDate: returnDate ? new Date(returnDate).toISOString() : undefined,
        returnTime,
        additionalInfo,
      },
      extraServices: [],
    };

    try {
      const createdBooking = await bookingMutation.mutateAsync(payload);
      setBooking(createdBooking);

      const intent = await paymentIntentMutation.mutateAsync({
        bookingId: createdBooking._id,
      });
      setPaymentIntent(intent);

      setActiveStep(2);
    } catch (err: any) {
      setBookingError(
        err.response?.data?.message || "Could not create booking. Try again.",
      );
    } finally {
      setIsCreating(false);
    }
  };

  const handleSignUpSuccess = () => {
    const userData = localStorage.getItem("car_rental_user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      // Wait a bit for state to update or just use parsedUser directly
      setTimeout(() => {
        handleBookingFromForm();
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="relative h-[40vh] w-full overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-slate-900/90 z-10" />
        {/* <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f?auto=format&fit=crop&q=80&w=2000"
          className="h-full w-full object-cover opacity-50"
          alt="Airport"
        /> */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            {activeStep === 1 ? "Airport Transfers" : "Safe Travels!"}
          </h1>
          {/* <p className="mt-4 text-xs font-black text-blue-400 uppercase tracking-[0.3em]">
            SSR International Airport Premium Transfers
          </p> */}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-20 -mt-16 mb-16 relative z-30">
        <div className="flex flex-col gap-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50">
            <div className="border-b border-slate-100 bg-slate-50/50 px-8 py-4">
              <BookingTabs
                activeStep={activeStep}
                onChangeStep={setActiveStep}
                steps={TRANSFER_STEPS}
              />
            </div>

            <div className="p-8">
              {activeStep === 1 && (
                <div className="space-y-8">
                  <AirportTransferForm
                    transferType={transferType}
                    setTransferType={setTransferType}
                    numberOfTravelers={numberOfTravelers}
                    setNumberOfTravelers={setNumberOfTravelers}
                    customerName={customerName}
                    setCustomerName={setCustomerName}
                    customerEmail={customerEmail}
                    setCustomerEmail={setCustomerEmail}
                    customerPhone={customerPhone}
                    setCustomerPhone={setCustomerPhone}
                    pickupLocation={pickupLocation}
                    setPickupLocation={setPickupLocation}
                    dropoffLocation={dropoffLocation}
                    setDropoffLocation={setDropoffLocation}
                    startDate={startDate}
                    setStartDate={setStartDate}
                    flightNumber={flightNumber}
                    setFlightNumber={setFlightNumber}
                    pickupTime={pickupTime}
                    setPickupTime={setPickupTime}
                    returnDate={returnDate}
                    setReturnDate={setReturnDate}
                    returnTime={returnTime}
                    setReturnTime={setReturnTime}
                    additionalInfo={additionalInfo}
                    setAdditionalInfo={setAdditionalInfo}
                  />

                  {bookingError && (
                    <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                      <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-red-500 shadow-sm">
                        !
                      </div>
                      <p className="text-red-600 text-sm font-bold">
                        {bookingError}
                      </p>
                    </div>
                  )}

                  <div className="flex justify-center pt-8">
                    <button
                      onClick={handleBookingFromForm}
                      disabled={isCreating || !cars}
                      className="group relative inline-flex items-center gap-3 bg-[#1a3626] text-white px-12 py-5 rounded-2xl font-black text-sm tracking-widest hover:bg-[#1a3626] transition-all  active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isCreating ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                          PROCURING YOUR RIDE...
                        </>
                      ) : (
                        <>
                          BOOK & PROCEED TO PAYMENT
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {activeStep === 2 && booking && (
                <BookingConfirmation
                  booking={booking}
                  selectedCar={selectedCar}
                  pickupLocation={pickupLocation}
                  dropoffLocation={dropoffLocation}
                  pickupDate={startDate}
                  pickupTime={pickupTime}
                  returnDate={transferType === "two_way" ? returnDate : "N/A"}
                  returnTime={transferType === "two_way" ? returnTime : "N/A"}
                  rentalDays={1}
                  baseRental={booking.totalPrice}
                  deliveryFee={0}
                  dropoffFee={0}
                  extrasTotal={0}
                  protectionTotal={0}
                  discountAmount={0}
                  totalAmount={booking.totalPrice}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <SignUpModal
        isOpen={showSignUpModal}
        onClose={() => setShowSignUpModal(false)}
        onSuccess={handleSignUpSuccess}
      />
    </div>
  );
}
