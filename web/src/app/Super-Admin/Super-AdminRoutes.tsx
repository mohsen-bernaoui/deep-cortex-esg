import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Sidebars } from "./Layout/SideBar/Side-Bar";
import Footer from "../Commen-Pages/Footer";
import Header from "./Layout/NavBar/Header";
import { Outlet } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";

const SuperAdminRoutes = () => {
  return (
    <SidebarProvider className="flex min-h-screen w-full">
      <Sidebars />
      <div className="flex flex-1 flex-col">
        <Header />
        <SidebarInset className="flex-1">
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            <Outlet />
            <Toaster />
          </main>
          <footer className="w-full">
            <Footer />
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default SuperAdminRoutes;
