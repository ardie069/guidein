import { TransactionSchema } from "@guidein/shared";
import { mockTransactions } from "../api/mock";

export async function getTransactions() {
  // sementara nanti diganti ke fetch API
  const data = mockTransactions;
  return TransactionSchema.array().parse(data);
}
