import { BookingSchema } from "@guidein/shared"
import { mockBookings } from "../api/mock";

export async function getBookings() {
  return BookingSchema.array().parse(mockBookings);
}
