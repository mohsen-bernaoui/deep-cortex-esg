import {
  Users,
  FileText,
  BarChart3,
  ClipboardPlus,
  DollarSign,
  Settings,
  Building2,
  ScanEye,
  GalleryVerticalEnd,
  UserCog,
  ShieldCheck,
  FileSearch,
  FileBarChart,
  ChevronRight,
  UserPlus,
  Clock,
  ArrowUpRight,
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
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import SideBarFooter from "./Side-Bar-Footer";
import { Link, useLocation } from "react-router-dom";
import type React from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useAppSelector } from "@/Redux/Store";

interface SidebarItem {
  title: string;
  url: string;
  icon?: React.ComponentType<{ className?: string }>;
  isActive?: boolean;
  items?: SidebarItem[];
}

interface SidebarSection {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  items: SidebarItem[];
}

const sidebarGroups: SidebarSection[] = [
  {
    title: "Tableau de Bord ESG",
    icon: BarChart3,
    items: [
      {
        title: "Tableau de Bord Général",
        url: "/owner/esg-metrics/esg-dashboard",
        icon: BarChart3,
      },
      {
        title: "Tableau de Bord Modèle Environnement",
        url: "/owner/esg-metrics/environment-dashboard",
        icon: Building2,
      },
      {
        title: "Tableau de Bord Modèle Social",
        url: "/owner/esg-metrics/social-dashboard",
        icon: BarChart3,
      },
      {
        title: "Tableau de Bord Modèle Gouvernance",
        url: "/owner/esg-metrics/governance-dashboard",
        icon: BarChart3,
      },
      {
        title: "Constructeur de Rapports ESG",
        url: "/owner/esg-metrics/report-builder",
        icon: Users,
      },
    ],
  },
  {
    title: "Navigation Principale",
    items: [
      {
        title: "Aperçu",
        url: "/owner/aperçu",
        icon: ScanEye,
      },
    ],
  },
  {
    title: "Gestion des Propriétaires",
    icon: UserCog,
    items: [
      {
        title: "Propriétaires",
        url: "/owner/management/owner-management",
        icon: UserCog,
      },
    ],
  },
  {
    title: "Gestion des Employés",
    icon: Users,
    items: [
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
    title: "Tableaux de bord",
    icon: BarChart3,
    items: [
      {
        title: "Demandes de congé",
        url: "/owner/dashboards/leave-requests",
        icon: Clock,
      },
      {
        title: "Demandes d'adhésion",
        url: "/owner/dashboards/join-requests",
        icon: UserPlus,
      },
      {
        title: "Demandes de promotion",
        url: "/owner/dashboards/promotion-requests",
        icon: ArrowUpRight,
      },
    ],
  },
  {
    title: "Documents",
    icon: FileText,
    items: [
      {
        title: "Documents de Vérification",
        url: "/owner/documents-vérification",
        icon: FileSearch,
      },
      {
        title: "Documents ESG",
        url: "/owner/documents-esg",
        icon: FileBarChart,
        items: [
          {
            title: "ESG",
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
    icon: BarChart3,
    items: [
      {
        title: "Rapports",
        url: "/owner/rapports",
        icon: ClipboardPlus,
      },
      {
        title: "Métriques",
        url: "/owner/métriques",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "Administration",
    icon: Settings,
    items: [
      {
        title: "Tarification",
        url: "/owner/tarifications",
        icon: DollarSign,
      },
      {
        title: "Sécurité",
        url: "/owner/paramètres/sécurité",
        icon: ShieldCheck,
      },
      {
        title: "Paramètres Entreprise",
        url: "/owner/paramètres/entreprise",
        icon: Building2,
      },
      {
        title: "Paramètres Propriétaire",
        url: "/owner/paramètres/propriétaire",
        icon: Settings,
      },
    ],
  },
];

export function Sidebars({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const companyData = useAppSelector(
    (state) => state.CompanyInformation.companyInformation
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

  const renderGroup = (group: SidebarSection) => (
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
                  <span className="font-semibold line-clamp-1">
                    {companyData?.CompanyName ?? "Mon Entreprise"}
                  </span>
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
