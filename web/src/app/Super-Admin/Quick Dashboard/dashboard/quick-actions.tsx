

import { Button } from "@/components/ui/button";
import { Plus, Users, Building2, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Nouvel Utilisateur",
      description: "Créer un compte utilisateur",
      icon: Plus,
      onClick: () => navigate("/super-admin/utilisateurs"),
    },
    {
      title: "Gérer Utilisateurs",
      description: "Voir tous les utilisateurs",
      icon: Users,
      onClick: () => navigate("/super-admin/utilisateurs"),
    },
    {
      title: "Entreprises",
      description: "Gérer les entreprises",
      icon: Building2,
      onClick: () => navigate("/super-admin/entreprises"),
    },
    {
      title: "Documents",
      description: "Gérer les documents",
      icon: FileText,
      onClick: () => navigate("/super-admin/documents"),
    },
  ];

  return (
    <div className="space-y-3">
      {actions.map((action, index) => (
        <Button
          key={index}
          variant="outline"
          className="w-full justify-start h-auto p-4"
          onClick={action.onClick}
        >
          <action.icon className="mr-3 h-4 w-4" />
          <div className="text-left">
            <div className="font-medium">{action.title}</div>
            <div className="text-xs text-muted-foreground">
              {action.description}
            </div>
          </div>
        </Button>
      ))}
    </div>
  );
}
