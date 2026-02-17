import z from "zod";

export const BookingCategorySchma = z.enum([
  "open_trip",
  "private_trip",
  "porter_only",
  "equipment_rental",
]);

export const BookingSchema = z.object({
  id: z.string(),
  customerName: z.string(),
  date: z.string(),
  status: z.enum(["pending", "approved", "cancelled"]),
  total: z.number(),
  category: BookingCategorySchma,
});

export type Booking = z.infer<typeof BookingSchema>;
