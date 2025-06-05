import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Settings,
  Shield,
  Building2,
  FileText,
  UserCheck,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const menuItems = [
  {
    title: "Tableau de Bord",
    url: "/super-admin/tableau-de-bord",
    icon: LayoutDashboard,
  },
  {
    title: "Tableau de Bord 2",
    url: "/super-admin/tableau-de-bords",
    icon: LayoutDashboard,
  },
  {
    title: "Gestion des Utilisateurs",
    url: "/super-admin/utilisateurs", 
    icon: Users,
  },
  {
    title: "Entreprises",
    url: "/super-admin/entreprises",
    icon: Building2,
  },
  {
    title: "Documents",
    url: "/super-admin/documents",
    icon: FileText,
  },
  {
    title: "Employés",
    url: "/super-admin/employes",
    icon: UserCheck,
  },
  {
    title: "Propriétaires",
    url: "/super-admin/proprietaires",
    icon: Users,
  },
  {
    title: "Profils",
    url: "/super-admin/profils",
    icon: Users,
  },
  {
    title: "Users",
    url: "/super-admin/utilisateurs",
    icon: Settings,
  },
];

const settingsItems = [
  {
    title: "Mon Profil",
    url: "/super-admin/profil",
    icon: Settings,
  },
  {
    title: "Permissions",
    url: "/super-admin/permissions",
    icon: Shield,
  },
];

export function Sidebars() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-6 py-4">
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg">SuperAdmin</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => navigate(item.url)}
                    isActive={location.pathname === item.url}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Paramètres</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => navigate(item.url)}
                    isActive={location.pathname === item.url}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="text-xs text-muted-foreground">Version 1.0.0</div>
      </SidebarFooter>
    </Sidebar>
  );
}
