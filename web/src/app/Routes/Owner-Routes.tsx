import { lazy, Suspense } from "react";
import LoadingSpinner from "../Commen-Pages/loading-spinner";
import { Navigate, Route, Routes } from "react-router-dom";

const Profile = lazy(() => import("../Owner/Profile/Profile"));
const ManageEmployees = lazy(() => import("../Owner/Employees/employees"));
const CompanyProfile = lazy(() => import("../Owner/Company Profile/Company"));
const DashboardOverview = lazy(() => import("../Owner/Overview/overview"));
const EmployeesManagement = lazy(() => import("../Owner/Employees/employees"));
const DocumentsManagement = lazy(
  () => import("../Owner/VerificationDocuments/VerificationDocumentsPage")
);
const Metrics = lazy(() => import("../Owner/Metrics/page"));
const OwnerSettings = lazy(() => import("../Owner/Settings/Owner/page"));
const CompanySettings = lazy(() => import("../Owner/Settings/Company/page"));
const ESGDocuments = lazy(() => import("../Owner/ESG-documents/page"));

const Pricing = lazy(() => import("../Owner/Pricing/page"));
const LeaveRequestsDashboard = lazy(
  () => import("../Owner/Leave Request/leave-requests-dashboard")
);
const JoinRequestsDashboard = lazy(
  () => import("../Owner/Join Request/join-requests-dashboard")
);
const PromotionRequestsDashboard = lazy(
  () => import("../Owner/Promotion Request/promotion-requests-dashboard")
);
const OwnerManagement = lazy(
  () => import("../Owner/Management/Owner/owner-management")
);
const AddCompany = lazy(
  () => import("../Owner/Management/Company/add-company")
);
const PermissionsManagement = lazy(
  () => import("../Owner/Management/Permissions/permissions-management")
);
const ESGDashboard = lazy(
  () => import("../Owner/ESG Metrics/board/overview-page")
);
const EnvironmentDashboard = lazy(() =>
  import("../Owner/ESG Metrics/board/pillar-page").then((m) => ({ default: m.EnvironmentPage }))
);
const SocialDashboard = lazy(() =>
  import("../Owner/ESG Metrics/board/pillar-page").then((m) => ({ default: m.SocialPage }))
);
const GovernanceDashboard = lazy(() =>
  import("../Owner/ESG Metrics/board/pillar-page").then((m) => ({ default: m.GovernancePage }))
);
const ModelDashboard = lazy(
  () => import("../Owner/ESG Metrics/model/model-dashboard")
);
const ReportBuilder = lazy(
  () => import("../Owner/ESG Metrics/report/report-builder")
);
const SecuritySettings = lazy(
  () => import("../Owner/Settings/Security/page")
);
const EsgDocumentsSocial = lazy(
  () => import("../Owner/ESG-documents/social-page")
);
const EsgDocumentsEnvironnement = lazy(
  () => import("../Owner/ESG-documents/environnement-page")
);
const EsgDocumentsGouvernance = lazy(
  () => import("../Owner/ESG-documents/gouvernance-page")
);
interface RouteType {
  path: string;
  element: React.ReactNode;
  children?: RouteType[];
}

const ownerRoutes: RouteType[] = [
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
  {
    path: "dashboards/leave-requests",
    element: <LeaveRequestsDashboard />,
  },
  {
    path: "dashboards/join-requests",
    element: <JoinRequestsDashboard />,
  },
  {
    path: "dashboards/promotion-requests",
    element: <PromotionRequestsDashboard />,
  },
  {
    path: "management/owner-management",
    element: <OwnerManagement />,
  },
  {
    path: "management/add-company",
    element: <AddCompany />,
  },
  {
    path: "management/permissions-management",
    element: <PermissionsManagement />,
  },
  {
    path: "esg-metrics/esg-dashboard",
    element: <ESGDashboard />,
  },
  {
    path: "esg-metrics/environment-dashboard",
    element: <EnvironmentDashboard />,
  },
  {
    path: "esg-metrics/social-dashboard",
    element: <SocialDashboard />,
  },
  {
    path: "esg-metrics/governance-dashboard",
    element: <GovernanceDashboard />,
  },
  {
    path: "esg-metrics/model-dashboard/:category/:modelPath/:targetName",
    element: <ModelDashboard />,
  },
  {
    path: "esg-metrics/report-builder",
    element: <ReportBuilder />,
  },
  {
    path: "paramètres",
    element: <Navigate to="/owner/paramètres/sécurité" replace />,
  },
  {
    path: "paramètres/sécurité",
    element: <SecuritySettings />,
  },
  {
    path: "documents-esg/social",
    element: <EsgDocumentsSocial />,
  },
  {
    path: "documents-esg/environnement",
    element: <EsgDocumentsEnvironnement />,
  },
  {
    path: "documents-esg/gouvernance",
    element: <EsgDocumentsGouvernance />,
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
