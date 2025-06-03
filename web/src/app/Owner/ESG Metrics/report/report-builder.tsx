import { useRef, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useReportStore } from "@/lib/report-store";
import { DraggableReportItem } from "./draggable-report-item";
import { ReportComponentRenderer } from "./report-component-renderer";
import { Download, FileText, Loader2, Trash2 } from "lucide-react";
import { useAppSelector } from "@/Redux/Store";
import { Link } from "react-router-dom";

export default function ReportPreview() {
  const { reportItems, clearReport } = useReportStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.currentMetrics
  );

  const generatePDF = async () => {
    if (!reportRef.current || reportItems.length === 0) return;

    setIsGenerating(true);

    try {
      // Create a new jsPDF instance
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // Add title page
      pdf.setFontSize(24);
      pdf.text("Rapport ESG", 105, 50, { align: "center" });

      pdf.setFontSize(16);
      pdf.text("Rapport Environnemental, Social et de Gouvernance", 105, 70, {
        align: "center",
      });

      pdf.setFontSize(12);
      const currentDate = new Date().toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      pdf.text(`Généré le ${currentDate}`, 105, 90, { align: "center" });

      if (currentMetricsArray) {
        pdf.text(
          `Score Environnement: ${
            currentMetricsArray.environment_score?.toFixed(1) || "N/A"
          }/100`,
          105,
          110,
          {
            align: "center",
          }
        );
        pdf.text(
          `Score Social: ${
            currentMetricsArray.social_score?.toFixed(1) || "N/A"
          }/100`,
          105,
          125,
          {
            align: "center",
          }
        );
        pdf.text(
          `Score Gouvernance: ${
            currentMetricsArray.governance_score?.toFixed(1) || "N/A"
          }/100`,
          105,
          140,
          {
            align: "center",
          }
        );
        pdf.text(
          `Score Global: ${
            currentMetricsArray.overall_esg_score?.toFixed(1) || "N/A"
          }/100`,
          105,
          155,
          {
            align: "center",
          }
        );
      }

      // Get all report item elements
      const reportElements =
        reportRef.current.querySelectorAll("[data-report-item]");

      for (let i = 0; i < reportElements.length; i++) {
        const element = reportElements[i] as HTMLElement;

        // Add new page for each component (except first one which goes on title page)
        if (i > 0) {
          pdf.addPage();
        } else {
          pdf.addPage();
        }

        try {
          // Capture the element as canvas
          const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: "#ffffff",
          });

          // Calculate dimensions to fit A4
          const imgWidth = 190; // A4 width minus margins
          const imgHeight = (canvas.height * imgWidth) / canvas.width;

          // Add the image to PDF
          const imgData = canvas.toDataURL("image/png");
          pdf.addImage(
            imgData,
            "PNG",
            10,
            20,
            imgWidth,
            Math.min(imgHeight, 250)
          );
        } catch (error) {
          console.error("Error capturing element:", error);
          // Add error message to PDF
          pdf.setFontSize(12);
          pdf.text(
            `Erreur lors de la capture du composant: ${
              reportItems[i]?.title || "Composant inconnu"
            }`,
            10,
            30
          );
        }
      }

      // Save the PDF
      pdf.save(`rapport-esg-${new Date().toISOString().split("T")[0]}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Erreur lors de la génération du PDF. Veuillez réessayer.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (reportItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">
            Aucun élément dans le rapport
          </h2>
          <p className="text-muted-foreground mb-6">
            Ajoutez des composants à votre rapport depuis les tableaux de bord
            ESG
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Button asChild>
              <Link to="/owner/esg-metrics/esg-dashboard">Tableau de bord Général</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/owner/esg-metrics/environment-dashboard">
                Tableau de bord Environnement
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/owner/esg-metrics/social-dashboard">Tableau de bord Social</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/owner/esg-metrics/governance-dashboard">
                Tableau de bord Gouvernance
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Aperçu du Rapport ESG</h1>
            <p className="text-muted-foreground mt-2">
              Prévisualisez et téléchargez votre rapport ESG personnalisé
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={clearReport}
              disabled={isGenerating}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Vider le rapport
            </Button>
            <Button
              onClick={generatePDF}
              disabled={isGenerating}
              className="bg-green-600 hover:bg-green-700"
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              {isGenerating ? "Génération..." : "Télécharger PDF"}
            </Button>
          </div>
        </div>

        {/* Report Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Résumé du Rapport</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-600">
                  {reportItems.length}
                </div>
                <div className="text-sm text-muted-foreground">
                  Composants inclus
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {
                    reportItems.filter(
                      (item) => item.category === "environment"
                    ).length
                  }
                </div>
                <div className="text-sm text-muted-foreground">
                  Environnement
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {
                    reportItems.filter((item) => item.category === "social")
                      .length
                  }
                </div>
                <div className="text-sm text-muted-foreground">Social</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {
                    reportItems.filter((item) => item.category === "governance")
                      .length
                  }
                </div>
                <div className="text-sm text-muted-foreground">Gouvernance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">
                  {
                    reportItems.filter((item) => item.category === "general")
                      .length
                  }
                </div>
                <div className="text-sm text-muted-foreground">Général</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Report Content */}
        <div ref={reportRef} className="space-y-6">
          {reportItems.map((item, index) => (
            <div key={item.id} data-report-item>
              <DraggableReportItem item={item} index={index}>
                <ReportComponentRenderer item={item} />
              </DraggableReportItem>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>
                Utilisez les poignées de glissement pour réorganiser les
                composants
              </li>
              <li>
                Cliquez sur le bouton X pour supprimer un composant du rapport
              </li>
              <li>
                Le PDF sera généré avec tous les composants dans l'ordre affiché
              </li>
              <li>
                Chaque composant sera placé sur une page séparée dans le PDF
              </li>
              <li>
                Combinez des composants de différentes catégories
                (Environnement, Social, Gouvernance, Général) pour un rapport
                complet
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </DndProvider>
  );
}
