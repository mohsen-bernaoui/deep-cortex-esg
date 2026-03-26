import { useGetRole } from "@/Hooks/Service/Commen/Use-Validation";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { Navigate, useLocation } from "react-router-dom";
import { useLogout } from "@/Hooks/Service/Commen/Use-Auth";
import LoadingSpinner from "../Commen-Pages/loading-spinner";
import { useEffect, useRef, memo } from "react";
import { isAuthenticated } from "@/LocalStorageUtils/Local Storage Utils";

interface ProtectedRouteProps {
  element: JSX.Element;
  role?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = memo(
  ({ element, role }) => {
    const location = useLocation();
    const userId = UserId();
    const logoutCalled = useRef(false);
    const { data: userrole, isError, isLoading } = useGetRole(userId ?? "");
    const { mutate: logout } = useLogout();

    useEffect(() => {
      if (
        (isError || (userrole && !userrole.isAuthenticated)) &&
        !logoutCalled.current
      ) {
        logoutCalled.current = true;
        logout();
      }
    }, [isError, userrole, logout]);

    if (!userId || !isAuthenticated()) {
      return <Navigate to="/seconnecter" state={{ from: location }} replace />;
    }

    if (isLoading) {
      return <LoadingSpinner size={40} color="black" strokeWidth={2} />;
    }

    if (logoutCalled.current) {
      return <LoadingSpinner size={40} color="black" strokeWidth={2} />;
    }

    if (role && userrole?.Role !== role) {
      return <Navigate to="/not-found" replace />;
    }

    return element;
  }
);

export default ProtectedRoute;
