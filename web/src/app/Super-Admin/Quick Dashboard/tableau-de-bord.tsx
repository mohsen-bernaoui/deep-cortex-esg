import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, Building2, FileText, Shield } from "lucide-react";
import { StatsCard } from "./dashboard/stats-card";
import { RecentActivity } from "./dashboard/recent-activity";
import { QuickActions } from "./dashboard/quick-actions";

const TableauDeBord = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tableau de Bord</h1>
        <p className="text-muted-foreground">
          Vue d'ensemble de votre système d'administration
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Utilisateurs Totaux"
          value="1,234"
          description="+20.1% par rapport au mois dernier"
          icon={Users}
        />
        <StatsCard
          title="Entreprises"
          value="89"
          description="+5 nouvelles ce mois"
          icon={Building2}
        />
        <StatsCard
          title="Documents"
          value="2,456"
          description="+12% ce mois"
          icon={FileText}
        />
        <StatsCard
          title="Super Admins"
          value="12"
          description="Actifs"
          icon={Shield}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Activité Récente</CardTitle>
            <CardDescription>
              Les dernières actions effectuées dans le système
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Actions Rapides</CardTitle>
            <CardDescription>
              Raccourcis vers les tâches courantes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <QuickActions />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TableauDeBord;
