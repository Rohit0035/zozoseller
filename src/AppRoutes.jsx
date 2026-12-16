import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import MyAudits from "./pages/listing/MyAudits";
import CancelOrder from "./pages/order/CancelOrder";
import ReturnOrder from "./pages/order/ReturnOrder";
import CancellationsAndReturns from "./pages/order/CancellationsAndReturns";
import CustomerReturnsReduction from "./pages/order/CustomerReturnsReduction";
import ReturnsInsights from "./pages/order/ReturnsInsights";
import AddListingIndex from "./pages/listing/addlisting/AddListingIndex";
import AddListingBulkIndex from "./pages/listing/addbulklisting/AddListingBulkIndex";
import { useSelector } from "react-redux";
import EditListingIndex from "./pages/listing/editlisting/EditListingIndex";
import ChangePassword from "./pages/ChangePassword";
import FBZInventoryIndex from "./pages/inventory/FBZInventoryIndex";
import CancellationsInsights from "./pages/order/CancellationsInsights";


// cancellation
const ReasonWiseBreakupCancellation = lazy(() => import("./components/cancellationsinsights/ReasonWiseBreakupCancellation"));

// payment/report
const PaymentReport = lazy(() => import("./components/payments/Reports"));
const PaymentDetails = lazy(() => import("./pages/payment/PaymentDetails"));

// earning summary report
const EarningsSummary = lazy(() => import("./pages/earningsummary/EarningsSummary"));

// ratecard
const RateCardIndex = lazy(() => import("./pages/ratecard/RateCardIndex"));

// Paymentshedule
const PaymentScheduleIndex = lazy(() => import("./pages/paymentschedule/PaymentScheduleIndex"));

// spf
const SPFClaimsIndex = lazy(() => import("./pages/spfclaims/SPFClaimsIndex"));

// mytickets page
const MyTicketsIndex = lazy(() => import("./pages/mytickets/MyTicketsIndex"));
const ViewSupportTicket = lazy(() => import("./pages/mytickets/ViewSupportTicket"));

// serviceprovider
const ServiceProviderIndex = lazy(() => import("./pages/serviceprovider/ServiceProviderIndex"));



// Lazy loaded pages
const Dashboard = lazy(() => import("./pages/Dashboard"));
const WidgetsGeneral = lazy(() => import("./pages/WidgetsGeneral"));
const ListingIndex = lazy(() => import("./pages/listing/ListingIndex"));
const ProfileIndex = lazy(() => import("./pages/profile/ProfileIndex"));
const AddListingProduct = lazy(() =>
  import("./pages/listing/AddListingProduct")
);
const ApprovalRequests = lazy(() => import("./pages/listing/ApprovalRequests"));
const InventoryIndex = lazy(() => import("./pages/inventory/InventoryIndex"));
const WarehouseOnboarding = lazy(() =>
  import("./pages/inventory/WarehouseOnboarding")
);
// order
const ActiveOrder = lazy(() => import("./pages/order/ActiveOrders"));
const FbzOrder = lazy(() => import("./pages/order/FbzOrder"));

// payment
const SettlementDashboard = lazy(() =>
  import("./pages/payment/SettlementDashboard")
);
const PaymentIndex = lazy(() => import("./pages/payment/PaymentIndex"));
const PreviousPayments = lazy(() => import("./pages/payment/PreviousPayments"));
const Invoices = lazy(() => import("./pages/payment/Invoices"));
const InvoiceDetails = lazy(() => import("./pages/payment/InvoiceDetails"));
const Statements = lazy(() => import("./pages/payment/Statements"));
const ServiceTransactions = lazy(() =>
  import("./pages/payment/ServiceTransactions")
);
const AddServiceRequest = lazy(() =>
  import("./pages/payment/AddServiceRequest")
);
// more
const ReportCenter = lazy(() => import("./pages/payment/ReportCentre"));
const MyServices = lazy(() => import("./pages/more/MyServices"));
const PartnerServicesHelp = lazy(() =>
  import("./pages/more/PartnerServicesHelp")
);

const Login = lazy(() => import("./pages/Login"));
const OtpVerification = lazy(() => import("./pages/OtpVerification"));
const Signup = lazy(() => import("./pages/Signup"));
const SignupOtpVerification = lazy(() => import("./pages/SignupOtpVerification"));
const HomeIndex = lazy(() => import("./pages/landing-page/HomeIndex"));

const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));

// Dummy auth check
const isAuthenticated = () => useSelector(state => state.auth?.isAuthenticated) || true;

// PrivateRoute wrapper
const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

