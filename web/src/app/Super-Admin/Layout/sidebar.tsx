import {
  Building,
  FileText,
  Home,
  LineChart,
  ShoppingCart,
  Users,
  GalleryVerticalEnd,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";
import SideBarFooter from "@/app/Front-Office/SideBar/Side-Bar-Footer";
import { useGetCompany } from "@/hooks/Service/Company/Use-Company";
import { CompanyId } from "@/Utils/Routes";
import React from "react";

export function Sidebars({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const currentCompanyId = CompanyId();
  const { data: fetchCompanyData } = useGetCompany(currentCompanyId ?? "");
  const itemsToRender = [
    {
      id: "overview",
      name: "Vue d'ensemble",
      icon: Home,
      url: "/Vue-d'ensemble",
    },
    {
      id: "companies",
      name: "Entreprises",
      icon: Building,
      url: "/Entreprises",
    },
    { id: "users", name: "Utilisateurs", icon: Users, url: "/Utilisateurs" },
    { id: "documents", name: "Documents", icon: FileText, url: "/Documents" },
    { id: "metrics", name: "Métriques", icon: LineChart, url: "/Métriques" },
    { id: "security", name: "Sécurité", icon: ShoppingCart, url: "/Sécurité" },
  ];

  return (
    <Sidebar variant="floating" collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-green-500 text-sidebar-primary-foreground">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">
                    Deep Cortex
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {itemsToRender.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SideBarFooter />
      <SidebarRail />
    </Sidebar>
  );
}
