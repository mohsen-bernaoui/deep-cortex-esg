import type React from "react";

import { useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUploadVerificationDocument } from "@/Hooks/Service/Owner/Use-Verifiaction-Documents";

interface DocumentUploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  companyId: string | null;
  userId: string | null;
  refetch: () => void;
  documentCategories: readonly string[];
}

export default function DocumentUploadDialog({
  open,
  onOpenChange,
  companyId,
  userId,
  refetch,
  documentCategories,
}: DocumentUploadDialogProps) {
  const { mutate: uploadDocument, isLoading: isUploading } =
    useUploadVerificationDocument();

  const [formData, setFormData] = useState({
    title: "",
    category: "" as string,
    description: "",
    file: null as File | null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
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
      category: value,
    });
  };

  const handleUpload = () => {
    if (
      !formData.file ||
      !formData.title ||
      !formData.category ||
      !companyId ||
      !userId
    ) {
      return;
    }

    const uploadData = {
      file: formData.file,
      title: formData.title,
      category: formData.category,
      companyId,
      uploadedBy: userId,
      documentDescription: formData.description,
      setDialogOpen: onOpenChange,
    };

    uploadDocument(uploadData, {
      onSuccess: () => {
        onOpenChange(false);
        setFormData({
          title: "",
          category: "",
          description: "",
          file: null,
        });
        refetch();
      },
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      description: "",
      file: null,
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(newOpen) => {
        if (!newOpen) resetForm();
        onOpenChange(newOpen);
      }}
    >
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>Téléverser un nouveau document</DialogTitle>
          <DialogDescription>
            Ajoutez un document de vérification pour votre entreprise.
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
            <div className="border rounded-md p-4 bg-muted/20">
              <Input
                id="file"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="mb-2"
              />
              <p className="text-sm text-muted-foreground">
                Formats acceptés: PDF, Word (.doc, .docx) - Max 10 MB
              </p>
              {formData.file && (
                <p className="text-sm font-medium mt-2">
                  Fichier sélectionné: {formData.file.name}
                </p>
              )}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              resetForm();
              onOpenChange(false);
            }}
          >
            Annuler
          </Button>
          <Button
            onClick={handleUpload}
            disabled={
              !formData.file ||
              !formData.title ||
              !formData.category ||
              isUploading
            }
          >
            {isUploading ? (
              <span className="flex items-center">
                <Upload className="mr-2 h-4 w-4 animate-pulse" />
                Téléversement...
              </span>
            ) : (
              <span className="flex items-center">
                <Upload className="mr-2 h-4 w-4" />
                Téléverser
              </span>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
