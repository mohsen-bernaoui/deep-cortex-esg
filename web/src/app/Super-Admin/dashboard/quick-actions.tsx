import { Button } from "@/components/ui/button";
import { UserPlus, Building, FileCheck } from "lucide-react";
import { Link } from "react-router-dom";

const quickActions = [
  {
    title: "Nouvel Utilisateur",
    description: "Créer un compte utilisateur",
    icon: UserPlus,
    href: "/utilisateurs",
  },
  {
    title: "Nouvelle Entreprise",
    description: "Enregistrer une entreprise",
    icon: Building,
    href: "/entreprises",
  },
  {
    title: "Valider Documents",
    description: "Examiner les documents en attente",
    icon: FileCheck,
    href: "/documents",
  },
];

export function QuickActions() {
  return (
    <div className="space-y-3">
      {quickActions.map((action) => (
        <Button
          key={action.title}
          variant="outline"
          className="w-full justify-start h-auto p-4"
          asChild
        >
          <Link to={action.href}>
            <action.icon className="mr-3 h-4 w-4" />
            <div className="text-left">
              <div className="font-medium">{action.title}</div>
              <div className="text-sm text-muted-foreground">
                {action.description}
              </div>
            </div>
          </Link>
        </Button>
      ))}
    </div>
  );
}
