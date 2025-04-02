import type React from "react";

import { Sidebars } from "./sidebar";
import { Header } from "./header";
import Footer from "@/components/Footer";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

interface LayoutProps {
  readonly children: React.ReactNode;
}

export function Layouts({ children }: LayoutProps) {
  return (
    <SidebarProvider className="w-full min-h-screen flex flex-col">
      <Sidebars />
      <div>
        <div className=" border-b bg-background flex items-center justify-between px-4 md:px-6">
          <SidebarTrigger />
          <Header />
        </div>
      </div>
      <main className="w-full flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      <footer className="w-full">
        <Footer />
      </footer>
    </SidebarProvider>
  );
}
