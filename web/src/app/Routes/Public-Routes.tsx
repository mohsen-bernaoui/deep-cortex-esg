import { lazy, Suspense } from "react";
import LoadingSpinner from "../Commen-Pages/loading-spinner";

const Home = lazy(() => import("../Public/Home/page"));
const Tarification = lazy(() => import("../Public/Pricing/page"));
const Connexion = lazy(() => import("../Public/Auth/connexion/page"));
const SignIn = lazy(() => import("../Public/Auth/SignIn/page"));

const publicRoutes = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/tarification",
    element: <Tarification />,
  },
  {
    path: "/seconnecter",
    element: <Connexion />,
  },
  {
    path: "/sinscrire",
    element: <SignIn />,
  },
];
export { publicRoutes };
