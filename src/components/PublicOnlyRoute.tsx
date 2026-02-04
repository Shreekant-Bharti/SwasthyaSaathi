import type React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";

export function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return children;
}
