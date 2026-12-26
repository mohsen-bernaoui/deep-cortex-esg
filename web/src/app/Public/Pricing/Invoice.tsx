import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Invoice() {
  return (
    <div className="p-5 shadow-lg rounded-lg">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold uppercase text-primary">Facture</h1>
        <div className="text-sm text-muted-foreground space-y-1">
          <div>Facture #: TN-2024001</div>
          <div>Date: 30 Janvier 2025</div>
          <div>Heure: 14:30</div>
        </div>
      </div>

      <div className="flex justify-between mb-8">
        <div>
          <img
            src="https://deep-cortex.com/wp-content/uploads/2025/01/Affiches-deep-cortex-25-1024x1024.png"
            alt="Deep Cortex"
            width={100}
            height={100}
            className="mb-4 "
            style={{ aspectRatio: "100/100", objectFit: "cover" }}
          />
          <div className="text-sm text-muted-foreground space-y-1">
            <div>Entreprise XYZ</div>
            <div>12, Avenue Habib Bourguiba</div>
            <div>Tunis, Tunisie</div>
            <div>Tél: +216 71 000 000</div>
            <div>Email: contact@xyz.tn</div>
            <div>Matricule Fiscal: 1234567/A/M/000</div>
          </div>
        </div>
        <div className="text-sm text-muted-foreground space-y-1">
          <div>Facturé à:</div>
          <div>Ali Ben Salem</div>
          <div>45, Rue de la République</div>
          <div>Sousse, Tunisie</div>
          <div>Matricule Fiscal: 7654321/B/M/000</div>
        </div>
      </div>

      <Table className="w-full mb-8">
        <TableHeader>
          <TableRow className="bg-muted text-muted-foreground">
            <TableHead className="p-2 text-left">Article</TableHead>
            <TableHead className="p-2 text-right">Quantité</TableHead>
            <TableHead className="p-2 text-right">Prix Unitaire</TableHead>
            <TableHead className="p-2 text-right">Remise</TableHead>
            <TableHead className="p-2 text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow className="border-b">
            <TableCell className="p-2">Produit A</TableCell>
            <TableCell className="p-2 text-right">2</TableCell>
            <TableCell className="p-2 text-right">120 TND</TableCell>
            <TableCell className="p-2 text-right">10 TND</TableCell>
            <TableCell className="p-2 text-right">230 TND</TableCell>
          </TableRow>
          <TableRow className="border-b">
            <TableCell className="p-2">Produit B</TableCell>
            <TableCell className="p-2 text-right">1</TableCell>
            <TableCell className="p-2 text-right">90 TND</TableCell>
            <TableCell className="p-2 text-right">0 TND</TableCell>
            <TableCell className="p-2 text-right">90 TND</TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <div className="flex justify-end space-x-4 text-sm text-muted-foreground">
        <div>
          <div>Sous-total:</div>
          <div>TVA (19%):</div>
          <div>Total:</div>
        </div>
        <div className="text-right">
          <div>320 TND</div>
          <div>60.80 TND</div>
          <div className="font-bold text-primary">380.80 TND</div>
        </div>
      </div>

      <div className="text-sm text-muted-foreground mt-8">
        <div>Conditions de paiement: Paiement sous 30 jours</div>
        <div>Veuillez effectuer le paiement à l’ordre de Entreprise XYZ.</div>
        <div>
          Modes de paiement acceptés: Virement bancaire, Chèque, Paiement en
          ligne (Dinar électronique, e-Dinar, Carte bancaire).
        </div>
        <div>IBAN: TN59 1000 0000 0123 4567 8901</div>
        <div>Banque: Banque Centrale de Tunisie</div>
      </div>

      <div className="text-sm text-muted-foreground mt-8 flex justify-end">
        <img
          src="/signature-placeholder.svg"
          alt="Signature"
          width={100}
          height={100}
          className="mr-4"
          style={{ aspectRatio: "100/100", objectFit: "cover" }}
        />
        <div>
          <div>M. Ahmed Trabelsi</div>
          <div>Signature Autorisée</div>
        </div>
      </div>
    </div>
  );
}
