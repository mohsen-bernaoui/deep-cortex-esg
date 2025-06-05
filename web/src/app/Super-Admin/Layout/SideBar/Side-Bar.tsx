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
  Building2,
  FileText,
  UserCheck,
  Crown,
  UserCog,
  BarChart3,
  Settings,
  Shield,
  HelpCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "react-router-dom";
import { useGetProfile } from "@/Hooks/Service/Super Admin/Use-Profile";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";

export default function AdminSidebar() {
  const location = useLocation();
  const pathname = location.pathname;
  const userid = UserId();

  const { data: profileData, isLoading } = useGetProfile(userid);

  // Get permissions from API response
  const permissions = profileData?.SuperAdmin;

  // Define menu items with permission checks
  const mainMenuItems = [
    {
      title: "Tableau de Bord",
      url: "/super-admin/tableau-de-bord",
      icon: LayoutDashboard,
      badge: null,
      show: true,
    },
    {
      title: "Utilisateurs",
      url: "/super-admin/utilisateurs",
      icon: Users,
      badge: permissions?.Users ? "Actif" : null,
      show: !!permissions?.Users,
    },
    {
      title: "Entreprises",
      url: "/super-admin/entreprises",
      icon: Building2,
      badge: permissions?.Companies ? "Actif" : null,
      show: !!permissions?.Companies,
    },
    {
      title: "Employés",
      url: "/super-admin/employes",
      icon: UserCheck,
      badge: permissions?.Employees ? "Actif" : null,
      show: !!permissions?.Employees,
    },
    {
      title: "Propriétaires",
      url: "/super-admin/proprietaires",
      icon: Crown,
      badge: permissions?.Owners ? "Actif" : null,
      show: !!permissions?.Owners,
    },
    {
      title: "Documents",
      url: "/super-admin/documents",
      icon: FileText,
      badge: permissions?.Documents?.verify
        ? "Vérif"
        : permissions?.Documents
        ? "Actif"
        : null,
      show: !!permissions?.Documents,
    },
  ];

  const managementItems = [
    {
      title: "Profils",
      url: "/super-admin/profils",
      icon: UserCog,
      badge: null,
      show: true,
    },
  ];

  const systemItems = [
    {
      title: "Permissions",
      url: "/super-admin/permissions",
      icon: Shield,
      badge: permissions?.Superadmins ? "Admin" : null,
      show: true,
    },
  ];

  // Filter items based on permissions
  const visibleMainItems = mainMenuItems.filter((item) => item.show);
  const visibleManagementItems = managementItems.filter((item) => item.show);
  const visibleSystemItems = systemItems.filter((item) => item.show);

  return (
    <Sidebar className="border-r">
      <SidebarHeader className="border-b px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
            <Shield className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-xl">SuperAdmin</h1>
            <p className="text-xs text-muted-foreground">Panneau de contrôle</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-2">
        {visibleMainItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Navigation Principale
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {visibleMainItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.url}
                      className="w-full justify-start h-11 rounded-lg transition-all duration-200 hover:bg-accent/50"
                    >
                      <Link
                        to={item.url}
                        className="flex items-center gap-3 px-3"
                      >
                        <item.icon className="h-4 w-4 flex-shrink-0" />
                        <span className="flex-1 font-medium">{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant={
                              pathname === item.url ? "default" : "secondary"
                            }
                            className="ml-auto text-xs px-2 py-0.5"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {visibleManagementItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Gestion
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {visibleManagementItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.url}
                      className="w-full justify-start h-11 rounded-lg transition-all duration-200 hover:bg-accent/50"
                    >
                      <Link
                        to={item.url}
                        className="flex items-center gap-3 px-3"
                      >
                        <item.icon className="h-4 w-4 flex-shrink-0" />
                        <span className="flex-1 font-medium">{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant={
                              pathname === item.url ? "default" : "secondary"
                            }
                            className="ml-auto text-xs px-2 py-0.5"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {visibleSystemItems.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Système
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {visibleSystemItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.url}
                      className="w-full justify-start h-11 rounded-lg transition-all duration-200 hover:bg-accent/50"
                    >
                      <Link
                        to={item.url}
                        className="flex items-center gap-3 px-3"
                      >
                        <item.icon className="h-4 w-4 flex-shrink-0" />
                        <span className="flex-1 font-medium">{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant={
                              pathname === item.url ? "default" : "secondary"
                            }
                            className="ml-auto text-xs px-2 py-0.5"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {isLoading && (
          <div className="px-3 py-4 text-center">
            <div className="text-sm text-muted-foreground">
              Chargement des permissions...
            </div>
          </div>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-medium">Version 2.1.0</span>
          <Badge variant="outline" className="text-xs font-medium">
            Stable
          </Badge>
        </div>
        {profileData?.User?.Role && (
          <div className="mt-2 text-xs text-muted-foreground">
            Rôle:{" "}
            <span className="font-medium capitalize">
              {profileData.User.Role}
            </span>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
