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
