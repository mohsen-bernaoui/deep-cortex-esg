import type React from "react";

import { useState } from "react";
import {
  Menu,
  X,
  BarChart3,
  ScanEye,
  ClipboardPlus,
  Building2,
  Users,
  ShieldCheck,
  FileText,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import CompanySelector from "./CompanySelector";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useGetProfile } from "@/Hooks/Service/Owner/Use-User";
import { useGetCompaniesDetails } from "@/Hooks/Service/Owner/Use-Company";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { ModeToggle } from "@/app/Commen-Pages/ModeToggle";

const quickAccessLinks = [
  {
    title: "Tableau de bord",
    href: "/owner/esg-metrics/esg-dashboard",
    description: "Vue d'ensemble principale de vos indicateurs de performance",
    icon: BarChart3,
  },
  {
    title: "Aperçu",
    href: "/owner/aperçu",
    description: "Aperçu rapide des indicateurs clés et métriques importantes",
    icon: ScanEye,
  },
  {
    title: "Constructeur de rapports",
    href: "/owner/esg-metrics/report-builder",
    description:
      "Créer et personnaliser des rapports détaillés selon vos besoins",
    icon: ClipboardPlus,
  },
];

const esgDashboards = [
  {
    title: "Général",
    href: "/owner/esg-metrics/esg-dashboard",
    description:
      "Vue d'ensemble complète de tous les indicateurs ESG de votre organisation",
    icon: BarChart3,
  },
  {
    title: "Environnement",
    href: "/owner/esg-metrics/environment-dashboard",
    description: "Métriques environnementales, durabilité et impact écologique",
    icon: Building2,
  },
  {
    title: "Social",
    href: "/owner/esg-metrics/social-dashboard",
    description:
      "Indicateurs sociaux, bien-être des employés et responsabilité sociale",
    icon: Users,
  },
  {
    title: "Gouvernance",
    href: "/owner/esg-metrics/governance-dashboard",
    description: "Gouvernance d'entreprise, conformité et gestion des risques",
    icon: ShieldCheck,
  },
];

const additionalLinks = [
  {
    title: "Rapports",
    href: "/owner/esg-metrics/report-builder",
    description: "Accéder à tous vos rapports générés et analyses détaillées",
    icon: FileText,
  },
  {
    title: "Paramètres",
    href: "/owner/paramètres",
    description: "Configurer votre compte, préférences et paramètres système",
    icon: Settings,
  },
];

