import Header from "./Navbar/Header";
import { Outlet } from "react-router-dom";
import Footer from "../Commen-Pages/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-background mt-20">
        <Outlet />
        <Toaster />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}
