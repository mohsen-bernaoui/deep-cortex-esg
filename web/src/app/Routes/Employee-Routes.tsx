import { lazy, Suspense } from "react";
import LoadingSpinner from "../Commen-Pages/loading-spinner";
import { Route, Routes } from "react-router-dom";

const Dashboard = lazy(() => import("../Employee/Tableau-de-bord/page"));
const ProfilePage = lazy(() => import("../Employee/Profil/page"));
const CompanyPage = lazy(() => import("../Employee/Entreprise/page"));
const RequestsPage = lazy(() => import("../Employee/Demandes/page"));

interface RouteType {
  path: string;
  element: React.ReactNode;
  children?: RouteType[];
}

const employeeRoutes: RouteType[] = [
  { path: "tableau-de-bord", element: <Dashboard /> },
  { path: "profil", element: <ProfilePage /> },
  { path: "entreprise", element: <CompanyPage /> },
  { path: "demandes", element: <RequestsPage /> },
];

const EmployeeRoutes = () => (
  <Suspense
    fallback={<LoadingSpinner size={40} color="black" strokeWidth={2} />}
  >
    <Routes>
      {employeeRoutes.map((route, index) => (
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
        >
          {/* {route.children?.map((child, childIndex) => (
            <Route
              key={childIndex}
              path={child.path}
              element={
                <Suspense
                  fallback={
                    <LoadingSpinner size={40} color="black" strokeWidth={2} />
                  }
                >
                  {child.element}
                </Suspense>
              }
            />
          ))} */}
        </Route>
      ))}
    </Routes>
  </Suspense>
);

export { employeeRoutes, EmployeeRoutes };
