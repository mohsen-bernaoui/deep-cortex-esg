import {
  LayoutDashboard,
  Users,
  FileText,
  Upload,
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
  FileCode,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import SideBarFooter from "./Side-Bar-Footer";
import { Link } from "react-router-dom";
import React from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useGetCompanyDetailsbyId } from "@/Hooks/Service/Owner/Use-Company";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const sidebarGroups = [
  {
    title: "Navigation Principale",
    collapsible: false,
    items: [
      {
        title: "Tableau de bord",
        url: "/owner/tableau-de-bord",
        icon: LayoutDashboard,
      },
      {
        title: "Aperçu",
        url: "/owner/aperçu",
        icon: ScanEye,
      },
    ],
  },
  {
    title: "Gestion des Employés",
    icon: Users,
    collapsible: true,
    defaultOpen: true,
    items: [
      {
        title: "Employés",
        url: "/owner/employés",
        icon: Users,
      },
      {
        title: "Permissions",
        url: "/owner/permissions",
        icon: UserCog,
      },
    ],
  },
  {
    title: "Documents",
    icon: FileText,
    collapsible: true,
    defaultOpen: false,
    items: [
      {
        title: "Téléversement",
        url: "/owner/televersement",
        icon: Upload,
      },
      {
        title: "Documents de Vérification",
        url: "/owner/documents-vérification",
        icon: FileSearch,
      },
      {
        title: "Documents ESG",
        url: "/owner/documents-esg",
        icon: FileBarChart,
        collapsible: true,
        defaultOpen: false,
        items: [
          {
            title: "ESG",
            url: "/owner/documents-esg",
            icon: FileText,
          },
          {
            title: "Social",
            url: "/owner/documents-esg/social",
            icon: FileText,
          },
          {
            title: "Environnement",
            url: "/owner/documents-esg/environnement",
            icon: FileText,
          },
          {
            title: "Gouvernance",
            url: "/owner/documents-esg/gouvernance",
            icon: FileText,
          },
        ],
      },
    ],
  },
  {
    title: "Analyse & Rapports",
    icon: BarChart3,
    collapsible: true,
    defaultOpen: false,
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
    collapsible: true,
    defaultOpen: false,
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
  const { selectedCompanyId } = useCompanySelection();
  const { data: companyData, isLoading: isCompanyLoading } =
    useGetCompanyDetailsbyId(selectedCompanyId ?? "");

  const renderMenuItems = (items: any[], level = 0) => {
    return items.map((item) => {
      if (item.collapsible) {
        return (
          <Collapsible
            key={item.title}
            defaultOpen={item.defaultOpen}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton >
                  <div className="flex items-center gap-3">
                    {item.icon && <item.icon className="size-4" />}
                    <span>{item.title}</span>
                  </div>
                  <ChevronRight className="size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {renderMenuItems(item.items || [], level + 1)}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        );
      }

      return (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton asChild>
            <Link
              to={item.url}
              className={`flex items-center gap-3 hover:no-underline ${
                level > 0 ? `pl-${8 + level * 4}` : ""
              }`}
            >
              {item.icon && <item.icon className="size-4" />}
              <span>{item.title}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      );
    });
  };

  return (
    <Sidebar variant="floating" collapsible="icon" {...props}>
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
                      {companyData?.CompanyInformation.CompanyName ||
                        "Mon Entreprise"}
                    </span>
                  )}
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {sidebarGroups.map((group) => (
          <SidebarGroup key={group.title}>
            {!group.collapsible && (
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.collapsible ? (
                  <Collapsible
                    defaultOpen={group.defaultOpen}
                    className="group/collapsible"
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton className="w-full justify-between">
                          <div className="flex items-center gap-3">
                            {group.icon && <group.icon className="size-4" />}
                            <span>{group.title}</span>
                          </div>
                          <ChevronDown className="size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                    </SidebarMenuItem>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {renderMenuItems(group.items)}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  renderMenuItems(group.items)
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SideBarFooter />
      <SidebarRail />
    </Sidebar>
  );
}
