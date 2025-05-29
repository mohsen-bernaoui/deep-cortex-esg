import type React from "react";
import { useState } from "react";
import { useReportStore } from "@/lib/report-store";
import { useAppSelector } from "@/Redux/Store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, FileDown, Trash2 } from "lucide-react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

// Import chart components
import { HistoricalTrendsChart } from "../model/charts/historical-trends";
import { ModelComparisonChart } from "../model/charts/model-comparison";
import { ForecastChart } from "../model/charts/forecast-chart";
import { FeatureImportanceChart } from "../model/charts/feature-importance";
import { ModelWeightsChart } from "../model/charts/model-weights";
import { PredictionAccuracyChart } from "../model/charts/prediction-accuracy";
import { PerformanceMetricsChart } from "../model/charts/performance-metrics";
import { ForecastTable } from "../model/tables/forecast-table";
import { ModelDetailsTable } from "../model/tables/model-details-table";
import { FeatureCorrelationChart } from "../model/charts/feature-correlation";
import { YearlyComparisonChart } from "../model/charts/yearly-comparison";
import { EmissionsChart } from "../model/charts/emissions-chart";
import { EnergyDistributionChart } from "../model/charts/energy-distribution";

const DraggableReportItem: React.FC<{
  item: any;
  index: number;
  onRemove: (id: string) => void;
  onMove: (fromIndex: number, toIndex: number) => void;
}> = ({ item, index, onRemove, onMove }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "REPORT_ITEM",
    item: { index },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const [, drop] = useDrop(() => ({
    accept: "REPORT_ITEM",
    hover: (draggedItem: { index: number }) => {
      if (draggedItem.index !== index) {
        onMove(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  }));

  return (
    <div
      ref={(node) => drag(drop(node))}
      style={{ opacity: isDragging ? 0.5 : 1 }}
      className="flex items-center justify-between p-3 border rounded-md bg-background cursor-move"
    >
      <div>
        <p className="font-medium">{item.title}</p>
        <p className="text-xs text-muted-foreground">
          {item.category.charAt(0).toUpperCase() + item.category.slice(1)} -{" "}
          {item.type}
        </p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onRemove(item.id)}
        className="cursor-pointer"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
};

const ReportItemsList: React.FC<{
  items: any[];
  onRemove: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
}> = ({ items, onRemove, onReorder }) => {
  const handleMove = (fromIndex: number, toIndex: number) => {
    onReorder(fromIndex, toIndex);
  };

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <DraggableReportItem
          key={item.id}
          item={item}
          index={index}
          onRemove={onRemove}
          onMove={handleMove}
        />
      ))}
    </div>
  );
};

const ReportItemRenderer: React.FC<{ item: any; modelData: any }> = ({
  item,
  modelData,
}) => {
  if (!modelData) {
    return (
      <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
        <p className="text-muted-foreground">
          Données non disponibles pour {item.title}
        </p>
      </div>
    );
  }

  // Render the appropriate chart based on the item ID
  switch (item.id) {
    case "historical-trends":
    case "historical-trends-large":
      return <HistoricalTrendsChart data={modelData} height={400} />;

    case "model-comparison":
      return <ModelComparisonChart data={modelData} height={400} />;

    case "forecast-chart":
    case "forecast-chart-large":
      return <ForecastChart data={modelData} height={400} />;

    case "feature-importance":
      return <FeatureImportanceChart data={modelData} height={400} />;

    case "model-weights":
    case "model-weights-detailed":
      return <ModelWeightsChart data={modelData} height={400} />;

    case "prediction-accuracy":
      return <PredictionAccuracyChart data={modelData} height={400} />;

    case "performance-metrics":
      return <PerformanceMetricsChart data={modelData} height={400} />;

    case "feature-correlation":
      return <FeatureCorrelationChart data={modelData} height={400} />;

    case "yearly-comparison":
      return <YearlyComparisonChart data={modelData} height={400} />;

    case "emissions-chart":
      return <EmissionsChart data={modelData} height={400} />;

    case "energy-distribution":
      return <EnergyDistributionChart data={modelData} height={400} />;

    case "model-forecast-comparison":
      return (
        <ModelComparisonChart
          data={modelData}
          showForecast={true}
          height={400}
        />
      );

    case "forecast-table":
      return <ForecastTable data={modelData} />;

    case "model-details":
      return <ModelDetailsTable data={modelData} />;

    default:
      return (
        <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
          <p className="text-muted-foreground">Aperçu de {item.title}</p>
        </div>
      );
  }
};

const waitForImagesToLoad = async (element: HTMLElement) => {
  const images = Array.from(element.querySelectorAll("img, canvas"));
  await Promise.all(
    images.map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((resolve) => {
        img.addEventListener("load", resolve);
        img.addEventListener("error", resolve); // Continue even if some images fail
      });
    })
  );
};