export default function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Data fetching
  const {
    userId,
    selectedCompanyId,
    setSelectedCompanyId,
    companyIds,
    isLoading: isCompanyLoading,
  } = useCompanySelection();

  const { data: user, isLoading: isProfileLoading } = useGetProfile(userId);
  const { data: companiesResponse, isLoading: isCompaniesLoading } =
    useGetCompaniesDetails(userId);

  // Process companies data
  const allCompanies: CompanyInformation[] = Array.isArray(companiesResponse)
    ? companiesResponse
    : companiesResponse?.data ?? companiesResponse?.CompanyInformation ?? [];

  const userCompanies = allCompanies.filter((company) =>
    companyIds.includes(company.CompanyId)
  );

  const isLoading = isCompanyLoading || isProfileLoading || isCompaniesLoading;

  if (isLoading || !user) {
    return <LoadingHeader />;
  }

  const isQuickAccessActive = quickAccessLinks.some(
    (item) => location.pathname === item.href
  );
  const isEsgActive = esgDashboards.some(
    (item) => location.pathname === item.href
  );

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6">
        <div className="flex w-full items-center justify-between">
          {/* Left section */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="h-6" />
            </div>

            <div className="font-semibold text-lg">Deep Cortex</div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex gap-2">
              <NavigationMenu className="relative z-50">
                <NavigationMenuList className="gap-1">
                  {/* Quick Access */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={cn(
                        "px-4 py-2 text-sm font-medium",
                        isQuickAccessActive &&
                          "bg-accent text-accent-foreground"
                      )}
                    >
                      Accès rapide
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="data-[motion=from-start]:animate-enterFromLeft data-[motion=from-end]:animate-enterFromRight data-[motion=to-start]:animate-exitToLeft data-[motion=to-end]:animate-exitToRight w-[var(--radix-navigation-menu-viewport-width)]">
                      <div className="w-[600px] sm:w-[700px] lg:w-[800px] p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          <div className="col-span-full mb-4">
                            <h3 className="text-lg font-semibold">
                              Accès rapide
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Accédez rapidement aux fonctionnalités les plus
                              utilisées
                            </p>
                          </div>
                          {quickAccessLinks.map((item) => (
                            <NavigationMenuLink key={item.title} asChild>
                              <Link
                                to={item.href}
                                className={cn(
                                  "flex flex-col gap-3 rounded-lg p-4 hover:bg-accent hover:text-accent-foreground transition-colors border",
                                  location.pathname === item.href
                                    ? "bg-accent/50 border-primary/50"
                                    : "border-border/50"
                                )}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                                    <item.icon className="h-5 w-5 text-primary" />
                                  </div>
                                  <h4 className="text-base font-semibold">
                                    {item.title}
                                  </h4>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {item.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          ))}
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  {/* ESG Dashboards */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={cn(
                        "px-4 py-2 text-sm font-medium",
                        isEsgActive && "bg-accent text-accent-foreground"
                      )}
                    >
                      Tableaux ESG
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="data-[motion=from-start]:animate-enterFromLeft data-[motion=from-end]:animate-enterFromRight data-[motion=to-start]:animate-exitToLeft data-[motion=to-end]:animate-exitToRight w-[var(--radix-navigation-menu-viewport-width)]">
                      <div className="w-[700px] sm:w-[800px] lg:w-[900px] p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          <div className="col-span-full mb-4">
                            <h3 className="text-lg font-semibold">
                              Tableaux de bord ESG
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Analysez vos performances environnementales,
                              sociales et de gouvernance
                            </p>
                          </div>
                          {esgDashboards.map((item) => (
                            <NavigationMenuLink key={item.title} asChild>
                              <Link
                                to={item.href}
                                className={cn(
                                  "flex flex-col gap-3 rounded-lg p-4 hover:bg-accent hover:text-accent-foreground transition-colors border",
                                  location.pathname === item.href
                                    ? "bg-accent/50 border-primary/50"
                                    : "border-border/50"
                                )}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                                    <item.icon className="h-5 w-5 text-primary" />
                                  </div>
                                  <h4 className="text-base font-semibold">
                                    {item.title}
                                  </h4>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {item.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          ))}
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  {/* Additional Links */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="px-4 py-2 text-sm font-medium">
                      Plus
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="data-[motion=from-start]:animate-enterFromLeft data-[motion=from-end]:animate-enterFromRight data-[motion=to-start]:animate-exitToLeft data-[motion=to-end]:animate-exitToRight w-[var(--radix-navigation-menu-viewport-width)]">
                      <div className="w-[500px] sm:w-[600px] p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="col-span-full mb-4">
                            <h3 className="text-lg font-semibold">
                              Outils supplémentaires
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Accédez aux rapports, paramètres et autres
                              fonctionnalités
                            </p>
                          </div>
                          {additionalLinks.map((item) => (
                            <NavigationMenuLink key={item.title} asChild>
                              <Link
                                to={item.href}
                                className={cn(
                                  "flex flex-col gap-3 rounded-lg p-4 hover:bg-accent hover:text-accent-foreground transition-colors border",
                                  location.pathname === item.href
                                    ? "bg-accent/50 border-primary/50"
                                    : "border-border/50"
                                )}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                                    <item.icon className="h-5 w-5 text-primary" />
                                  </div>
                                  <h4 className="text-base font-semibold">
                                    {item.title}
                                  </h4>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {item.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          ))}
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </nav>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3">
              <CompanySelector
                companies={userCompanies}
                selectedCompanyId={selectedCompanyId}
                setSelectedCompanyId={setSelectedCompanyId}
              />
              <ModeToggle />
            </div>

            <MobileMenuButton
              isOpen={isMobileMenuOpen}
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            />
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <MobileMenu
          quickLinks={quickAccessLinks}
          esgLinks={esgDashboards}
          additionalLinks={additionalLinks}
          companies={userCompanies}
          selectedCompanyId={selectedCompanyId}
          setSelectedCompanyId={setSelectedCompanyId}
          onClose={() => setMobileMenuOpen(false)}
          currentPath={location.pathname}
        />
      )}
    </>
  );
}

// Extracted components for better readability
function LoadingHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 animate-pulse bg-muted rounded" />
            <Separator orientation="vertical" className="h-6" />
          </div>
          <div className="h-6 w-32 animate-pulse bg-muted rounded" />
          <div className="hidden lg:flex gap-2">
            <div className="h-9 w-28 animate-pulse bg-muted rounded" />
            <div className="h-9 w-28 animate-pulse bg-muted rounded" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-32 animate-pulse bg-muted rounded" />
          <div className="h-9 w-9 animate-pulse bg-muted rounded" />
        </div>
      </div>
    </header>
  );
}

function MobileMenuButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClick}>
      {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </Button>
  );
}

