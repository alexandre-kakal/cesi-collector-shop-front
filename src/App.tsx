import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { QueryProvider } from "@/providers/query-provider";

// Layouts
import { PublicLayout } from "@/components/layout/PublicLayout";
import { SellerLayout } from "@/components/layout/SellerLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { PrivateRoute } from "@/components/PrivateRoute";

// Public Pages
import { HomePage } from "@/pages/public/HomePage";
import { ListingDetailPage } from "@/pages/public/ListingDetailPage";
import { LoginPage } from "@/pages/public/LoginPage";
import { RegisterPage } from "@/pages/public/RegisterPage";

// Seller Pages
import { MyListingsPage } from "@/pages/seller/MyListingsPage";
import { CreateListingPage } from "@/pages/seller/CreateListingPage";
import { EditListingPage } from "@/pages/seller/EditListingPage";

// Admin Pages
import { ModerationDashboard } from "@/pages/admin/ModerationDashboard";
import { ModerationLogsPage } from "@/pages/admin/ModerationLogsPage";
import { CategoriesManagementPage } from "@/pages/admin/CategoriesManagementPage";
import { NotFoundPage } from "@/pages/public/NotFoundPage";

import { Role } from "@/lib/types";

function App() {
  return (
    <ErrorBoundary>
      <QueryProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/listings/:id" element={<ListingDetailPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* Seller Routes */}
            <Route element={<PrivateRoute roles={[Role.SELLER, Role.ADMIN]} />}>
              <Route element={<SellerLayout />}>
                <Route path="/seller/listings" element={<MyListingsPage />} />
                <Route
                  path="/seller/listings/new"
                  element={<CreateListingPage />}
                />
                <Route
                  path="/seller/listings/:id/edit"
                  element={<EditListingPage />}
                />
              </Route>
            </Route>

            {/* Admin Routes */}
            <Route element={<PrivateRoute roles={[Role.ADMIN]} />}>
              <Route element={<AdminLayout />}>
                <Route
                  path="/admin/moderation"
                  element={<ModerationDashboard />}
                />
                <Route
                  path="/admin/moderation/logs"
                  element={<ModerationLogsPage />}
                />
                <Route
                  path="/admin/categories"
                  element={<CategoriesManagementPage />}
                />
              </Route>
            </Route>
          </Routes>

          <Toaster />
        </BrowserRouter>
      </QueryProvider>
    </ErrorBoundary>
  );
}

export default App;
