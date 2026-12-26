import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Menu, MoveRight, X, Building, LogOut } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ModeToggle } from "@/app/Commen-Pages/ModeToggle";
import { useGetProfile } from "@/Hooks/Service/Pending/Use-User";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { useLogout } from "@/Hooks/Service/Commen/Use-Auth";
import { Badge } from "@/components/ui/badge";
import HeaderSkeleton from "./HeaderSkeleton";

export default function Header() {
  const { data: user, isLoading } = useGetProfile(UserId() as string);
  const { mutate: logout } = useLogout();

  const onLogout = () => {
    logout();
  };

  const navigationItems = [
    {
      title: "Home",
      href: "/pending/select-company",
      description: "Choisir une entreprise ou en créer une nouvelle",
    },
    {
      title: "Profil",
      description: "Gérer votre profil et vos informations personnelles",
      href: "/pending/profile",
    },
    {
      title: "Company",
      description: "Gérer votre entreprise et vos informations",
      items: [
        {
          title: "ajouter une entreprise",
          href: "/pending/add-company",
          icon: Building,
        },
      ],
    },
  ];

  const [isOpen, setOpen] = useState(false);

  if (isLoading || !user) {
    return <HeaderSkeleton />;
  }

  return (
    <header className="w-full z-40 fixed top-0 left-0 bg-background my-30 shadow-sm border-b border-slate-200 dark:border-slate-700">
      <div className="container relative mx-auto min-h-20 flex gap-4 flex-row lg:grid lg:grid-cols-3 items-center">
        <div className="justify-start items-center gap-4 lg:flex hidden flex-row">
          <NavigationMenu className="flex justify-start items-start">
            <NavigationMenuList className="flex justify-start gap-4 flex-row">
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item.title}>
                  {item.href ? (
                    <Link to={item.href}>
                      <NavigationMenuLink asChild>
                        <Button variant="ghost">{item.title}</Button>
                      </NavigationMenuLink>
                    </Link>
                  ) : (
                    <>
                      <NavigationMenuTrigger className="font-medium text-sm">
                        {item.title}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="!w-[450px] p-4">
                        <div className="flex flex-col lg:grid grid-cols-2 gap-4">
                          <div className="flex flex-col h-full justify-between">
                            <div className="flex flex-col">
                              <p className="text-base flex items-center gap-2">
                                {item.title}
                              </p>
                              <p className="text-muted-foreground text-sm">
                                {item.description}
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-col text-sm h-full justify-end">
                            {item.items?.map((subItem) => (
                              <Link to={subItem.href} key={subItem.title}>
                                <NavigationMenuLink className="flex flex-row justify-between items-center hover:bg-muted py-2 px-4 rounded">
                                  <span>{subItem.title}</span>
                                  <MoveRight className="w-4 h-4 text-muted-foreground" />
                                </NavigationMenuLink>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="flex lg:justify-center">
          <p className="font-semibold">Deep Cortex</p>
        </div>
        <div className="flex lg:justify-end w-full gap-4">
          <div className="text-sm">
            Bonjour,{" "}
            <span className="font-semibold">
              {user?.User?.Email?.split("@")[0]}
            </span>
            <span className="ml-2 px-2  text-xs rounded-full bg-primary-foreground/20">
              <Badge>En attente</Badge>
            </span>
          </div>

          <ModeToggle />
          <Button
            variant="destructive"
            size="sm"
            className="flex items-center gap-2"
            onClick={onLogout}
          >
            <LogOut size={16} />
            <span>Déconnexion</span>
          </Button>
        </div>
        <div className="flex w-12 shrink lg:hidden items-end justify-end">
          <Button variant="ghost" onClick={() => setOpen(!isOpen)}>
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          {isOpen && (
            <div className="absolute top-20 border-t flex flex-col w-full right-0 bg-background shadow-lg py-4 container gap-8">
              {navigationItems.map((item) => (
                <div key={item.title}>
                  <div className="flex flex-col gap-2">
                    {item.href ? (
                      <Link
                        to={item.href}
                        className="flex justify-between items-center"
                        onClick={() => setOpen(false)}
                      >
                        <span className="text-lg">{item.title}</span>
                        <MoveRight className="w-4 h-4 stroke-1 text-muted-foreground" />
                      </Link>
                    ) : (
                      <p className="text-lg">{item.title}</p>
                    )}
                    {item.items &&
                      item.items.map((subItem) => (
                        <Link
                          key={subItem.title}
                          to={subItem.href}
                          className="flex justify-between items-center"
                          onClick={() => setOpen(false)}
                        >
                          <span className="text-muted-foreground">
                            {subItem.title}
                          </span>
                          <MoveRight className="w-4 h-4 stroke-1" />
                        </Link>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