const ReportBuilder: React.FC = () => {
  const { reportItems, removeFromReport, reorderReport, clearReport } =
    useReportStore();
  const [reportTitle, setReportTitle] = useState("Rapport ESG");
  const [reportDescription, setReportDescription] = useState(
    "Analyse des métriques ESG"
  );
  const [isGenerating, setIsGenerating] = useState(false);

  // Get model data from Redux store
  const environmentData = useAppSelector(
    (state) => state.EnvironmentMetrics.currentEnvironment
  );
  const socialData = useAppSelector(
    (state) => state.SocialMetrics.currentSocial
  );
  const governanceData = useAppSelector(
    (state) => state.GovernanceMetrics.currentGovernance
  );

  // Get the appropriate model data based on the report item category
  const getModelDataForItem = (item: any) => {
    switch (item.category) {
      case "environment":
        return environmentData;
      case "social":
        return socialData;
      case "governance":
        return governanceData;
      default:
        // If no specific category, try to find any available data
        return environmentData || socialData || governanceData;
    }
  };

  const generatePDF = async () => {
    setIsGenerating(true);

    try {
      const reportElement = document.getElementById("report-content");
      if (!reportElement) return;

      // Wait for all charts to render and stabilize
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await waitForImagesToLoad(reportElement);

      const pdf = new jsPDF("p", "mm", "a4");

      // Add title page
      pdf.setFontSize(24);
      pdf.text(reportTitle, 20, 30);
      pdf.setFontSize(12);
      pdf.text(reportDescription, 20, 40);
      pdf.text(`Généré le: ${new Date().toLocaleDateString("fr-FR")}`, 20, 50);

      // Add table of contents
      pdf.addPage();
      pdf.setFontSize(18);
      pdf.text("Table des matières", 20, 20);
      pdf.setFontSize(12);

      let yPosition = 30;
      reportItems.forEach((item, index) => {
        pdf.text(`${index + 1}. ${item.title}`, 20, yPosition);
        yPosition += 10;
      });

      // Add each report item
      for (let i = 0; i < reportItems.length; i++) {
        const item = reportItems[i];
        const element = document.getElementById(`report-item-${item.id}`);
        if (!element) continue;

        // Force chart re-render before capture
        const charts = element.querySelectorAll("canvas");
        charts.forEach((chart) => {
          chart.style.display = "none";
          chart.offsetHeight; // Trigger reflow
          chart.style.display = "";
        });

        // Wait for charts to fully render
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const canvas = await html2canvas(element, {
          scale: 1.5,
          useCORS: true,
          logging: false,
          allowTaint: true,
          backgroundColor: "#ffffff",
          ignoreElements: (el) => {
            // Ignore buttons and interactive elements in the preview
            return (
              el.tagName === "BUTTON" || el.classList.contains("cursor-pointer")
            );
          },
        });

        const imgData = canvas.toDataURL("image/png", 0.95);

        pdf.addPage();
        pdf.setFontSize(16);
        pdf.text(`${i + 1}. ${item.title}`, 20, 20);

        // Calculate height to maintain aspect ratio
        const imgWidth = 170;
        const imgHeight = Math.min(
          (canvas.height * imgWidth) / canvas.width,
          250
        ); // Limit height
        pdf.addImage(imgData, "PNG", 20, 30, imgWidth, imgHeight);
      }

      pdf.save(
        `${reportTitle.replace(/\s+/g, "_")}_${
          new Date().toISOString().split("T")[0]
        }.pdf`
      );
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">
            Générateur de Rapports
          </h2>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              onClick={clearReport}
              disabled={reportItems.length === 0}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Effacer tout
            </Button>
            <Button
              onClick={generatePDF}
              disabled={reportItems.length === 0 || isGenerating}
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <FileDown className="w-4 h-4 mr-2" />
              )}
              Générer PDF
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Informations du rapport</CardTitle>
              <CardDescription>
                Personnalisez les informations de votre rapport
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="report-title">Titre du rapport</Label>
                <Input
                  id="report-title"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  placeholder="Titre du rapport"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="report-description">Description</Label>
                <Textarea
                  id="report-description"
                  value={reportDescription}
                  onChange={(e) => setReportDescription(e.target.value)}
                  placeholder="Description du rapport"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Éléments du rapport</CardTitle>
              <CardDescription>
                {reportItems.length === 0
                  ? "Aucun élément ajouté au rapport"
                  : `${reportItems.length} élément(s) dans le rapport`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {reportItems.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Ajoutez des éléments au rapport depuis les tableaux de bord
                </div>
              ) : (
                <ReportItemsList
                  items={reportItems}
                  onRemove={removeFromReport}
                  onReorder={reorderReport}
                />
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Aperçu du rapport</CardTitle>
            <CardDescription>
              Prévisualisation des éléments du rapport
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div id="report-content" className="space-y-8">
              {reportItems.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  Aucun élément à afficher
                </div>
              ) : (
                reportItems.map((item) => {
                  const modelData = getModelDataForItem(item);
                  return (
                    <div
                      key={item.id}
                      id={`report-item-${item.id}`}
                      className="p-4 border rounded-lg bg-white"
                    >
                      <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                      <div className="min-h-[400px]">
                        <ReportItemRenderer item={item} modelData={modelData} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DndProvider>
  );
};

export default ReportBuilder;
