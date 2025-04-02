import { Skeleton } from "@/components/ui/skeleton";
import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeaderSkeleton() {
  return (
    <header className="w-full z-40 fixed top-0 left-0 bg-background my-30 shadow-sm border-b border-slate-200 dark:border-slate-700">
      <div className="container relative mx-auto min-h-20 flex gap-4 flex-row lg:grid lg:grid-cols-3 items-center">
        {/* Desktop Navigation Menu Skeleton */}
        <div className="justify-start items-center gap-4 lg:flex hidden flex-row">
          <NavigationMenu className="flex justify-start items-start">
            <NavigationMenuList className="flex justify-start gap-4 flex-row">
              {/* Navigation Item Skeletons */}
              {[1, 2, 3].map((item) => (
                <Skeleton key={item} className="h-9 w-24 rounded" />
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Logo Skeleton */}
        <div className="flex lg:justify-center">
          <Skeleton className="h-6 w-28" />
        </div>

        {/* User Info and Actions Skeleton */}
        <div className="flex lg:justify-end w-full gap-4">
          {/* User greeting skeleton */}
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>

          {/* Theme toggle skeleton */}
          <Skeleton className="h-9 w-9 rounded-md" />

          {/* Logout button skeleton */}
          <Skeleton className="h-9 w-28 rounded-md" />
        </div>

        {/* Mobile menu button skeleton */}
        <div className="flex w-12 shrink lg:hidden items-end justify-end">
          <Button variant="ghost" disabled className="opacity-50">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
