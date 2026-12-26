import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import NotFound from "../Commen-Pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";
import UnderMaintenance from "../Commen-Pages/UnderMaintenance";
import { publicRoutes } from "./Public-Routes";
import { pendingRoutes } from "./Pending-Routes";
import LoadingSpinner from "../Commen-Pages/loading-spinner";
import { ownerRoutes } from "./Owner-Routes";
import { employeeRoutes } from "./Employee-Routes";
import { superadminRoutes } from "./Super-Admin-Routes";

// Create a unified suspense fallback
const RouteSuspense = ({ children }: { children: React.ReactNode }) => (
  <Suspense
    fallback={<LoadingSpinner size={40} color="black" strokeWidth={2} />}
  >
    {children}
  </Suspense>
);

const PublicRoutes = lazy(() =>
  import("../Public/Public Routes").then((module) => ({
    default: module.default,
  }))
);

const PendingRoutes = lazy(() =>
  import("../Pending/Pending Routes").then((module) => ({
    default: module.default,
  }))
);
const OwnerRoutes = lazy(() =>
  import("../Owner/OwnerRoutes").then((module) => ({
    default: module.default,
  }))
);
const EmployeeRoutes = lazy(() =>
  import("../Employee/EmployeeRoutes").then((module) => ({
    default: module.default,
  }))
);
const SuperAdminRoutes = lazy(() =>
  import("../Super-Admin/Super-AdminRoutes").then((module) => ({
    default: module.default,
  }))
);

const Routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicRoutes />,
    children: publicRoutes,
  },
  {
    path: "/pending",
    element: (
      <RouteSuspense>
        <ProtectedRoute element={<PendingRoutes />} role="pending" />
      </RouteSuspense>
    ),
    children: pendingRoutes,
  },
  {
    path: "/owner",
    element: (
      <RouteSuspense>
        <ProtectedRoute element={<OwnerRoutes />} role="owner" />
      </RouteSuspense>
    ),
    children: ownerRoutes,
  },
  {
    path: "/employee",
    element: (
      <RouteSuspense>
        <ProtectedRoute element={<EmployeeRoutes />} role="employee" />
      </RouteSuspense>
    ),
    children: employeeRoutes,
  },
  {
    path: "/super-admin",
    element: (
      <RouteSuspense>
        <ProtectedRoute element={<SuperAdminRoutes />} role="superadmin" />
      </RouteSuspense>
    ),
    children: superadminRoutes,
  },
  {
    path: "/not-found",
    element: <NotFound />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
  {
    path: "/under-maintenance",
    element: <UnderMaintenance />,
  },
]);

export default Routes;
