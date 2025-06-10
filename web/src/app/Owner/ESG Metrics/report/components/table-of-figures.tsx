"use client";

import { Card, CardContent } from "@/components/ui/card";

interface TableOfFiguresProps {
  reportItems: any[];
}

export function TableOfFigures({ reportItems }: TableOfFiguresProps) {
  const currentDate = new Date().toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className="min-h-[800px] bg-white border-0 shadow-none">
      <CardContent className="p-12">
        {/* Title Page Header */}
        <div className="text-center mb-16">
          <div className="border-b-4 border-gray-800 pb-4 mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-wide">
              RAPPORT ESG
            </h1>
            <h2 className="text-xl text-gray-700 font-medium tracking-wider">
              RAPPORT ENVIRONNEMENTAL, SOCIAL ET DE GOUVERNANCE
            </h2>
          </div>

          <div className="space-y-3 text-gray-600">
            <p className="text-lg font-medium">
              Document généré le {currentDate}
            </p>
            <p className="text-sm">Version 1.0</p>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2">
            TABLE DES MATIÈRES
          </h2>

          <div className="space-y-4 text-base">
            {/* Main Sections */}
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="font-semibold text-gray-800">
                1. Introduction de l'Entreprise
              </span>
              <span className="font-mono text-gray-600">2</span>
            </div>

            {reportItems.filter((item) => item.category === "environment")
              .length > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-800">
                  2. Analyse Environnementale
                </span>
                <span className="font-mono text-gray-600">3</span>
              </div>
            )}

            {reportItems.filter((item) => item.category === "social").length >
              0 && (
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-800">
                  3. Analyse Sociale
                </span>
                <span className="font-mono text-gray-600">
                  {3 +
                    Math.ceil(
                      reportItems.filter(
                        (item) => item.category === "environment"
                      ).length / 2
                    )}
                </span>
              </div>
            )}

            {reportItems.filter((item) => item.category === "governance")
              .length > 0 && (
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-800">
                  4. Analyse de Gouvernance
                </span>
                <span className="font-mono text-gray-600">
                  {3 +
                    Math.ceil(
                      reportItems.filter(
                        (item) => item.category === "environment"
                      ).length / 2
                    ) +
                    Math.ceil(
                      reportItems.filter((item) => item.category === "social")
                        .length / 2
                    )}
                </span>
              </div>
            )}

            {reportItems.filter((item) => item.category === "general").length >
              0 && (
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-semibold text-gray-800">
                  5. Analyse Générale
                </span>
                <span className="font-mono text-gray-600">
                  {3 +
                    Math.ceil(
                      reportItems.filter(
                        (item) => item.category === "environment"
                      ).length / 2
                    ) +
                    Math.ceil(
                      reportItems.filter((item) => item.category === "social")
                        .length / 2
                    ) +
                    Math.ceil(
                      reportItems.filter(
                        (item) => item.category === "governance"
                      ).length / 2
                    )}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* List of Figures */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2">
            TABLE DES FIGURES
          </h2>

          <div className="space-y-2 text-sm">
            {reportItems.map((item, index) => {
              const pageNumber =
                3 +
                Math.floor(index / 2) +
                (item.category === "social"
                  ? Math.ceil(
                      reportItems.filter((i) => i.category === "environment")
                        .length / 2
                    )
                  : 0) +
                (item.category === "governance"
                  ? Math.ceil(
                      reportItems.filter((i) => i.category === "environment")
                        .length / 2
                    ) +
                    Math.ceil(
                      reportItems.filter((i) => i.category === "social")
                        .length / 2
                    )
                  : 0) +
                (item.category === "general"
                  ? Math.ceil(
                      reportItems.filter((i) => i.category === "environment")
                        .length / 2
                    ) +
                    Math.ceil(
                      reportItems.filter((i) => i.category === "social")
                        .length / 2
                    ) +
                    Math.ceil(
                      reportItems.filter((i) => i.category === "governance")
                        .length / 2
                    )
                  : 0);

              return (
                <div
                  key={item.id}
                  className="flex justify-between items-start py-1"
                >
                  <div className="flex-1 pr-4">
                    <span className="font-medium text-gray-700">
                      Figure {index + 1}:
                    </span>
                    <span className="text-gray-600 ml-2">{item.title}</span>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="font-mono text-gray-600 text-right">
                      {pageNumber}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Document Information */}
        <div className="border-t-2 border-gray-300 pt-8 mt-16">
          <div className="grid grid-cols-2 gap-8 text-sm text-gray-600">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">
                INFORMATIONS DU DOCUMENT
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total des figures:</span>
                  <span className="font-mono">{reportItems.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Figures environnementales:</span>
                  <span className="font-mono">
                    {
                      reportItems.filter(
                        (item) => item.category === "environment"
                      ).length
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Figures sociales:</span>
                  <span className="font-mono">
                    {
                      reportItems.filter((item) => item.category === "social")
                        .length
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Figures de gouvernance:</span>
                  <span className="font-mono">
                    {
                      reportItems.filter(
                        (item) => item.category === "governance"
                      ).length
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Figures générales:</span>
                  <span className="font-mono">
                    {
                      reportItems.filter((item) => item.category === "general")
                        .length
                    }
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-3">MÉTADONNÉES</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Format:</span>
                  <span className="font-mono">PDF/A-1b</span>
                </div>
                <div className="flex justify-between">
                  <span>Langue:</span>
                  <span className="font-mono">Français</span>
                </div>
                <div className="flex justify-between">
                  <span>Norme:</span>
                  <span className="font-mono">ISO 14001</span>
                </div>
                <div className="flex justify-between">
                  <span>Classification:</span>
                  <span className="font-mono">Confidentiel</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Ce document a été généré automatiquement par le système de reporting
            ESG
          </p>
          <p className="text-xs text-gray-500 mt-1">
            © 2024 - Tous droits réservés
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
