import type React from "react";
import { useState, useEffect, useRef } from "react";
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

// Import all chart components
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

// Utility functions for PDF generation
const waitForRender = async (selector: string, timeout = 5000) => {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    const element = document.querySelector(selector);
    if (element) return element;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Element ${selector} not found within ${timeout}ms`);
};

const forceChartRedraw = (element: HTMLElement) => {
  const charts = element.querySelectorAll("canvas[data-chart]");
  charts.forEach((chart) => {
    window.dispatchEvent(new Event("resize"));
  });
};

// Draggable item component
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

// Report items list component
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

// Component to render each report item with proper chart
const ReportItemRenderer: React.FC<{ item: any; modelData: any }> = ({
  item,
  modelData,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chartRef.current) {
      setTimeout(() => {
        forceChartRedraw(chartRef.current!);
      }, 300);
    }
  }, []);

  if (!modelData) {
    return (
      <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
        <p className="text-muted-foreground">
          Données non disponibles pour {item.title}
        </p>
      </div>
    );
  }

  return (
    <div ref={chartRef} className="w-full h-full">
      {item.id === "historical-trends" && (
        <HistoricalTrendsChart data={modelData} height={400} />
      )}
      {item.id === "model-comparison" && (
        <ModelComparisonChart data={modelData} height={400} />
      )}
      {item.id === "forecast-chart" && (
        <ForecastChart data={modelData} height={400} />
      )}
      {item.id === "feature-importance" && (
        <FeatureImportanceChart data={modelData} height={400} />
      )}
      {item.id === "model-weights" && (
        <ModelWeightsChart data={modelData} height={400} />
      )}
      {item.id === "prediction-accuracy" && (
        <PredictionAccuracyChart data={modelData} height={400} />
      )}
      {item.id === "performance-metrics" && (
        <PerformanceMetricsChart data={modelData} height={400} />
      )}
      {item.id === "feature-correlation" && (
        <FeatureCorrelationChart data={modelData} height={400} />
      )}
      {item.id === "yearly-comparison" && (
        <YearlyComparisonChart data={modelData} height={400} />
      )}
      {item.id === "emissions-chart" && (
        <EmissionsChart data={modelData} height={400} />
      )}
      {item.id === "energy-distribution" && (
        <EnergyDistributionChart data={modelData} height={400} />
      )}
      {item.id === "forecast-table" && <ForecastTable data={modelData} />}
      {item.id === "model-details" && <ModelDetailsTable data={modelData} />}
    </div>
  );
};

// Main ReportBuilder component
const ReportBuilder: React.FC = () => {
  const { reportItems, removeFromReport, reorderReport, clearReport } =
    useReportStore();
  const [reportTitle, setReportTitle] = useState("Rapport ESG");
  const [reportDescription, setReportDescription] = useState(
    "Analyse des métriques ESG"
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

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

  const getModelDataForItem = (item: any) => {
    switch (item.category) {
      case "environment":
        return environmentData;
      case "social":
        return socialData;
      case "governance":
        return governanceData;
      default:
        return environmentData || socialData || governanceData;
    }
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);

    try {
      // Wait for the report content to be fully rendered
      const reportElement = (await waitForRender(
        "#report-content"
      )) as HTMLElement;

      const pdf = new jsPDF("p", "mm", "a4");
      const totalItems = reportItems.length;
      let currentProgress = 0;

      // Title Page
      pdf.setFontSize(24);
      pdf.text(reportTitle, 20, 30);
      pdf.setFontSize(12);
      pdf.text(reportDescription, 20, 40);
      pdf.text(`Généré le: ${new Date().toLocaleDateString("fr-FR")}`, 20, 50);
      currentProgress += 5;
      setGenerationProgress(currentProgress);

      // Table of Contents
      pdf.addPage();
      pdf.setFontSize(18);
      pdf.text("Table des matières", 20, 20);
      pdf.setFontSize(12);

      let yPosition = 30;
      reportItems.forEach((item, index) => {
        pdf.text(`${index + 1}. ${item.title}`, 20, yPosition);
        yPosition += 10;
      });
      currentProgress += 10;
      setGenerationProgress(currentProgress);

      // Process each report item
      for (let i = 0; i < reportItems.length; i++) {
        const item = reportItems[i];
        const elementId = `report-item-${item.id}`;

        try {
          const element = (await waitForRender(`#${elementId}`)) as HTMLElement;

          // Force chart redraw and wait for rendering
          forceChartRedraw(element);
          await new Promise((resolve) => setTimeout(resolve, 500));

          // Capture the element
          const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: true,
            allowTaint: true,
            backgroundColor: "#ffffff",
            ignoreElements: (el) => el.tagName === "BUTTON",
            onclone: (clonedDoc) => {
              const clonedElement = clonedDoc.getElementById(elementId);
              if (clonedElement) {
                forceChartRedraw(clonedElement);
              }
            },
          });

          // Add to PDF
          pdf.addPage();
          pdf.setFontSize(16);
          pdf.text(`${i + 1}. ${item.title}`, 20, 20);

          const imgWidth = 170;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          pdf.addImage(canvas, "PNG", 20, 30, imgWidth, imgHeight);

          currentProgress += 85 / totalItems;
          setGenerationProgress(currentProgress);
        } catch (error) {
          console.error(`Failed to process item ${item.id}:`, error);
        }
      }

      // Save the PDF
      pdf.save(
        `${reportTitle.replace(/\s+/g, "_")}_${
          new Date().toISOString().split("T")[0]
        }.pdf`
      );
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setIsGenerating(false);
      setGenerationProgress(0);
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

        {/* Progress indicator during generation */}
        {isGenerating && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full">
              <div className="flex items-center space-x-4">
                <Loader2 className="w-8 h-8 animate-spin" />
                <div className="w-full">
                  <p className="font-medium">Génération du PDF en cours...</p>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full"
                      style={{ width: `${generationProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {Math.round(generationProgress)}% complet
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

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
