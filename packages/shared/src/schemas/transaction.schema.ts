import { z } from "zod";

export const TransactionSchema = z.object({
  id: z.string(),
  date: z.string(),
  serviceType: z.enum(["porter", "guide", "ojek"]),
  vendorName: z.string(),
  items: z.array(
    z.object({
      label: z.string(),
      amount: z.number(),
    })
  ),
  total: z.number(),
  status: z.enum(["pending", "paid"]),
});

export type Transaction = z.infer<typeof TransactionSchema>;
