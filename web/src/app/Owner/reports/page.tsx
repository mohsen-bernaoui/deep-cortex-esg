import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Download, Loader2, RefreshCw } from "lucide-react";
import { KPITable } from "./components/KPITable";
import { ESGBadge } from "./components/ESGBadge";

export default function Rapports() {
  const [report, setReport] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const generateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const generatedReport =
        "Rapport ESG détaillé\n\nEnvironnement:\n- Réduction des émissions de CO2 de 15% par rapport à l'année précédente\n- Augmentation de l'utilisation d'énergies renouvelables de 20%\n\nSocial:\n- Amélioration de la diversité des employés, atteignant 35% de représentation des minorités\n- Réduction du taux d'accidents du travail de 25%\n\nGouvernance:\n- Mise en place d'un comité d'éthique indépendant\n- Augmentation de la transparence financière, avec 95% des données accessibles publiquement";
      setReport(generatedReport);
      setIsGenerating(false);
    }, 2000);
  };

  const downloadReport = () => {
    setIsDownloading(true);
    setTimeout(() => {
      console.log("Téléchargement du rapport :", report);
      setIsDownloading(false);
      alert("Rapport téléchargé avec succès!");
    }, 1500);
  };

  return (
    <div className="min-h-screen ">
      <main className="container mx-auto py-10 px-4">
        <Card className="shadow-xl ">
          <CardHeader className="border-b border-gray-200 ">
            <CardTitle className="text-3xl font-bold ">
              Rapport ESG
            </CardTitle>
            <CardDescription >
              Générez, éditez et téléchargez votre rapport ESG basé sur les
              données de votre tableau de bord.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4 ">
                  Résumé des KPIs
                </h2>
                <KPITable />
              </section>
              <Separator />

              <section>
                <h2 className="text-2xl font-semibold mb-4 ">
                  Générer le Rapport
                </h2>
                <Button
                  onClick={generateReport}
                  className="w-full bg-green-600 hover:bg-green-700  shadow-md transition duration-200 ease-in-out transform hover:scale-105"
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin " />
                      Génération en cours...
                    </>
                  ) : (
                    <>
                      Générer le Rapport <RefreshCw className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </section>
              {report && (
                <section>
                  <h2 className="text-2xl font-semibold mb-4 ">
                    Rapport Détaillé
                  </h2>
                  <Textarea
                    className="w-full border-gray-300 shadow-md rounded-md"
                    value={report}
                    onChange={(e) => setReport(e.target.value)}
                    rows={10}
                    placeholder="Votre rapport apparaîtra ici..."
                  />
                  <div className="mt-4 flex justify-between items-center">
                    <div className="space-x-2">
                      <ESGBadge type="E" label="Environnement" />
                      <ESGBadge type="S" label="Social" />
                      <ESGBadge type="G" label="Gouvernance" />
                    </div>
                    <Button
                      className="bg-green-500 hover:bg-green-600 shadow-md transition duration-200 ease-in-out transform hover:scale-105"
                      onClick={downloadReport}
                      disabled={isDownloading}
                    >
                      {isDownloading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Téléchargement...
                        </>
                      ) : (
                        <>
                          Télécharger en PDF{" "}
                          <Download className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                  </div>
                </section>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
