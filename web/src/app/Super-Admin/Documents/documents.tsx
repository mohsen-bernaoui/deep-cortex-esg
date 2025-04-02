import { Check, Download, X } from "lucide-react";
import { DataTable } from "../Components/data-table";

import {
  mockPendingDocuments,
  mockValidatedDocuments,
  mockRejectedDocuments,
} from "../mock-data";

export function Documents() {
  const pendingDocuments = mockPendingDocuments;
  const validatedDocuments = mockValidatedDocuments;
  const rejectedDocuments = mockRejectedDocuments;

  const documentColumns = [
    { header: "Entreprise", accessor: "company" },
    { header: "Type", accessor: "type" },
    { header: "Date de soumission", accessor: "date" },
    { header: "Propriétaire", accessor: "owner" },
    {
      header: "Actions",
      accessor: "actions",
      cell: () => (
        <div className="flex space-x-2">
          <button className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
            <Download className="w-5 h-5" />
          </button>
          <button className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300">
            <Check className="w-5 h-5" />
          </button>
          <button className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300">
            <X className="w-5 h-5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Validation des documents
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Documents en attente de validation
        </h2>
        <DataTable columns={documentColumns} data={pendingDocuments} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Documents récemment validés
          </h2>
          <div className="space-y-4">
            {validatedDocuments.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 mr-3">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {doc.company}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {doc.date} par {doc.validatedBy}
                    </p>
                  </div>
                </div>
                <button className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Documents récemment rejetés
          </h2>
          <div className="space-y-4">
            {rejectedDocuments.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 mr-3">
                    <X className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {doc.company}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {doc.date} par {doc.rejectedBy}
                    </p>
                  </div>
                </div>
                <button className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
