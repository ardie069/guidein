"use client";

import { ReactNode, useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "./auth.context";

export function AdminGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated, isInitializing } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (!isInitializing && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isInitializing, isAuthenticated, router]);

  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center text-sm text-gray-500">
        Initializing session...
      </div>
    );
  }

  return <>{children}</>;
}
