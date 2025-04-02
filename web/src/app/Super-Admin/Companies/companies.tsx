import { useState } from "react";
import { Check, Download, FileText, Search, X } from "lucide-react";

import type { Company } from "../Types/index";
import { mockCompanies } from "../mock-data";
import { DataTable } from "../Components/data-table";
import { Modal } from "../Components/modal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function Companies() {
  const [companyDetailsOpen, setCompanyDetailsOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const companies = mockCompanies;

  const handleViewDetails = (company: Company) => {
    setSelectedCompany(company);
    setCompanyDetailsOpen(true);
  };

  const companyColumns = [
    {
      header: "Nom",
      accessor: "name",
      cell: (row: Company) => (
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            <img
              className="h-10 w-10 rounded-full"
              src={row.logo || "/placeholder.svg"}
              alt=""
              width={40}
              height={40}
            />
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              {row.name}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {row.sector}
            </div>
          </div>
        </div>
      ),
    },
    { header: "Fondateur", accessor: "founder" },
    { header: "Date de création", accessor: "foundationDate" },
    { header: "Type", accessor: "type" },
    {
      header: "Statut",
      accessor: "verified",
      cell: (row: Company) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            row.verified
              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
              : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
          }`}
        >
          {row.verified ? "Vérifié" : "Non vérifié"}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      cell: (row: Company) => (
        <button
          onClick={() => handleViewDetails(row)}
          className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300"
        >
          <Search className="w-5 h-5" />
        </button>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Gestion des entreprises
        </h1>
        <div className="flex space-x-2">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-600 focus:border-transparent"
            />
          </div>
          <Select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-600 focus:border-transparent">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Tous les type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="NGO">ONG</SelectItem>
              <SelectItem value="Company">Entreprise</SelectItem>
              <SelectItem value="Startup">Startup</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <DataTable columns={companyColumns} data={companies} />

      {selectedCompany && (
        <Modal
          isOpen={companyDetailsOpen}
          onClose={() => setCompanyDetailsOpen(false)}
          title="Détails de l'entreprise"
          className="max-w-4xl w-full mx-auto p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg"
          footer={
            <div className="flex justify-end p-4 border-t border-gray-200 dark:border-gray-700">
              <Button
                onClick={() => setCompanyDetailsOpen(false)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Fermer
              </Button>
            </div>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center mb-6">
                <div className="flex-shrink-0 h-20 w-20">
                  <img
                    className="h-20 w-20 rounded-full shadow-md"
                    src={selectedCompany.logo || "/placeholder.svg"}
                    alt="Logo"
                  />
                </div>
                <div className="ml-6">
                  <h4 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedCompany.name}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {selectedCompany.type} - {selectedCompany.sector}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {[
                  { label: "Fondateur", value: selectedCompany.founder },
                  {
                    label: "Date de création",
                    value: selectedCompany.foundationDate,
                  },
                  { label: "Adresse", value: selectedCompany.address },
                  { label: "Téléphone", value: selectedCompany.phoneNumber },
                  {
                    label: "Site web",
                    value: selectedCompany.website,
                    isLink: true,
                  },
                ].map(({ label, value, isLink }) => (
                  <div key={label}>
                    <h5 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {label}
                    </h5>
                    {isLink ? (
                      <a
                        href={value}
                        className="text-base text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-base text-gray-900 dark:text-white">
                        {value}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Documents soumis
              </h4>
              <div className="space-y-4">
                {selectedCompany.documents.map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg shadow-sm"
                  >
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-500 dark:text-gray-400 mr-3" />
                      <span className="text-sm text-gray-900 dark:text-white">
                        {doc.name}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 transition">
                        <Download className="w-5 h-5" />
                      </button>
                      <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition">
                        <Check className="w-5 h-5" />
                      </button>
                      <button className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Statut de vérification
                </h4>
                <div className="flex items-center space-x-4">
                  <Button
                    className={`px-4 py-2 rounded-lg text-white transition ${
                      selectedCompany.verified
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-gray-500 hover:bg-gray-600"
                    }`}
                  >
                    <Check className="w-5 h-5 inline-block mr-1" />
                    Vérifiée
                  </Button>
                  <Button
                    className={`px-4 py-2 rounded-lg text-white transition ${
                      !selectedCompany.verified
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-gray-500 hover:bg-gray-600"
                    }`}
                  >
                    <X className="w-5 h-5 inline-block mr-1" />
                    Non vérifiée
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