function MobileMenu({
  quickLinks,
  esgLinks,
  additionalLinks,
  companies,
  selectedCompanyId,
  setSelectedCompanyId,
  onClose,
  currentPath,
}: {
  quickLinks: typeof quickAccessLinks;
  esgLinks: typeof esgDashboards;
  additionalLinks: typeof additionalLinks;
  companies: CompanyInformation[];
  selectedCompanyId: string;
  setSelectedCompanyId: (id: string) => void;
  onClose: () => void;
  currentPath: string;
}) {
  return (
    <div className="fixed inset-0 top-16 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative border-t bg-background shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
        <div className="p-4 space-y-6">
          {/* Quick Access */}
          <div className="space-y-3">
            <h3 className="font-medium text-base text-foreground">
              Accès rapide
            </h3>
            <div className="grid gap-2">
              {quickLinks.map((item) => (
                <MobileNavItem
                  key={item.href}
                  item={item}
                  currentPath={currentPath}
                  onClick={onClose}
                />
              ))}
            </div>
          </div>

          {/* ESG Dashboards */}
          <div className="space-y-3">
            <h3 className="font-medium text-base text-foreground">
              Tableaux ESG
            </h3>
            <div className="grid gap-2">
              {esgLinks.map((item) => (
                <MobileNavItem
                  key={item.href}
                  item={item}
                  currentPath={currentPath}
                  onClick={onClose}
                />
              ))}
            </div>
          </div>

          {/* Additional Links */}
          <div className="space-y-3">
            <h3 className="font-medium text-base text-foreground">Plus</h3>
            <div className="grid gap-2">
              {additionalLinks.map((item) => (
                <MobileNavItem
                  key={item.href}
                  item={item}
                  currentPath={currentPath}
                  onClick={onClose}
                />
              ))}
            </div>
          </div>

          <Separator />

          {/* Mobile Controls */}
          <div className="space-y-4">
            <CompanySelector
              companies={companies}
              selectedCompanyId={selectedCompanyId}
              setSelectedCompanyId={setSelectedCompanyId}
            />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Thème</span>
              <ModeToggle />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileNavItem({
  item,
  currentPath,
  onClick,
}: {
  item: {
    href: string;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
  };
  currentPath: string;
  onClick: () => void;
}) {
  const Icon = item.icon;
  return (
    <Link
      to={item.href}
      className={cn(
        "flex items-center gap-3 rounded-md p-3 transition-colors hover:bg-accent",
        currentPath === item.href && "bg-accent text-accent-foreground"
      )}
      onClick={onClick}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <div className="font-medium">{item.title}</div>
        <div className="text-xs text-muted-foreground">{item.description}</div>
      </div>
    </Link>
  );
}
