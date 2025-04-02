import { useState } from "react";
import { Bell, Menu } from "lucide-react";
import type { Notification } from "../Types";
import { mockNotifications } from "../mock-data";
import { useGetUser } from "@/hooks/Service/User/Use-User";
import { UserId } from "@/Utils/Routes";
import { Button } from "@/components/ui/button";

export function Header() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const id = UserId();

  const { data: user } = useGetUser(id ?? "");
  const initials = user
    ? `${user.firstname?.[0] || ""}${user.lastname?.[0] || ""}`
    : "";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const notifications: Notification[] = mockNotifications;

  return (
    <header className="sticky top-0 z-10 bg-white dark:bg-gray-800 shadow-sm">
      <div className="flex items-center justify-between h-16 px-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-1 rounded-md lg:hidden"
        >
          <Menu className="w-6 h-6 text-gray-600 dark:text-gray-400" />
        </button>
        <div className="flex items-center space-x-4 ml-auto">
          <div className="relative mx-6">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className=" p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 relative"
            >
              <Bell className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 border dark:border-gray-700">
                <div className="px-4 py-2 border-b dark:border-gray-700">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Notifications
                  </h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((notification, index) => (
                    <div
                      key={index}
                      className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {notification.time}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t dark:border-gray-700">
                  <Button className=" bg-white text-xs text-primary-600 dark:text-primary-400 hover:underline">
                    Voir toutes les notifications
                  </Button>
                </div>
              </div>
            )}
          </div>
          <button className="rounded-full border w-8 h-8">
            <img
              src={`https://api.dicebear.com/6.x/initials/svg?seed=${initials}&backgroundColor=00C000&radius=0`}
              width={32}
              height={32}
              className="rounded-full"
              alt="Avatar"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
