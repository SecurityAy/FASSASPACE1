import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { AuthProvider } from "@/hooks/useAuth";
import { Layout } from "@/components/layout/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";

const Home = lazy(() => import("@/pages/Home"));
const FacultyExecutives = lazy(() => import("@/pages/leadership/FacultyExecutives"));
const DepartmentExecutives = lazy(() => import("@/pages/leadership/DepartmentExecutives"));
const SrcRepresentatives = lazy(() => import("@/pages/leadership/SrcRepresentatives"));
const Governance = lazy(() => import("@/pages/leadership/Governance"));
const Timetable = lazy(() => import("@/pages/academics/Timetable"));
const CourseMaterials = lazy(() => import("@/pages/academics/CourseMaterials"));
const Reports = lazy(() => import("@/pages/reports/Reports"));
const ReportDetail = lazy(() => import("@/pages/reports/ReportDetail"));
const Constitution = lazy(() => import("@/pages/constitution/Constitution"));
const Contact = lazy(() => import("@/pages/Contact"));
const SignIn = lazy(() => import("@/pages/auth/SignIn"));
const SignUp = lazy(() => import("@/pages/auth/SignUp"));
const Account = lazy(() => import("@/pages/Account"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center" role="status">
                Loading page...
              </div>
            }
          >
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />

                <Route path="leadership">
                  <Route index element={<Navigate to="executives" replace />} />
                  <Route path="executives" element={<FacultyExecutives />} />
                  <Route path="departments" element={<DepartmentExecutives />} />
                  <Route path="src" element={<SrcRepresentatives />} />
                  <Route path="governance" element={<Governance />} />
                </Route>

                <Route path="academics">
                  <Route index element={<Navigate to="timetable" replace />} />
                  <Route path="timetable" element={<Timetable />} />
                  <Route path="materials" element={<CourseMaterials />} />
                </Route>

                <Route path="reports" element={<Reports />} />
                <Route path="reports/:slug" element={<ReportDetail />} />
                <Route path="constitution" element={<Constitution />} />
                <Route path="contact" element={<Contact />} />

                <Route path="sign-in" element={<SignIn />} />
                <Route path="sign-up" element={<SignUp />} />
                <Route
                  path="account"
                  element={
                    <ProtectedRoute>
                      <Account />
                    </ProtectedRoute>
                  }
                />

                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
        <Toaster position="top-center" richColors closeButton />
      </AuthProvider>
    </QueryClientProvider>
  );
}
