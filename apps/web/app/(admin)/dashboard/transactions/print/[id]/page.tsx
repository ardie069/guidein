"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import TransactionsPrintView from "@/components/admin/transactions/TransactionsPrintView";
import { useTransactions } from "@/lib/queries/transactions.query";

export default function TransactionPrintPage() {
  const { id } = useParams<{ id: string }>();
  const { data: transactions, isLoading } = useTransactions(id);
  const transaction = transactions?.find((t) => t.id === id);

  useEffect(() => {
    if (!isLoading && transaction) {
      setTimeout(() => {
        window.print();
      }, 300);
    }
  }, [isLoading, transaction]);

  if (isLoading || !transaction) {
    return <div className="p-10 text-sm">Preparing document…</div>;
  }

  return (
    <div id="print-root" className="min-h-screen bg-white">
      <TransactionsPrintView transaction={transaction} />
    </div>
  );
}
