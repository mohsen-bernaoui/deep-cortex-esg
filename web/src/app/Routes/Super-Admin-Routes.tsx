import { lazy, Suspense } from "react";
import LoadingSpinner from "../Commen-Pages/loading-spinner";
import { Route, Routes } from "react-router-dom";

const Profile = lazy(() => import("../Super-Admin/Profile/mon-profil"));
const UserManagement = lazy(
  () => import("../Super-Admin/User Management/gestion-utilisateurs")
);
const Permissions = lazy(
  () => import("../Super-Admin/Permissions/permissions")
);
const QuickDashboard = lazy(
  () => import("../Super-Admin/Quick Dashboard/tableau-de-bord")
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
const Profiles = lazy(
  () => import("../Super-Admin/profiles/profile-management")
);
const Users = lazy(() => import("../Super-Admin/users/users-management"));
interface RouteType {
  path: string;
  element: React.ReactNode;
  children?: RouteType[];
}

const superadminRoutes: RouteType[] = [
  {
    path: "profil",
    element: <Profile />,
  },
  {
    path: "utilisateurs",
    element: <UserManagement />,
  },
  {
    path: "permissions",
    element: <Permissions />,
  },
  {
    path: "tableau-de-bord",
    element: <QuickDashboard />,
  },
  {
    path: "entreprises",
    element: <Companies />,
  },
  {
    path: "tableau-de-bords",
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
    path: "profils",
    element: <Profiles />,
  },
  {
    path: "utilisateurs",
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
