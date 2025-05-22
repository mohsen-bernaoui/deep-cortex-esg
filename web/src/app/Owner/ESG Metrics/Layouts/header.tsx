

import type React from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { Menu, X, Bell, Sun, Moon } from "lucide-react"
import { Button } from "./ui/button"
import { Avatar, AvatarFallback } from "./ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { useTheme } from "./theme-provider"
import type { RootState } from "../redux/store"

interface HeaderProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const { theme, setTheme } = useTheme()
  const currentMetrics = useSelector((state: RootState) => state.esgMetrics.currentMetrics)

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <div className="flex items-center">
        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="mr-4 md:hidden">
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
        <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
          {currentMetrics
            ? `${currentMetrics.company} - ${currentMetrics.year} Q${currentMetrics.quarter}`
            : "Tableau de Bord ESG"}
        </h1>
      </div>
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" className="text-gray-500 dark:text-gray-400">
          <Bell className="w-5 h-5" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-gray-500 dark:text-gray-400">
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>Mode Clair</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>Mode Sombre</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>Système</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Link to="/profile">
          <Avatar>
            <AvatarFallback className="bg-green-600 text-white">AD</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  )
}

export default Header
