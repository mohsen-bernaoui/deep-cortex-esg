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
import { useAppSelector } from "@/Redux/Store";

const menuItems = [
  {
    title: "Mon Profile",
    url: "/employee/profil",
    icon: User,
  },
  {
    title: "Paramètres",
    url: "/employee/settings/sécurité",
    icon: Settings,
  },
];

export default function SideBarFooter() {
  const { mutate: logout } = useLogout();
  const profileData = useAppSelector((state) => state.UserInformation);

  const handleLogout = () => {
    logout();
  };

  // Extract user information from the nested response
  const userInfo = profileData?.userInformation;
  const userEmail = useAppSelector(
    (state) => state.Employee.employee?.CompanyEmail
  );
  const firstName = userInfo?.Firstname;
  const lastName = userInfo?.Lastname;

  const initials = `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`;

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
              className="w-[--radix-popper-anchor-width] p-1"
            >
              {menuItems.map((item) => (
                <DropdownMenuItem key={item.title} asChild>
                  <Link
                    to={item.url}
                    className="flex items-center px-3 py-2 text-sm rounded hover:bg-accent hover:text-accent-foreground"
                  >
                    <item.icon className="w-4 h-4 mr-3" />
                    {item.title}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem
                onClick={handleLogout}
                className="flex items-center px-3 py-2 text-sm rounded text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive"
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
