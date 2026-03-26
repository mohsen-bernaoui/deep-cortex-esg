import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { User, LogOut, ChevronsUpDown, Settings } from "lucide-react";
import { useLogout } from "@/Hooks/Service/Commen/Use-Auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { useGetProfile } from "@/Hooks/Service/Owner/Use-User";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppSelector } from "@/Redux/Store";

const menuItems = [
  {
    title: "Mon Profile",
    url: "/owner/profil",
    icon: User,
  },
  {
    title: "Paramètres",
    url: "/owner/paramètres/sécurité",
    icon: Settings,
  },
];

export default function SideBarFooter() {
  const { mutate: logout } = useLogout();
  const userId = UserId() as string;
  const { isLoading } = useGetProfile(userId);
  const userInformation = useAppSelector(
    (state) => state.UserInformation.userInformation
  );
  const user = useAppSelector((state) => state.User.user);
  const handleLogout = () => {
    logout();
  };

  // Extract user information from the nested response
  const userEmail = user?.Email;
  const firstName = userInformation?.Firstname;
  const lastName = userInformation?.Lastname;

  const initials = `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`;

  if (isLoading) {
    return (
      <SidebarFooter className="absolute bottom-0 left-0 right-0 bg-background">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="justify-start">
              <div className="flex items-center gap-3 w-full">
                <Skeleton className="h-8 w-8 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
                <Skeleton className="h-4 w-4" />
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    );
  }

  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage
                    src={`https://api.dicebear.com/6.x/initials/svg?seed=${initials}&backgroundColor=00C000&radius=20`}
                    alt={firstName ?? "User"}
                  />
                  <AvatarFallback className="rounded-lg">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">
                    {firstName ?? "Utilisateur"}
                    {lastName && ` ${lastName}`}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {userEmail}
                  </span>
                </div>
                <ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="top"
              className="min-w-[240px] p-2"
              sideOffset={8}
              align="center"
            >
              {menuItems.map((item) => (
                <DropdownMenuItem key={item.title} asChild>
                  <Link
                    to={item.url}
                    className="flex items-center px-3 py-2.5 text-sm rounded hover:bg-accent hover:text-accent-foreground"
                  >
                    <item.icon className="w-4 h-4 mr-3" />
                    {item.title}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem
                onClick={handleLogout}
                className="flex items-center px-3 py-2.5 text-sm rounded text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive"
              >
                <LogOut className="w-4 h-4 mr-3" />
                Déconnexion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
}
