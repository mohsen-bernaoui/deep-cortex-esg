import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  MoveRight,
  X,
  Building,
  LogOut,
  CircleUser,
  Building2,
  TableProperties,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { ModeToggle } from "@/app/Commen-Pages/ModeToggle";
import { SidebarTrigger } from "@/components/ui/sidebar";
import HeaderSkeleton from "./HeaderSkeleton";
import CompanySelector from "./CompanySelector";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import { useGetProfile } from "@/Hooks/Service/Owner/Use-User";
import { useGetCompaniesDetails } from "@/Hooks/Service/Owner/Use-Company";
import { useLogout } from "@/Hooks/Service/Commen/Use-Auth";
import type { CompanyInformation } from "@/Types/Company/Company Information/Company Information";

export default function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { mutate: logout } = useLogout();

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
    : companiesResponse?.data || companiesResponse?.CompanyInformation || [];

  const userCompanies = allCompanies.filter((company) =>
    companyIds.includes(company.CompanyId)
  );

  // Navigation items
  const navigationItems = [
    {
      title: "Tableau de bord",
      href: "/owner/tableau-de-bord",
      description: "Vue d'ensemble de votre activité",
      icon: TableProperties,
    },
    {
      title: "Profil",
      href: "/owner/profil",
      description: "Gérer votre profil personnel",
      icon: CircleUser,
    },
    {
      title: "Entreprise",
      href: "/owner/entreprise",
      description: "Gérer vos informations d'entreprise",
      icon: Building2,
    },
  ];

  const isLoading = isCompanyLoading || isProfileLoading || isCompaniesLoading;

  if (isLoading || !user) {
    return <HeaderSkeleton />;
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6">
      <div className="flex w-full items-center justify-between gap-4">
        {/* Left section - Logo and desktop nav */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="h-6" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                {navigationItems.map((item) => (
                  <NavigationMenuItem key={item.title} className="relative">
                    {item.href ? (
                      <Link to={item.href}>
                        <NavigationMenuLink asChild>
                          <Button
                            variant="ghost"
                            className="text-sm font-medium"
                          >
                            {item.title}
                          </Button>
                        </NavigationMenuLink>
                      </Link>
                    ) : (
                      <>
                        <NavigationMenuTrigger className="text-sm font-medium">
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="w-[500px] p-4  ">
                          <div className="grid gap-3">
                            <div className="flex items-center gap-2">
                              {item.icon && <item.icon className="h-5 w-5" />}
                              <p className="font-medium">{item.title}</p>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </NavigationMenuContent>
                      </>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
        </div>

        {/* Mobile title (centered) */}
        <div className="lg:hidden flex-1 text-center">
          <p className="font-semibold">Deep Cortex</p>
        </div>

        {/* Right section - Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2">
            <CompanySelector
              companies={userCompanies}
              selectedCompanyId={selectedCompanyId}
              setSelectedCompanyId={setSelectedCompanyId}
            />
            <ModeToggle />
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1 text-destructive hover:text-destructive"
            onClick={() => logout()}
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Déconnexion</span>
          </Button>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative border-t bg-background shadow-lg animate-in slide-in-from-top-4">
            <div className="container py-4 space-y-3">
              {navigationItems.map((item) => (
                <div key={item.title} className="space-y-1">
                  {item.href ? (
                    <Link
                      to={item.href}
                      className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-accent transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="font-medium">{item.title}</span>
                      <MoveRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  ) : (
                    <div className="px-3 py-2">
                      <p className="font-medium flex items-center gap-2">
                        {item.icon && <item.icon className="h-4 w-4" />}
                        {item.title}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.description}
                      </p>
                    </div>
                  )}
                  {item.items?.map((subItem) => (
                    <Link
                      key={subItem.title}
                      to={subItem.href}
                      className="flex items-center justify-between py-2 px-6 rounded-md text-muted-foreground hover:bg-accent transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span>{subItem.title}</span>
                      <MoveRight className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              ))}

              {/* Mobile-only controls */}
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-sm font-medium">Thème</span>
                  <ModeToggle />
                </div>
                <CompanySelector
                  companies={userCompanies}
                  selectedCompanyId={selectedCompanyId}
                  setSelectedCompanyId={setSelectedCompanyId}
                  className="w-full px-3 py-2"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
