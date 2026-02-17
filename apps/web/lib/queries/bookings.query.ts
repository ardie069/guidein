import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../services/booking.service";

export function useBookings() {
  return useQuery({
    queryKey: ["bookings"],
    queryFn: getBookings,
  });
}
