

import type React from "react"
import { useState } from "react"
import { useReportStore } from "../stores/report-store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Textarea } from "../components/ui/textarea"
import { Label } from "../components/ui/label"
import { Loader2, FileDown, Trash2 } from "lucide-react"
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd"
import { jsPDF } from "jspdf"
import html2canvas from "html2canvas"

const ReportBuilder: React.FC = () => {
  const { reportItems, removeFromReport, reorderReport, clearReport } = useReportStore()
  const [reportTitle, setReportTitle] = useState("Rapport ESG")
  const [reportDescription, setReportDescription] = useState("Analyse des métriques ESG")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleDragEnd = (result: any) => {
    if (!result.destination) return
    reorderReport(result.source.index, result.destination.index)
  }

  const generatePDF = async () => {
    setIsGenerating(true)

    try {
      const reportElement = document.getElementById("report-content")
      if (!reportElement) return

      const pdf = new jsPDF("p", "mm", "a4")

      // Add title page
      pdf.setFontSize(24)
      pdf.text(reportTitle, 20, 30)
      pdf.setFontSize(12)
      pdf.text(reportDescription, 20, 40)
      pdf.text(`Généré le: ${new Date().toLocaleDateString("fr-FR")}`, 20, 50)

      // Add table of contents
      pdf.addPage()
      pdf.setFontSize(18)
      pdf.text("Table des matières", 20, 20)
      pdf.setFontSize(12)

      let yPosition = 30
      reportItems.forEach((item, index) => {
        pdf.text(`${index + 1}. ${item.title}`, 20, yPosition)
        yPosition += 10
      })

      // Add each report item
      for (let i = 0; i < reportItems.length; i++) {
        const item = reportItems[i]
        const element = document.getElementById(`report-item-${item.id}`)
        if (!element) continue

        pdf.addPage()
        pdf.setFontSize(16)
        pdf.text(`${i + 1}. ${item.title}`, 20, 20)

        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          logging: false,
        })

        const imgData = canvas.toDataURL("image/png")
        pdf.addImage(imgData, "PNG", 20, 30, 170, 100)
      }

      pdf.save(`${reportTitle.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`)
    } catch (error) {
      console.error("Error generating PDF:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Générateur de Rapports</h2>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={clearReport} disabled={reportItems.length === 0}>
            <Trash2 className="w-4 h-4 mr-2" />
            Effacer tout
          </Button>
          <Button onClick={generatePDF} disabled={reportItems.length === 0 || isGenerating}>
            {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileDown className="w-4 h-4 mr-2" />}
            Générer PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Informations du rapport</CardTitle>
            <CardDescription>Personnalisez les informations de votre rapport</CardDescription>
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
              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="report-items">
                  {(provided) => (
                    <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                      {reportItems.map((item, index) => (
                        <Draggable key={item.id} draggableId={item.id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="flex items-center justify-between p-3 border rounded-md bg-background"
                            >
                              <div>
                                <p className="font-medium">{item.title}</p>
                                <p className="text-xs text-muted-foreground">
                                  {item.category.charAt(0).toUpperCase() + item.category.slice(1)} - {item.type}
                                </p>
                              </div>
                              <Button variant="ghost" size="icon" onClick={() => removeFromReport(item.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Aperçu du rapport</CardTitle>
          <CardDescription>Prévisualisation des éléments du rapport</CardDescription>
        </CardHeader>
        <CardContent>
          <div id="report-content" className="space-y-8">
            {reportItems.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">Aucun élément à afficher</div>
            ) : (
              reportItems.map((item) => (
                <div key={item.id} id={`report-item-${item.id}`} className="p-4 border rounded-lg">
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <div className="h-64 bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
                    <p className="text-muted-foreground">Aperçu de {item.title}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ReportBuilder
