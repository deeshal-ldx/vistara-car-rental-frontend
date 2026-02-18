import { Suspense } from "react";
import BookingResultsContent from "./results";

export default function BookingResultsPage() {
  return (
    <Suspense>
      <BookingResultsContent />
    </Suspense>
  );
}
