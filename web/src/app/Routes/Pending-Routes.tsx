import { lazy, Suspense } from "react";
import LoadingSpinner from "../Commen-Pages/loading-spinner";
import { Route } from "react-router-dom";
const Profile = lazy(() => import("../Pending/Profile/Profile"));
const CompanySelection = lazy(
  () => import("../Pending/Home/company-selection")
);
const AddCompany = lazy(() => import("../Pending/Add Company/AddCompanyPage"));
const CompanyDetail = lazy(
  () => import("../Pending/Company Detail/company-detail")
);

const pendingRoutes = [
  {
    path: "profile",
    element: (
      <Suspense
        fallback={<LoadingSpinner size={40} color="black" strokeWidth={2} />}
      >
        <Profile />
      </Suspense>
    ),
  },
  {
    path: "select-company",
    element: (
      <Suspense
        fallback={<LoadingSpinner size={40} color="black" strokeWidth={2} />}
      >
        <CompanySelection />
      </Suspense>
    ),
  },
  {
    path: "add-company",
    element: (
      <Suspense
        fallback={<LoadingSpinner size={40} color="black" strokeWidth={2} />}
      >
        <AddCompany />
      </Suspense>
    ),
  },
  {
    path: "companies/:companyId",
    element: (
      <Suspense
        fallback={<LoadingSpinner size={40} color="black" strokeWidth={2} />}
      >
        <CompanyDetail />
      </Suspense>
    ),
  },
];
const pendingRoutesElement = pendingRoutes.map((route) => {
  return (
    <Route
      key={route.path}
      path={route.path}
      element={route.element}
    />
  );
});

export { pendingRoutes, pendingRoutesElement };
