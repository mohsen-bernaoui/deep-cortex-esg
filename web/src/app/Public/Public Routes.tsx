import { Outlet } from "react-router-dom";
import Header from "./NavBar/Header";
import Footer from "../Commen-Pages/Footer";
import { Toaster } from "@/components/ui/toaster";

const PublicRoutes = () => {
  return (
    <div>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Outlet />
          <Toaster />
        </main>
        <Footer />
      </div>
    </div>
  );
};
export default PublicRoutes;
