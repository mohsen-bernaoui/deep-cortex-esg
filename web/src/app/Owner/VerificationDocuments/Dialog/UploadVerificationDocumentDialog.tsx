import { useState } from "react";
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

const documentCategories = [
  "Documents Juridiques & Administratifs",
  "Documents Fiscaux & Comptables",
  "Documents Sociaux & RH",
  "Documents Bancaires & Financiers",
  "Certifications & Conformité",
] as const;

interface UploadVerificationDocumentDialogProps {
  companyId: string;
  userId: string;
  onUpload: (formData: FormData) => void;
  isUploading: boolean;
}

export default function UploadVerificationDocumentDialog({
  companyId,
  userId,
  onUpload,
  isUploading,
}: UploadVerificationDocumentDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "" as (typeof documentCategories)[number],
    description: "",
    file: null as File | null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFormData({
        ...formData,
        file: e.target.files[0],
      });
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCategoryChange = (value: string) => {
    setFormData({
      ...formData,
      category: value as (typeof documentCategories)[number],
    });
  };

  const handleSubmit = () => {
    if (!formData.file || !formData.title || !formData.category) return;

    const data = new FormData();
    data.append("file", formData.file);
    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("companyId", companyId);
    data.append("uploadedBy", userId);

    if (formData.description) {
      data.append("documentDescription", formData.description);
    }

    onUpload(data);
    setOpen(false);
    setFormData({
      title: "",
      category: "" as (typeof documentCategories)[number],
      description: "",
      file: null,
    });
  };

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
          <DialogTitle>Nouveau document de vérification</DialogTitle>
          <DialogDescription>
            Ajoutez un nouveau document à la base de vérification de
            l'entreprise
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
            <Label htmlFor="category">Catégorie</Label>
            <Select
              value={formData.category}
              onValueChange={handleCategoryChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez une catégorie" />
              </SelectTrigger>
              <SelectContent>
                {documentCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />
            <p className="text-sm text-muted-foreground">
              Formats acceptés: PDF, Word (.doc, .docx)
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Annuler
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!formData.file || !formData.title || !formData.category}
          >
            {isUploading ? "Téléversement..." : "Téléverser"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
