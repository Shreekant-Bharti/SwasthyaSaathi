import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "@/hooks/use-auth";
import { AppStateProvider } from "@/hooks/use-app-state";
import { AppShell } from "@/components/AppShell";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { PublicOnlyRoute } from "@/components/PublicOnlyRoute";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Dashboard from "@/pages/Dashboard";
import HealthAssistant from "@/pages/HealthAssistant";
import EmergencySafety from "@/pages/EmergencySafety";
import Profile from "@/pages/Profile";
import DailyHealthTips from "@/pages/DailyHealthTips";
import HealthAwareness from "@/pages/HealthAwareness";
import PublicTips from "@/pages/PublicTips";
import PublicAwareness from "@/pages/PublicAwareness";
import LanguageToggle from "@/pages/LanguageToggle";
import PrivacyNotice from "@/pages/PrivacyNotice";
import { AppErrorBoundary } from "@/components/AppErrorBoundary";
import { ThemeProvider } from "@/components/ThemeProvider";
import NearbyHelp from "@/pages/NearbyHelp";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppStateProvider>
            <AuthProvider>
              <AppErrorBoundary>
                <Routes>
                  <Route element={<AppShell />}>
                    <Route path="/" element={<Index />} />

                    <Route path="/public-tips" element={<PublicTips />} />
                    <Route path="/public-awareness" element={<PublicAwareness />} />
                    <Route
                      path="/login"
                      element={
                        <PublicOnlyRoute>
                          <Login />
                        </PublicOnlyRoute>
                      }
                    />
                    <Route
                      path="/signup"
                      element={
                        <PublicOnlyRoute>
                          <Signup />
                        </PublicOnlyRoute>
                      }
                    />

                    <Route
                      path="/dashboard"
                      element={
                        <ProtectedRoute>
                          <Dashboard />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/assistant"
                      element={
                        <ProtectedRoute>
                          <HealthAssistant />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/emergency"
                      element={
                        <ProtectedRoute>
                          <EmergencySafety />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/profile"
                      element={
                        <ProtectedRoute>
                          <Profile />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/tips"
                      element={
                        <ProtectedRoute>
                          <DailyHealthTips />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/awareness"
                      element={
                        <ProtectedRoute>
                          <HealthAwareness />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/nearby-help"
                      element={
                        <ProtectedRoute>
                          <NearbyHelp />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/language"
                      element={
                        <ProtectedRoute>
                          <LanguageToggle />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/privacy"
                      element={
                        <ProtectedRoute>
                          <PrivacyNotice />
                        </ProtectedRoute>
                      }
                    />

                    <Route path="/home" element={<Navigate to="/" replace />} />
                    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Routes>
              </AppErrorBoundary>
            </AuthProvider>
          </AppStateProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
