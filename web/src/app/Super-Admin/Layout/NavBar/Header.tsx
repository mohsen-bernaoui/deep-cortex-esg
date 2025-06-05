import { Settings, User, LogOut, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ModeToggle } from "@/app/Commen-Pages/ModeToggle";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useGetProfile } from "@/Hooks/Service/Super Admin/Use-Profile";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { useLogout } from "@/Hooks/Service/Commen/Use-Auth";

const quickActions = [
  {
    title: "Nouveau Utilisateur",
    to: "/super-admin/utilisateurs/nouveau",
    description: "Créer un nouveau compte utilisateur",
  },
  {
    title: "Nouvelle Entreprise",
    to: "/super-admin/entreprises/nouvelle",
    description: "Ajouter une nouvelle entreprise",
  },
  {
    title: "Rapport Système",
    to: "/super-admin/rapports",
    description: "Générer un rapport système",
  },
  {
    title: "Gestion Documents",
    to: "/super-admin/documents",
    description: "Gérer les documents système",
  },
];

export default function AdminHeader() {
  const { mutate: logout } = useLogout();
  const handleLogout = () => {
    logout();
  };
  const userid = UserId();
  const { data: profileData, isLoading } = useGetProfile(userid);

  // Extract user information from API response
  const user = profileData?.User;
  const userInfo = profileData?.UserInformation;
  const superAdminPerms = profileData?.SuperAdmin;

  // Generate user initials
  const getInitials = () => {
    if (userInfo?.Firstname && userInfo?.Lastname) {
      return `${userInfo.Firstname[0]}${userInfo.Lastname[0]}`.toUpperCase();
    }
    return "SA";
  };

  // Format user display name
  const getDisplayName = () => {
    if (userInfo?.Firstname && userInfo?.Lastname) {
      return `${userInfo.Firstname} ${userInfo.Lastname}`;
    }
    return "Super Administrateur";
  };

  // Format last login
  const formatLastLogin = (lastLogin: string) => {
    if (!lastLogin) return "Jamais connecté";
    const date = new Date(lastLogin);
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) return "À l'instant";
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `Il y a ${diffInDays} jour${diffInDays > 1 ? "s" : ""}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <SidebarTrigger className="-ml-1" />

          {/* Navigation Menu for Quick Actions */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium bg-muted/50 hover:bg-muted">
                  Actions Rapides
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[500px] gap-3 p-4 md:grid-cols-2">
                    {quickActions.map((action) => (
                      <li key={action.title}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={action.to}
                            className={cn(
                              "block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground border border-border/50"
                            )}
                          >
                            <div className="text-sm font-medium leading-none">
                              {action.title}
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {action.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3 ml-auto">
          <ModeToggle />

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-10 w-10 rounded-full ring-2 ring-transparent hover:ring-muted transition-all"
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/placeholder.svg" alt="Avatar" />
                  <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                    {getInitials()}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-72" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-2 p-2">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/placeholder.svg" alt="Avatar" />
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold text-lg">
                        {getInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-semibold leading-none">
                        {isLoading ? "Chargement..." : getDisplayName()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {isLoading ? "..." : user?.Email || "admin@example.com"}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <div
                          className={`h-2 w-2 rounded-full ${
                            user?.Active ? "bg-green-500" : "bg-red-500"
                          }`}
                        />
                        <span className="text-xs text-muted-foreground">
                          {user?.Active ? "Actif" : "Inactif"}
                        </span>
                      </div>
                    </div>
                  </div>
                  {user?.LastLogin && (
                    <div className="text-xs text-muted-foreground bg-muted/50 rounded-md p-2">
                      Dernière connexion: {formatLastLogin(user.LastLogin)}
                    </div>
                  )}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  to="/super-admin/profil"
                  className="flex items-center gap-3 p-3"
                >
                  <User className="h-4 w-4" />
                  <div>
                    <div className="font-medium">Mon Profil</div>
                    <div className="text-xs text-muted-foreground">
                      Gérer vos informations
                    </div>
                  </div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  to="/super-admin/permissions"
                  className="flex items-center gap-3 p-3"
                >
                  <Shield className="h-4 w-4" />
                  <div>
                    <div className="font-medium">Permissions</div>
                    <div className="text-xs text-muted-foreground">
                      Contrôle d'accès
                    </div>
                  </div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  to="/super-admin/parametres"
                  className="flex items-center gap-3 p-3"
                >
                  <Settings className="h-4 w-4" />
                  <div>
                    <div className="font-medium">Paramètres</div>
                    <div className="text-xs text-muted-foreground">
                      Configuration système
                    </div>
                  </div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-red-600 p-3 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950"
              >
                <LogOut className="mr-3 h-4 w-4" />
                <div>
                  <div className="font-medium">Déconnexion</div>
                  <div className="text-xs opacity-70">Fermer la session</div>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
