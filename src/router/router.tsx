import { lazy, Suspense } from "react";
import { BrowserRouter, redirect, Route, Routes } from "react-router";

import { Loading } from "@/components/Loading/Loading";
import { useAuthStore } from "@/provider/AuthProvider";
import { TanstackProvider } from "@/provider/TansTackProvider";

import PrivateRoute from "./PrivateRouter";
import PublicRouter from "./PublicRouter";

const App = lazy(() => import("../App"));
const DashboardPage = lazy(() => import("../features/Auth/pages/Auth"));
const OrderPage = lazy(() => import("../features/Auth/pages/Order/Order"));
const ThankYouPageLazy = lazy(() => import("../pages/ThankYouPage/ThankYouPage"));
const ResetPasswordLazy = lazy(() => import("../features/Steps/pages/ResetPassword/ResetPassword"));
const ControlPanelPageLazy = lazy(() => import("../features/Auth/pages/ControlPanel/ControlPanel"));
const AbandonedCartPageLazy = lazy(() => import("../features/Auth/pages/AbandonedCart"));
const BillPaymentPage = lazy(() => import("../features/Auth/pages/BillPayment/BillPaymentPage"));

const privateRouteLoader = async () => {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) {
    return redirect("/");
  }
  return null;
};

export function Router() {
  return (
    <TanstackProvider>
      <Suspense fallback={<Loading />}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<PublicRouter />}>
              <Route path="/" element={<App />} />
              <Route path="thank-you" element={<ThankYouPageLazy />} />
              <Route path="reset-password" element={<ResetPasswordLazy />} />
            </Route>

            <Route
              path="/auth"
              element={<PrivateRoute allowedRoles={["ROLE_ADMIN", "ROLE_USER"]} />}
              loader={privateRouteLoader}
            >
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="order" element={<OrderPage />} />
              <Route path="control-panel" element={<ControlPanelPageLazy />} />
              <Route path="abandoned-cart" element={<AbandonedCartPageLazy />} />
              <Route path="bill-payment" element={<BillPaymentPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Suspense>
    </TanstackProvider>
  );
}
