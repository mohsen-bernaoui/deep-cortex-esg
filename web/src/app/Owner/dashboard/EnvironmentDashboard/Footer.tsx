import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
export default function Footer() {
  return (
    <Card className="text-left">
      <CardHeader>
        <CardTitle>Politiques Environnementales</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-5 space-y-2">
          <li>Politique Générale - Environnement</li>
          <li>Politique Générale - Changement Climatique</li>
          <li>Biodiversité</li>
          <li>Gestion des Matériaux et Économie Circulaire</li>
        </ul>
        <p className="mt-4">
          Pour plus de détails sur nos politiques environnementales, veuillez
          consulter notre rapport annuel.
        </p>
      </CardContent>
    </Card>
  );
}
