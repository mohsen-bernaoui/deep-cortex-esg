import { UserRole } from "@/LocalStorageUtils/Local Storage Utils";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UnderMaintenance = () => {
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
          navigate("/employee", { replace: true });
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
    <div className="px-4">
      <main className="flex flex-col items-center justify-center min-h-screen space-y-4 text-center">
        <img
          src="/placeholder.svg"
          width="150"
          height="150"
          alt="Logo"
          className="rounded-full"
          style={{ aspectRatio: "150/150", objectFit: "cover" }}
        />
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Under Maintenance</h1>
          <p className="text-sm font-medium leading-normal not-italic">
            We are currently undergoing maintenance. Please check back later.
          </p>
        </div>
      </main>
    </div>
  );
};
export default UnderMaintenance;