export default function AppRoutes() {
  const location = useLocation();
  const isAuthPage = ["/login", "/sign-up", "/otp", "/sign-up-otp-verification", "/forgot-password"].includes(
    location.pathname
  );

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* Public auth routes */}
        <Route path="/" element={<HomeIndex />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<OtpVerification />} />
        <Route path="/sign-up" element={<Signup />} />
        <Route path="/sign-up-otp-verification" element={<SignupOtpVerification />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Protected app routes inside layout */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              {" "}<Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/widgets"
          element={
            <PrivateRoute>
              <WidgetsGeneral />
            </PrivateRoute>
          }
        />
        <Route
          path="/listing"
          element={
            <PrivateRoute>
              <ListingIndex />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfileIndex />
            </PrivateRoute>
          }
        />
        <Route
          path="/change-password"
          element={
            <PrivateRoute>
              <ChangePassword />
            </PrivateRoute>
          }
        />

        <Route
          path="/addlisting"
          element={
            <PrivateRoute>
              <AddListingProduct />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-single-listing"
          element={
            <PrivateRoute>
              <AddListingIndex />
            </PrivateRoute>
          }
        />
        <Route
          path="/listing/edit/:id"
          element={
            <PrivateRoute>
              <EditListingIndex />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-bulk-listing"
          element={
            <PrivateRoute>
              <AddListingBulkIndex />
            </PrivateRoute>
          }
        />

        <Route
          path="/trackapprovalrequests"
          element={
            <PrivateRoute>
              <ApprovalRequests />
            </PrivateRoute>
          }
        />
        <Route
          path="/myaudits"
          element={
            <PrivateRoute>
              <MyAudits />
            </PrivateRoute>
          }
        />
        <Route
          path="/inventory"
          element={
            <PrivateRoute>
              <InventoryIndex />
            </PrivateRoute>
          }
        />
        <Route
          path="/fbz-inventory"
          element={
            <PrivateRoute>
              <FBZInventoryIndex />
            </PrivateRoute>
          }
        />
        <Route
          path="/warehouse"
          element={
            <PrivateRoute>
              <WarehouseOnboarding />
            </PrivateRoute>
          }
        />
        <Route
          path="/cancel-order"
          element={
            <PrivateRoute>
              <CancelOrder />
            </PrivateRoute>
          }
        />
        <Route
          path="/return-order"
          element={
            <PrivateRoute>
              <ReturnOrder />
            </PrivateRoute>
          }
        />
        <Route
          path="/returncancellogistic"
          element={
            <PrivateRoute>
              <CancellationsAndReturns />
            </PrivateRoute>
          }
        />
        <Route
          path="/customer-return-reduction"
          element={
            <PrivateRoute>
              <CustomerReturnsReduction />
            </PrivateRoute>
          }
        />

        <Route
          path="/returns-insights"
          element={
            <PrivateRoute>
              <ReturnsInsights />
            </PrivateRoute>
          }
        />

        <Route
          path="/cancellations-insights"
          element={
            <PrivateRoute>
              <CancellationsInsights />
            </PrivateRoute>
          }
        />

        <Route
          path="/reason-wise-breakup-cancellation"
          element={
            <PrivateRoute>
              <ReasonWiseBreakupCancellation />
            </PrivateRoute>
          }
        />

        <Route
          path="/payment-report"
          element={
            <PrivateRoute>
              <PaymentReport />
            </PrivateRoute>
          }
        />

        <Route
          path="/payment-detail"
          element={
            <PrivateRoute>
              <PaymentDetails />
            </PrivateRoute>
          }
        />

        <Route
          path="/earning-summary"
          element={
            <PrivateRoute>
              <EarningsSummary />
            </PrivateRoute>
          }
        />

        <Route
          path="/spaclaims"
          element={
            <PrivateRoute>
              <SPFClaimsIndex />
            </PrivateRoute>
          }
        />

        <Route
          path="/mytickets"
          element={
            <PrivateRoute>
              <MyTicketsIndex />
            </PrivateRoute>
          }
        />

        <Route
          path="/view-tickets"
          element={
            <PrivateRoute>
              <ViewSupportTicket />
            </PrivateRoute>
          }
        />


        <Route
          path="/service-provider"
          element={
            <PrivateRoute>
              <ServiceProviderIndex />
            </PrivateRoute>
          }
        />

        <Route
          path="/rate-card"
          element={
            <PrivateRoute>
              <RateCardIndex />
            </PrivateRoute>
          }
        />

        <Route
          path="/payment-schedule"
          element={
            <PrivateRoute>
              <PaymentScheduleIndex />
            </PrivateRoute>
          }
        />

        <Route
          path="/warehouse"
          element={
            <PrivateRoute>
              <WarehouseOnboarding />
            </PrivateRoute>
          }
        />

        {/* payment */}
        <Route
          path="/payments-overview"
          element={
            <PrivateRoute>
              <PaymentIndex />
            </PrivateRoute>
          }
        />
        <Route
          path="/settlement-dashboard"
          element={
            <PrivateRoute>
              <SettlementDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/previous-payment"
          element={
            <PrivateRoute>
              <PreviousPayments />
            </PrivateRoute>
          }
        />
        <Route
          path="/invoices"
          element={
            <PrivateRoute>
              <Invoices />
            </PrivateRoute>
          }
        />
        <Route
          path="/invoice-details/:invoiceId"
          element={
            <PrivateRoute>
              <InvoiceDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/report-center"
          element={
            <PrivateRoute>
              <ReportCenter />
            </PrivateRoute>
          }
        />
        <Route
          path="/statements"
          element={
            <PrivateRoute>
              <Statements />
            </PrivateRoute>
          }
        />
        <Route
          path="/service-transaction"
          element={
            <PrivateRoute>
              <ServiceTransactions />
            </PrivateRoute>
          }
        />

        <Route
          path="/add-service-request"
          element={
            <PrivateRoute>
              <AddServiceRequest />
            </PrivateRoute>
          }
        />

        {/* more */}
        <Route
          path="/my-service"
          element={
            <PrivateRoute>
              <MyServices />
            </PrivateRoute>
          }
        />
        <Route
          path="/help"
          element={
            <PrivateRoute>
              <PartnerServicesHelp />
            </PrivateRoute>
          }
        />

        {/* order */}
        <Route
          path="/activeorder"
          element={
            <PrivateRoute>
              <ActiveOrder />
            </PrivateRoute>
          }
        />
        <Route
          path="/fbz-order"
          element={
            <PrivateRoute>
              <FbzOrder />
            </PrivateRoute>
          }
        />

        {/* 404 fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Suspense>
  );
}
