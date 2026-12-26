import { lazy, Suspense } from "react";
import LoadingSpinner from "../Commen-Pages/loading-spinner";
import { Route, Routes } from "react-router-dom";

const ProfilePage = lazy(() => import("../Super-Admin/Profile/profile-page"));

const Permissions = lazy(
  () => import("../Super-Admin/Permissions/permissions")
);
const Companies = lazy(
  () => import("../Super-Admin/companies/companies-management")
);
const Dashboard = lazy(
  () => import("../Super-Admin/dashboard/dashboard-overview")
);
const Documents = lazy(
  () => import("../Super-Admin/documents/documents-management")
);
const Employees = lazy(
  () => import("../Super-Admin/employees/employees-management")
);
const Owners = lazy(() => import("../Super-Admin/owners/owners-management"));

const Users = lazy(() => import("../Super-Admin/users/dashboard"));
interface RouteType {
  path: string;
  element: React.ReactNode;
  children?: RouteType[];
}

const superadminRoutes: RouteType[] = [
  {
    path: "profil",
    element: <ProfilePage />,
  },

  {
    path: "permissions",
    element: <Permissions />,
  },
  {
    path: "entreprises",
    element: <Companies />,
  },
  {
    path: "tableau-de-bord",
    element: <Dashboard />,
  },
  {
    path: "documents",
    element: <Documents />,
  },
  {
    path: "employes",
    element: <Employees />,
  },
  {
    path: "proprietaires",
    element: <Owners />,
  },
  {
    path: "utilisateurs-gestion",
    element: <Users />,
  },
];
const SuperAdminRoutes = () => {
  return (
    <Suspense
      fallback={<LoadingSpinner size={40} color="black" strokeWidth={2} />}
    >
      <Routes>
        {superadminRoutes.map((route, index) => (
          <Route
            key={index}
            path={route.path}
            element={
              <Suspense
                fallback={
                  <LoadingSpinner size={40} color="black" strokeWidth={2} />
                }
              >
                {route.element}
              </Suspense>
            }
          />
        ))}
      </Routes>
    </Suspense>
  );
};

export { superadminRoutes, SuperAdminRoutes };
