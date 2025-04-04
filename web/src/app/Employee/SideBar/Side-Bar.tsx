import {
  Users,
  FileText,
  BarChart3,
  ClipboardPlus,
  DollarSign,
  Settings,
  GalleryVerticalEnd,
  UserCog,
  ShieldCheck,
  FileSearch,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarRail,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import SideBarFooter from "./Side-Bar-Footer";
import { Link, useLocation } from "react-router-dom";
import React from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useGetCompany } from "@/Hooks/Service/Employee/Use-Company";

interface SidebarItem {
  title: string;
  url: string;
  icon?: React.ComponentType<{ className?: string }>;
  isActive?: boolean;
  items?: SidebarItem[];
}

interface SidebarGroup {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  items: SidebarItem[];
}

const sidebarGroups: SidebarGroup[] = [
  {
    title: "PortailEmployé",
    items: [
      {
        title: "Tableau de Bord",
        url: "/employee/tableau-de-bord",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Gestion des Employés",
    icon: Users,
    items: [
      {
        title: "Profil",
        url: "/employee/profil",
        icon: Users,
      },
      {
        title: "Permissions",
        url: "/employee/permissions",
        icon: UserCog,
      },
    ],
  },
  {
    title: "Entreprise",
    icon: FileText,
    items: [
      {
        title: "Entreprise",
        url: "/employee/entreprise",
        icon: FileSearch,
      },
    ],
  },
  {
    title: "Demandes",
    icon: Settings,
    items: [
      {
        title: "Demandes",
        url: "/employee/demandes",
        icon: DollarSign,
      },
      {
        title: "Sécurité",
        url: "/employee/paramètres/sécurité",
        icon: ShieldCheck,
      },
    ],
  },
  {
    title: "Analyse & Rapports",
    icon: BarChart3,
    items: [
      {
        title: "Rapports",
        url: "/employee/rapports",
        icon: ClipboardPlus,
      },
      {
        title: "Métriques",
        url: "/employee/métriques",
        icon: BarChart3,
      },
    ],
  },
];

export function Sidebars({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { selectedCompanyId } = useCompanySelection();
  const { data: companyData, isLoading: isCompanyLoading } = useGetCompany(
    selectedCompanyId ?? ""
  );
  const location = useLocation();

  const renderItem = (item: SidebarItem) => {
    const isActive = location.pathname === item.url;

    if (item.items) {
      return (
        <Collapsible key={item.title} asChild defaultOpen={isActive}>
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton isActive={isActive}>
                {item.icon && <item.icon className="size-4" />}
                <span>{item.title}</span>
                <ChevronRight className="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {item.items.map((subItem) => (
                  <SidebarMenuSubItem key={subItem.title}>
                    <SidebarMenuSubButton
                      asChild
                      isActive={location.pathname === subItem.url}
                    >
                      <Link to={subItem.url} className="hover:no-underline">
                        <span>{subItem.title}</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      );
    }

    return (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton asChild isActive={isActive}>
          <Link to={item.url} className="hover:no-underline">
            {item.icon && <item.icon className="size-4" />}
            <span>{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };
  const renderGroup = (group: SidebarGroup) => (
    <SidebarGroup key={group.title}>
      <SidebarGroupLabel>
        {group.icon && <group.icon className="mr-2 size-4" />}
        {group.title}
      </SidebarGroupLabel>
      <SidebarMenu>{group.items.map(renderItem)}</SidebarMenu>
    </SidebarGroup>
  );

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="#" className="hover:no-underline">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-green-500 text-sidebar-primary-foreground">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  {isCompanyLoading ? (
                    <Skeleton className="h-4 w-32" />
                  ) : (
                    <span className="font-semibold line-clamp-1">
                      {companyData?.CompanyInformation.CompanyName ??
                        "Mon Entreprise"}
                    </span>
                  )}
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>{sidebarGroups.map(renderGroup)}</SidebarContent>

      <SideBarFooter />
      <SidebarRail />
    </Sidebar>
  );
}
