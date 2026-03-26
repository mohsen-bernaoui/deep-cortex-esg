"use client";

import { useRef, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Button } from "@/components/ui/button";
import { useReportStore } from "@/lib/report-store";
import { Download, Loader2, FileText } from "lucide-react";
import { useAppSelector } from "@/Redux/Store";

// Import modular components
import { TableOfFigures } from "./components/table-of-figures";
import { CompanyIntroduction } from "./components/company-introduction";
import { EnvironmentSection } from "./components/environment-section";
import { SocialSection } from "./components/social-section";
import { GovernanceSection } from "./components/governance-section";
import { GeneralSection } from "./components/general-section";
import { ReportSummary } from "./components/report-summary";

export default function ReportPreview() {
  const { reportItems, clearReport } = useReportStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const reportRef = useRef<HTMLDivElement>(null);

  const currentMetricsArray = useAppSelector(
    (state) => state.EsgMetrics.currentMetrics
  );
  const companyInformation = useAppSelector(
    (state) => state.CompanyInformation.companyInformation
  );

  const generatePDF = async () => {
    if (!reportRef.current) return;

    setIsGenerating(true);
    setProgress(0);

    try {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      pdf.setProperties({
        title: "Rapport ESG",
        subject: "Rapport Environnemental, Social et de Gouvernance",
        author: "Mohsen Bernaoui",
        keywords: "ESG, environnement, social, gouvernance",
        creator: "Mohsen Bernaoui <REDACTED>",
      });

      // Get all sections
      const sections = reportRef.current.querySelectorAll("[data-pdf-section]");
      const pdfPageHeight = 277; // A4 usable height in mm (297 - 10 top - 10 bottom)

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i] as HTMLElement;

        if (i > 0) {
          pdf.addPage();
        }

        try {
          const canvas = await html2canvas(section, {
            scale: 1,
            useCORS: true,
            allowTaint: true,
            backgroundColor: "#ffffff",
          });

          const imgWidth = 190;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          const imgData = canvas.toDataURL("image/jpeg", 0.8);

          // Slice tall sections across multiple A4 pages
          let heightLeft = imgHeight;
          let position = 10;

          pdf.addImage(imgData, "JPEG", 10, position, imgWidth, imgHeight);
          heightLeft -= pdfPageHeight;

          while (heightLeft > 0) {
            position = heightLeft - imgHeight + 10;
            pdf.addPage();
            pdf.addImage(imgData, "JPEG", 10, position, imgWidth, imgHeight);
            heightLeft -= pdfPageHeight;
          }
        } catch (error) {
          console.error("Error capturing section:", error);
        }

        setProgress(Math.round(((i + 1) / sections.length) * 100));
      }

      pdf.save(`rapport-esg-${new Date().toISOString().split("T")[0]}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Erreur lors de la génération du PDF. Veuillez réessayer.");
    } finally {
      setIsGenerating(false);
      setProgress(0);
    }
  };

  // Group report items by ESG categories
  const environmentItems = reportItems.filter(
    (item) => item.category === "environment"
  );
  const socialItems = reportItems.filter((item) => item.category === "social");
  const governanceItems = reportItems.filter(
    (item) => item.category === "governance"
  );
  const generalItems = reportItems.filter(
    (item) => item.category === "general"
  );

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
            ESG
          </p>
        </div>
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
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
              className="border-red-200 hover:bg-red-50 text-red-600"
            >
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
              {isGenerating ? `Génération... ${progress}%` : "Télécharger PDF"}
            </Button>
          </div>
        </div>

        {/* Report Summary */}
        <ReportSummary reportItems={reportItems} />

        {/* PDF Content */}
        <div ref={reportRef} className="space-y-8 mt-8">
          {/* Page 1: Table of Figures */}
          <div data-pdf-section="table-of-figures">
            <TableOfFigures reportItems={reportItems} />
          </div>

          {/* Page 2: Company Introduction */}
          <div data-pdf-section="company-introduction">
            <CompanyIntroduction
              companyInformation={companyInformation}
              currentMetrics={currentMetricsArray}
            />
          </div>

          {/* Environment Section */}
          {environmentItems.length > 0 && (
            <div data-pdf-section="environment-section">
              <EnvironmentSection items={environmentItems} />
            </div>
          )}

          {/* Social Section */}
          {socialItems.length > 0 && (
            <div data-pdf-section="social-section">
              <SocialSection items={socialItems} />
            </div>
          )}

          {/* Governance Section */}
          {governanceItems.length > 0 && (
            <div data-pdf-section="governance-section">
              <GovernanceSection items={governanceItems} />
            </div>
          )}

          {/* General Section */}
          {generalItems.length > 0 && (
            <div data-pdf-section="general-section">
              <GeneralSection items={generalItems} />
            </div>
          )}
        </div>
      </div>
    </DndProvider>
  );
}
