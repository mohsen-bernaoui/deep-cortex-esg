import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default function Footer() {
  return (
    <Card className="text-left">
      <CardHeader>
        <CardTitle>Politiques Sociales</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-5 space-y-2">
          <li>Anti-discrimination</li>
          <li>Politique générale de Santé et Sécurité au Travail</li>
          <li>Droits de l'Homme</li>
          <li>Accords et Négociations Collectives</li>
          <li>Engagement envers les communautés locales</li>
        </ul>
        <p className="mt-4">
          Pour plus de détails sur nos politiques sociales, veuillez consulter
          notre rapport annuel.
        </p>
      </CardContent>
    </Card>
  );
}
