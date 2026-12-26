import type React from "react";

import { useState } from "react";

import { getSubCategories, getSubCategoryFields } from "@/lib/esg-categories";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload } from "lucide-react";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useUploadEsgSubDocument } from "@/Hooks/Service/Owner/Use-ESG-Document";
import { validateFileSize } from "@/Hooks/Service/Owner/Use-ESG-Document";

const esgCategories = ["Environnement", "Social", "Gouvernance"] as const;
const quarters = ["Q1", "Q2", "Q3", "Q4"] as const;
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 26 }, (_, i) => currentYear - i);

interface EsgDocumentUploadDialogProps {
  companyId: string;
  userId: string;
}
interface UploadDocumentFormData {
  title: string;
  category: string;
  subCategory: string;
  description: string;
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
  year: number;
  file: File | null;
}
export default function EsgDocumentUploadDialog({
  companyId,
  userId,
}: EsgDocumentUploadDialogProps) {
  const { toast } = useToast();
  const { mutate: uploadDocument, isLoading: isUploading } =
    useUploadEsgSubDocument();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<UploadDocumentFormData>({
    title: "",
    category: "Environnement",
    subCategory: "",
    description: "",
    quarter: "Q1",
    year: currentYear,
    file: null,
  });
  const [selectedField, setSelectedField] = useState<string>("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!validateFileSize(file)) {
        toast({
          title: "Taille de fichier dépassée",
          description: `Le fichier dépasse la limite de 10 MB.`,
          variant: "destructive",
        });
        return;
      }
      setFormData({
        ...formData,
        file,
      });
    }
  };

  const handleCategoryChange = (value: string) => {
    setFormData({
      ...formData,
      category: value as (typeof esgCategories)[number],
      subCategory: "",
    });
    setSelectedField("");
  };

  const handleSubCategoryChange = (value: string) => {
    setFormData({
      ...formData,
      subCategory: value,
    });
    setSelectedField("");
  };

  const handleFieldChange = (value: string) => {
    setSelectedField(value);
  };

  const handleQuarterChange = (value: string) => {
    setFormData({
      ...formData,
      quarter: value as (typeof quarters)[number],
    });
  };

  const handleYearChange = (value: string) => {
    setFormData({
      ...formData,
      year: Number.parseInt(value),
    });
  };

  const handleUpload = () => {
    if (
      !formData.file ||
      !formData.title ||
      !formData.category ||
      !formData.subCategory ||
      !selectedField ||
      !companyId ||
      !userId
    ) {
      toast({
        title: "Formulaire incomplet",
        description: "Veuillez remplir tous les champs obligatoires",
        variant: "destructive",
      });
      return;
    }

    const documentData = new FormData();
    documentData.append("files", formData.file);
    documentData.append("title", formData.title);
    if (formData.category === "Environnement") {
      documentData.append("category", "Environment");
    } else if (formData.category === "Social") {
      documentData.append("category", "Social");
    } else {
      documentData.append("category", "Governance");
    }

    documentData.append("subcategory", formData.subCategory);
    documentData.append("field", selectedField);
    documentData.append("companyId", companyId);
    documentData.append("uploadedBy", userId);
    documentData.append("quarter", formData.quarter);
    documentData.append("year", formData.year.toString());

    if (formData.description) {
      documentData.append("documentDescription", formData.description);
    }

    uploadDocument(documentData, {
      onSuccess: () => {
        setOpen(false);
        setFormData({
          title: "",
          category: "Environnement",
          subCategory: "",
          description: "",
          quarter: "Q1",
          year: currentYear,
          file: null,
        });
        setSelectedField("");
      },
    });
  };

  const availableFields =
    formData.category && formData.subCategory
      ? getSubCategoryFields(formData.category, formData.subCategory)
      : [];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Téléverser un document
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>Téléverser un nouveau document ESG</DialogTitle>
          <DialogDescription>
            Ajoutez un document ESG pour votre entreprise.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Titre du document</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Entrez le titre du document"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="category">Catégorie ESG</Label>
            <Select
              value={formData.category}
              onValueChange={handleCategoryChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez une catégorie" />
              </SelectTrigger>
              <SelectContent>
                {esgCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="subCategory">Sous-catégorie</Label>
            <Select
              value={formData.subCategory}
              onValueChange={handleSubCategoryChange}
              disabled={!formData.category}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez une sous-catégorie" />
              </SelectTrigger>
              <SelectContent>
                {getSubCategories(formData.category).map((subCategory) => (
                  <SelectItem key={subCategory} value={subCategory}>
                    {subCategory}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="field">Champ</Label>
            <Select
              value={selectedField}
              onValueChange={handleFieldChange}
              disabled={!formData.subCategory}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez un champ" />
              </SelectTrigger>
              <SelectContent>
                {availableFields.map((field) => (
                  <SelectItem key={field.id} value={field.id}>
                    {field.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="quarter">Trimestre</Label>
              <Select
                value={formData.quarter}
                onValueChange={handleQuarterChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Trimestre" />
                </SelectTrigger>
                <SelectContent>
                  {quarters.map((quarter) => (
                    <SelectItem key={quarter} value={quarter}>
                      {quarter}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="year">Année</Label>
              <Select
                value={formData.year.toString()}
                onValueChange={handleYearChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Année" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description (optionnelle)</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Décrivez le contenu du document"
              rows={3}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="file">Fichier</Label>
            <Input
              id="file"
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.csv"
              onChange={handleFileChange}
            />
            <p className="text-sm text-muted-foreground">
              Formats acceptés: PDF, Word, Excel, CSV (max 10 MB)
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Annuler
          </Button>
          <Button
            onClick={handleUpload}
            disabled={
              !formData.file ||
              !formData.title ||
              !formData.category ||
              !formData.subCategory ||
              !selectedField ||
              isUploading
            }
          >
            {isUploading ? "Téléversement..." : "Téléverser"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
