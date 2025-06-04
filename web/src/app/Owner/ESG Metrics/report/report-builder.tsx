import { useRef, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useReportStore } from "@/lib/report-store";
import { DraggableReportItem } from "./draggable-report-item";
import { ReportComponentRenderer } from "./report-component-renderer";
import {
  Download,
  FileText,
  Loader2,
  Trash2,
  BarChart3,
  Leaf,
  Users,
  Building2,
  PieChart,
  MoveHorizontal,
} from "lucide-react";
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
      // Create a new jsPDF instance with metadata
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // Add document metadata that will be embedded in the PDF properties
      pdf.setProperties({
        title: "Rapport ESG",
        subject: "Rapport Environnemental, Social et de Gouvernance",
        author: "Mohsen Bernaoui",
        keywords: "ESG, environnement, social, gouvernance",
        creator: "Mohsen Bernaoui",
        owner: "Mohsen Bernaoui",
        email: "REDACTED",
        linkedin: "https://www.linkedin.com/in/mohsen-bernaoui-94846b274/",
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

      // Group model components by target name for better organization
      const modelComponents = reportItems.filter(
        (item) => item.isModelSpecific
      );
      const dashboardComponents = reportItems.filter(
        (item) => !item.isModelSpecific
      );

      // Group models by target name
      const modelsByTarget = modelComponents.reduce((acc, item) => {
        const targetName =
          item.targetName || item.modelData?.target_name || "Unknown";
        if (!acc[targetName]) {
          acc[targetName] = [];
        }
        acc[targetName].push(item);
        return acc;
      }, {} as Record<string, any[]>);

      // Get all report item elements
      const reportElements =
        reportRef.current.querySelectorAll("[data-report-item]");

      let pageIndex = 0;

      // Add dashboard components first
      for (let i = 0; i < dashboardComponents.length; i++) {
        const dashboardItem = dashboardComponents[i];
        const element = Array.from(reportElements).find(
          (el) => el.getAttribute("data-item-id") === dashboardItem.id
        ) as HTMLElement;

        if (element) {
          if (pageIndex > 0) {
            pdf.addPage();
          } else {
            pdf.addPage();
          }

          try {
            const canvas = await html2canvas(element, {
              scale: 2,
              useCORS: true,
              allowTaint: true,
              backgroundColor: "#ffffff",
            });

            const imgWidth = 190;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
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
            pdf.setFontSize(12);
            pdf.text(
              `Erreur lors de la capture du composant: ${dashboardItem.title}`,
              10,
              30
            );
          }
          pageIndex++;
        }
      }

      // Add model components grouped by target name
      for (const [targetName, targetModels] of Object.entries(modelsByTarget)) {
        // Add a section header for each target
        if (pageIndex > 0) {
          pdf.addPage();
        } else {
          pdf.addPage();
        }

        pdf.setFontSize(18);
        pdf.text(`Modèles pour: ${targetName}`, 105, 30, { align: "center" });

        // Add RAG description if available (only once per target)
        const firstModel = targetModels[0];
        if (firstModel?.modelData?.rag_analysis?.generated_text) {
          pdf.setFontSize(10);
          const ragText = firstModel.modelData.rag_analysis.generated_text;
          const splitText = pdf.splitTextToSize(ragText, 170);
          pdf.text(splitText, 20, 50);
        }

        pageIndex++;

        // Add each model component for this target
        for (const modelItem of targetModels) {
          const element = Array.from(reportElements).find(
            (el) => el.getAttribute("data-item-id") === modelItem.id
          ) as HTMLElement;

          if (element) {
            pdf.addPage();

            try {
              const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: "#ffffff",
              });

              const imgWidth = 190;
              const imgHeight = (canvas.height * imgWidth) / canvas.width;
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
              pdf.setFontSize(12);
              pdf.text(
                `Erreur lors de la capture du composant: ${modelItem.title}`,
                10,
                30
              );
            }
            pageIndex++;
          }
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

  // Separate model-specific and dashboard components
  const dashboardComponents = reportItems.filter(
    (item) => !item.isModelSpecific
  );
  const modelComponents = reportItems.filter((item) => item.isModelSpecific);

  // Group model components by target name for display
  const modelsByTarget = modelComponents.reduce((acc, item) => {
    const targetName =
      item.targetName || item.modelData?.target_name || "Unknown";
    if (!acc[targetName]) {
      acc[targetName] = [];
    }
    acc[targetName].push(item);
    return acc;
  }, {} as Record<string, any[]>);

  // Get counts by category
  const environmentCount = reportItems.filter(
    (item) => item.category === "environment"
  ).length;
  const socialCount = reportItems.filter(
    (item) => item.category === "social"
  ).length;
  const governanceCount = reportItems.filter(
    (item) => item.category === "governance"
  ).length;
  const generalCount = reportItems.filter(
    (item) => item.category === "general"
  ).length;

  // Category color mapping
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "environment":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "social":
        return "bg-sky-100 text-sky-800 border-sky-200";
      case "governance":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "general":
        return "bg-amber-100 text-amber-800 border-amber-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  // Category icon mapping
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "environment":
        return <Leaf className="w-3.5 h-3.5" />;
      case "social":
        return <Users className="w-3.5 h-3.5" />;
      case "governance":
        return <Building2 className="w-3.5 h-3.5" />;
      case "general":
        return <PieChart className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  if (reportItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center py-16 max-w-2xl mx-auto">
          <div className="bg-muted/30 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-3">
            Aucun élément dans le rapport
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Ajoutez des composants à votre rapport depuis les tableaux de bord
            ESG ou les modèles spécifiques
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-green-600 hover:bg-green-700"
            >
              <Link to="/owner/esg-metrics/esg-dashboard">
                <PieChart className="w-4 h-4 mr-2" />
                Tableau de bord Général
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/owner/esg-metrics/environment-dashboard">
                <Leaf className="w-4 h-4 mr-2" />
                Environnement
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/owner/esg-metrics/social-dashboard">
                <Users className="w-4 h-4 mr-2" />
                Social
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/owner/esg-metrics/governance-dashboard">
                <Building2 className="w-4 h-4 mr-2" />
                Gouvernance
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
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
              className="border-red-200 hover:bg-red-50 text-red-600 hover:text-red-700"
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
        <Card className="mb-8 overflow-hidden border-green-100">
          <CardHeader className="bg-green-50 border-b border-green-100">
            <CardTitle className="flex items-center gap-2 text-green-800">
              <PieChart className="w-5 h-5" />
              Résumé du Rapport
            </CardTitle>
            <CardDescription>
              Vue d'ensemble des composants inclus dans votre rapport
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center border border-gray-100">
                <div className="text-2xl font-bold text-gray-700">
                  {reportItems.length}
                </div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
              <div className="bg-emerald-50 rounded-lg p-4 text-center border border-emerald-100">
                <div className="text-2xl font-bold text-emerald-700">
                  {environmentCount}
                </div>
                <div className="text-sm text-emerald-600 flex items-center justify-center gap-1">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>Environnement</span>
                </div>
              </div>
              <div className="bg-sky-50 rounded-lg p-4 text-center border border-sky-100">
                <div className="text-2xl font-bold text-sky-700">
                  {socialCount}
                </div>
                <div className="text-sm text-sky-600 flex items-center justify-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  <span>Social</span>
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center border border-purple-100">
                <div className="text-2xl font-bold text-purple-700">
                  {governanceCount}
                </div>
                <div className="text-sm text-purple-600 flex items-center justify-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Gouvernance</span>
                </div>
              </div>
              <div className="bg-amber-50 rounded-lg p-4 text-center border border-amber-100">
                <div className="text-2xl font-bold text-amber-700">
                  {generalCount}
                </div>
                <div className="text-sm text-amber-600 flex items-center justify-center gap-1">
                  <PieChart className="w-3.5 h-3.5" />
                  <span>Général</span>
                </div>
              </div>
              <div className="bg-indigo-50 rounded-lg p-4 text-center border border-indigo-100">
                <div className="text-2xl font-bold text-indigo-700">
                  {modelComponents.length}
                </div>
                <div className="text-sm text-indigo-600 flex items-center justify-center gap-1">
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Modèles</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Model Components Section - Grouped by Target */}
        {Object.keys(modelsByTarget).length > 0 && (
          <Card className="mb-6 border-indigo-100">
            <CardHeader className="bg-indigo-50 border-b border-indigo-100">
              <CardTitle className="flex items-center gap-2 text-indigo-800">
                <BarChart3 className="w-5 h-5" />
                Composants de Modèles par Cible ({modelComponents.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {Object.entries(modelsByTarget).map(([targetName, models]) => (
                <div key={targetName} className="mb-6 last:mb-0">
                  <h3 className="font-semibold text-lg mb-3 text-indigo-700">
                    {targetName}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {models.map((item) => (
                      <div
                        key={item.id}
                        className={`p-4 border rounded-lg flex items-start gap-3 ${getCategoryColor(
                          item.category
                        )}`}
                      >
                        <div className="bg-white p-2 rounded-md">
                          {getCategoryIcon(item.category)}
                        </div>
                        <div>
                          <div className="font-medium">{item.title}</div>
                          <div className="text-xs mt-1 opacity-80">
                            {item.targetName}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {models[0]?.modelData?.rag_analysis?.generated_text && (
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm text-blue-800 font-medium">
                        Analyse IA disponible
                      </p>
                      <p className="text-xs text-blue-600 mt-1">
                        Cette cible dispose d'une analyse générée par IA qui
                        sera incluse dans le PDF
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Drag instruction */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-6 flex items-center gap-2 text-sm text-blue-700">
          <MoveHorizontal className="w-4 h-4 flex-shrink-0" />
          <p>Glissez et déposez les éléments pour réorganiser votre rapport</p>
        </div>

        {/* Report Content */}
        <div ref={reportRef} className="space-y-6">
          {reportItems.map((item, index) => (
            <div key={item.id} data-report-item data-item-id={item.id}>
              <DraggableReportItem item={item} index={index}>
                <Card
                  className={`border-l-4 ${
                    item.category === "environment"
                      ? "border-l-emerald-500"
                      : item.category === "social"
                      ? "border-l-sky-500"
                      : item.category === "governance"
                      ? "border-l-purple-500"
                      : "border-l-amber-500"
                  }`}
                >
                  <div className="p-1">
                    <Badge
                      variant="outline"
                      className={`mb-2 ${getCategoryColor(
                        item.category
                      )} flex items-center gap-1`}
                    >
                      {getCategoryIcon(item.category)}
                      {item.category === "environment"
                        ? "Environnement"
                        : item.category === "social"
                        ? "Social"
                        : item.category === "governance"
                        ? "Gouvernance"
                        : "Général"}
                    </Badge>
                    <ReportComponentRenderer item={item} />
                  </div>
                </Card>
              </DraggableReportItem>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <Card className="mt-8 border-gray-200">
          <CardHeader className="bg-gray-50 border-b border-gray-100">
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Instructions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MoveHorizontal className="w-4 h-4 mt-0.5 text-gray-500" />
                <span>
                  Utilisez les poignées de glissement pour réorganiser les
                  composants
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Trash2 className="w-4 h-4 mt-0.5 text-gray-500" />
                <span>
                  Cliquez sur le bouton X pour supprimer un composant du rapport
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Download className="w-4 h-4 mt-0.5 text-gray-500" />
                <span>
                  Le PDF sera généré avec tous les composants dans l'ordre
                  affiché
                </span>
              </li>
              <Separator className="my-3" />
              <li className="flex items-start gap-2">
                <BarChart3 className="w-4 h-4 mt-0.5 text-gray-500" />
                <span>
                  Les modèles sont groupés par cible dans le PDF avec leur
                  analyse IA
                </span>
              </li>
              <li className="flex items-start gap-2">
                <PieChart className="w-4 h-4 mt-0.5 text-gray-500" />
                <span>
                  Combinez des composants de différentes catégories pour un
                  rapport complet
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </DndProvider>
  );
}
