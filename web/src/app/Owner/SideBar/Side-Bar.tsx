import type React from "react";
import {
  UserCog,
  Users,
  ShieldCheck,
  Clock,
  UserPlus,
  ArrowUpRight,
  FileSearch,
  FileBarChart,
  BarChart3,
  DollarSign,
  Settings,
  GalleryVerticalEnd,
  ChevronRight,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import SideBarFooter from "./Side-Bar-Footer";
import { Link, useLocation } from "react-router-dom";
import { useAppSelector } from "@/Redux/Store";

const navigationData = [
  {
    title: "Gestion des utilisateurs",
    items: [
      {
        title: "Propriétaires",
        url: "/owner/management/owner-management",
        icon: UserCog,
      },
      {
        title: "Employés",
        url: "/owner/employés",
        icon: Users,
      },
      {
        title: "Permissions",
        url: "/owner/management/permissions-management",
        icon: ShieldCheck,
      },
    ],
  },
  {
    title: "Demandes",
    items: [
      {
        title: "Congés",
        url: "/owner/dashboards/leave-requests",
        icon: Clock,
      },
      {
        title: "Adhésions",
        url: "/owner/dashboards/join-requests",
        icon: UserPlus,
      },
      {
        title: "Promotions",
        url: "/owner/dashboards/promotion-requests",
        icon: ArrowUpRight,
      },
    ],
  },
  {
    title: "Documents",
    items: [
      {
        title: "Vérification",
        url: "/owner/documents-vérification",
        icon: FileSearch,
      },
      {
        title: "Documents ESG",
        url: "/owner/documents-esg",
        icon: FileBarChart,
        items: [
          {
            title: "Général",
            url: "/owner/documents-esg",
          },
          {
            title: "Social",
            url: "/owner/documents-esg/social",
          },
          {
            title: "Environnement",
            url: "/owner/documents-esg/environnement",
          },
          {
            title: "Gouvernance",
            url: "/owner/documents-esg/gouvernance",
          },
        ],
      },
    ],
  },
  {
    title: "Analyse & Rapports",
    items: [
 
      {
        title: "Métriques",
        url: "/owner/métriques",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        title: "Tarification",
        url: "/owner/tarifications",
        icon: DollarSign,
      },
      {
        title: "Paramètres",
        url: "/owner/paramètres",
        icon: Settings,
        items: [
          {
            title: "Sécurité",
            url: "/owner/paramètres/sécurité",
          },
          {
            title: "Entreprise",
            url: "/owner/paramètres/entreprise",
          },
          {
            title: "Propriétaire",
            url: "/owner/paramètres/propriétaire",
          },
        ],
      },
    ],
  },
];

export function Sidebars({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const companyData = useAppSelector(
    (state) => state.CompanyInformation.companyInformation
  );
  const location = useLocation();

  const renderMenuItem = (item: any) => {
    const isActive = location.pathname === item.url;

    if (item.items) {
      // Check if any child is active to determine if parent should be open
      const isAnyChildActive = item.items.some(
        (subItem: any) => location.pathname === subItem.url
      );

      return (
        <Collapsible
          key={item.title}
          defaultOpen={isActive || isAnyChildActive}
        >
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton className="hover:bg-accent/50">
                {item.icon && <item.icon className="size-4" />}
                <span>{item.title}</span>
                <ChevronRight className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {item.items.map((subItem: any) => (
                  <SidebarMenuSubItem key={subItem.title}>
                    <SidebarMenuSubButton
                      asChild
                      isActive={location.pathname === subItem.url}
                      className="hover:bg-accent/50"
                    >
                      <Link to={subItem.url}>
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
        <SidebarMenuButton
          asChild
          isActive={isActive}
          className="hover:bg-accent/50"
        >
          <Link to={item.url}>
            {item.icon && <item.icon className="size-4" />}
            <span>{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="pb-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/owner/esg-metrics/esg-dashboard">
                <div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-green-500 text-white">
                  <GalleryVerticalEnd className="size-5" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold truncate text-base">
                    {companyData?.CompanyName ?? "Mon Entreprise"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Tableau de bord
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="pt-2">
        {navigationData.map((section) => (
          <SidebarGroup key={section.title} className="mb-2">
            <SidebarGroupLabel className="px-3 text-sm font-medium text-foreground/70">
              {section.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>{section.items.map(renderMenuItem)}</SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SideBarFooter />
      <SidebarRail />
    </Sidebar>
  );
}
