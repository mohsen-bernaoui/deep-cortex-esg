import { UserRole } from "@/LocalStorageUtils/Local Storage Utils";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  const role = UserRole();

  useEffect(() => {
    const timer = setTimeout(() => {
      switch (role) {
        case "superadmin":
          navigate("/super-admin", { replace: true });
          break;
        case "owner":
          navigate("/owner/tableau-de-bord", { replace: true });
          break;
        case "employee":
          navigate("/employee/profil", { replace: true });
          break;
        case "pending":
          navigate("/pending/select-company", { replace: true });
          break;
        default:
          navigate("/", { replace: true });
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate, role]);

  return (
    <div className="flex items-center min-h-screen px-4 py-12 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="w-full space-y-6 text-center">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl animate-bounce">
            404
          </h1>
          <p className="text-gray-500">
            Il semble que vous ayez exploré un coin inconnu du web.
          </p>
        </div>
        <p className="mt-4 text-gray-500">Redirection en cours...</p>
      </div>
    </div>
  );
};

export default NotFound;
