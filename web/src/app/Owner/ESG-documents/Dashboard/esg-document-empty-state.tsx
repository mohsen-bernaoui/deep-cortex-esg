import { FileText } from "lucide-react";

interface EsgDocumentEmptyStateProps {
  onUpload: () => void;
  message?: string;
}

export default function EsgDocumentEmptyState({
  onUpload,
  message = "Vous n'avez pas encore téléversé de documents ESG.",
}: EsgDocumentEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <FileText className="h-12 w-12 text-muted-foreground mb-4" />
      <h3 className="text-lg font-medium">Aucun document</h3>
      <p className="text-muted-foreground mt-1 mb-4">{message}</p>
    </div>
  );
}
