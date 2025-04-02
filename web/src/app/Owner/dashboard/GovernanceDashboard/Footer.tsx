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
        <CardTitle>Autres Aspects de Gouvernance</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-5 space-y-2">
          <li>État de droit</li>
          <li>Engagement des parties prenantes</li>
          <li>Approvisionnement responsable</li>
          <li>Reporting ESG</li>
          <li>Accords et négociations collectives</li>
        </ul>
        <p className="mt-4">
          Pour plus de détails sur nos politiques de gouvernance, veuillez
          consulter notre rapport annuel.
        </p>
      </CardContent>
    </Card>
  );
}
