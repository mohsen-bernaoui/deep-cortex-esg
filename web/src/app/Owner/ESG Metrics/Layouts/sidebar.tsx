

import React from "react"
import { NavLink } from "react-router-dom"
import { cn } from "../lib/utils"
import { Leaf, Users, Building2, FileText, Home, ChevronRight, ChevronDown } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible"
import { Button } from "./ui/button"

interface SidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
}

const Sidebar: React.FC<SidebarProps> = ({ open, setOpen }) => {
  const [environmentOpen, setEnvironmentOpen] = React.useState(false)
  const [socialOpen, setSocialOpen] = React.useState(false)
  const [governanceOpen, setGovernanceOpen] = React.useState(false)

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-20 flex flex-col w-64 h-full px-4 py-8 overflow-y-auto bg-white border-r dark:bg-gray-800 dark:border-gray-700 transition-transform",
        open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
      )}
    >
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">ESG Metrics</h2>
        <Button variant="ghost" size="icon" onClick={() => setOpen(false)} className="md:hidden">
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex flex-col flex-1 space-y-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            cn(
              "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
              isActive
                ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                : "hover:bg-gray-100 dark:hover:bg-gray-700",
            )
          }
        >
          <Home className="w-5 h-5 mr-3" />
          <span>Tableau de Bord Général</span>
        </NavLink>

        <Collapsible open={environmentOpen} onOpenChange={setEnvironmentOpen} className="w-full">
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center justify-between w-full px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <div className="flex items-center">
                <Leaf className="w-5 h-5 mr-3" />
                <span>Environnement</span>
              </div>
              {environmentOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pl-12 space-y-1">
            <NavLink
              to="/environment"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Vue Générale
            </NavLink>
            <NavLink
              to="/environment/emissions"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Émissions
            </NavLink>
            <NavLink
              to="/environment/energy"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Énergie
            </NavLink>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible open={socialOpen} onOpenChange={setSocialOpen} className="w-full">
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center justify-between w-full px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-3" />
                <span>Social</span>
              </div>
              {socialOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pl-12 space-y-1">
            <NavLink
              to="/social"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Vue Générale
            </NavLink>
            <NavLink
              to="/social/diversity"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Diversité
            </NavLink>
            <NavLink
              to="/social/health"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Santé et Sécurité
            </NavLink>
          </CollapsibleContent>
        </Collapsible>

        <Collapsible open={governanceOpen} onOpenChange={setGovernanceOpen} className="w-full">
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center justify-between w-full px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <div className="flex items-center">
                <Building2 className="w-5 h-5 mr-3" />
                <span>Gouvernance</span>
              </div>
              {governanceOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="pl-12 space-y-1">
            <NavLink
              to="/governance"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Vue Générale
            </NavLink>
            <NavLink
              to="/governance/ethics"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Éthique
            </NavLink>
            <NavLink
              to="/governance/compliance"
              className={({ isActive }) =>
                cn(
                  "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
                  isActive
                    ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                    : "hover:bg-gray-100 dark:hover:bg-gray-700",
                )
              }
            >
              Conformité
            </NavLink>
          </CollapsibleContent>
        </Collapsible>

        <NavLink
          to="/report-builder"
          className={({ isActive }) =>
            cn(
              "flex items-center px-4 py-2 text-gray-700 rounded-lg dark:text-gray-200",
              isActive
                ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-100"
                : "hover:bg-gray-100 dark:hover:bg-gray-700",
            )
          }
        >
          <FileText className="w-5 h-5 mr-3" />
          <span>Générateur de Rapports</span>
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
