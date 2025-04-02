import { Users, Building, UserCheck, Check, X, Download } from "lucide-react";

import { mockStats, mockPendingDocuments } from "../mock-data";
import { StatCard } from "./stat-card";
import { DataTable } from "../Components/data-table";

export function Overview() {
  const stats = mockStats;
  const pendingDocuments = mockPendingDocuments;

  const growthData = [
    { name: "Jan", value: 50 },
    { name: "Fév", value: 80 },
    { name: "Mar", value: 60 },
    { name: "Avr", value: 90 },
    { name: "Mai", value: 120 },
    { name: "Juin", value: 100 },
  ];

  const documentColumns = [
    { header: "Entreprise", accessor: "company" },
    { header: "Date de soumission", accessor: "date" },
    { header: "Type", accessor: "type" },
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
        Vue d&apos;ensemble
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Utilisateurs"
          value={stats.totalUsers}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Entreprises"
          value={stats.totalCompanies}
          icon={Building}
          color="green"
        />
        <StatCard
          title="Moy. Employés/Entreprise"
          value={stats.avgEmployeesPerCompany}
          icon={UserCheck}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Statut des entreprises
          </h2>
          <div className="h-64 flex items-center justify-center">
            <div className="flex space-x-8">
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 rounded-full border-8 border-green-500 dark:border-green-600 flex items-center justify-center">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.verifiedCompanies}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Vérifiées
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 rounded-full border-8 border-red-500 dark:border-red-600 flex items-center justify-center">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stats.unverifiedCompanies}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Non vérifiées
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Croissance mensuelle
          </h2>
          <div className="h-64 flex items-center justify-center">
            <div className="w-full h-full flex items-end justify-between space-x-2">
              {growthData.map((month, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className="w-10 bg-primary-500 dark:bg-primary-600"
                    style={{ height: `${month.value}px` }}
                  ></div>
                  <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                    {month.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Documents en attente de validation
        </h2>
        <DataTable columns={documentColumns} data={pendingDocuments} />
      </div>
    </div>
  );
}
