import { lazy, Suspense } from "react";
import LoadingSpinner from "../Commen-Pages/loading-spinner";
import { Route, Routes } from "react-router-dom";

const Dashboard = lazy(() => import("../Owner/dashboard/page"));
const Profile = lazy(() => import("../Owner/Profile/Profile"));
const ManageEmployees = lazy(() => import("../Owner/Employees/employees"));
const CompanyProfile = lazy(() => import("../Owner/Company/Company"));
const DashboardOverview = lazy(() => import("../Owner/Overview/overview"));
const EmployeesManagement = lazy(() => import("../Owner/Employees/employees"));
const DocumentsManagement = lazy(
  () => import("../Owner/VerificationDocuments/VerificationDocumentsPage")
);
const Metrics = lazy(() => import("../Owner/Metrics/page"));
const OwnerSettings = lazy(() => import("../Owner/Settings/Owner/page"));
const CompanySettings = lazy(() => import("../Owner/Settings/Company/page"));
const ESGDocuments = lazy(() => import("../Owner/ESG-documents/page"));
const Rapports = lazy(() => import("../Owner/reports/page"));
const Pricing = lazy(() => import("../Owner/Pricing/page"));

interface RouteType {
  path: string;
  element: React.ReactNode;
  children?: RouteType[];
}

const ownerRoutes: RouteType[] = [
  {
    path: "tableau-de-bord",
    element: <Dashboard />,
  },
  {
    path: "rapports",
    element: <Rapports />,
  },
  {
    path: "profil",
    element: <Profile />,
  },
  {
    path: "manage-employees",
    element: <ManageEmployees />,
  },
  {
    path: "entreprise",
    element: <CompanyProfile />,
  },
  {
    path: "aperçu",
    element: <DashboardOverview />,
  },
  {
    path: "tarifications",
    element: <Pricing />,
  },
  {
    path: "employés",
    element: <EmployeesManagement />,
  },
  {
    path: "documents-vérification",
    element: <DocumentsManagement />,
  },
  {
    path: "documents-esg",
    element: <ESGDocuments />,
  },
  {
    path: "métriques",
    element: <Metrics />,
  },
  {
    path: "paramètres/entreprise",
    element: <CompanySettings />,
  },
  {
    path: "paramètres/propriétaire",
    element: <OwnerSettings />,
  },
];

const OwnerRoutes = () => (
  <Suspense
    fallback={<LoadingSpinner size={40} color="black" strokeWidth={2} />}
  >
    <Routes>
      {ownerRoutes.map((route, index) => (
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
          {route.children?.map((child, childIndex) => (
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
          ))}
        </Route>
      ))}
    </Routes>
  </Suspense>
);

export { ownerRoutes, OwnerRoutes };
