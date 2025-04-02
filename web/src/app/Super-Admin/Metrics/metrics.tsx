import { Map } from "lucide-react";
import { DataTable } from "../Components/data-table";
import { mockUserActivities } from "../mock-data";

export function Metrics() {
  const userActivities = mockUserActivities;

  const growthData = [
    { name: "Jan", value: 50 },
    { name: "Fév", value: 80 },
    { name: "Mar", value: 60 },
    { name: "Avr", value: 90 },
    { name: "Mai", value: 120 },
    { name: "Juin", value: 100 },
  ];

  const activityColumns = [
    { header: "Utilisateur", accessor: "user" },
    { header: "Action", accessor: "action" },
    { header: "Date", accessor: "date" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Métriques avancées
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Taux d&apos;activation
          </h2>
          <div className="h-64 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full border-8 border-primary-500 dark:border-primary-600 flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                78%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Répartition par type
          </h2>
          <div className="h-64 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-4 w-full">
              <div className="flex flex-col items-center">
                <div className="w-full h-32 bg-blue-500 dark:bg-blue-600 rounded-t-lg"></div>
                <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                  Entreprises
                </p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  45%
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-full h-20 bg-green-500 dark:bg-green-600 rounded-t-lg"></div>
                <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                  Startups
                </p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  30%
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-full h-16 bg-purple-500 dark:bg-purple-600 rounded-t-lg"></div>
                <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                  ONG
                </p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  25%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Répartition géographique
          </h2>
          <div className="h-96 flex items-center justify-center">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <Map className="w-16 h-16 mx-auto mb-2" />
              <p>Carte de répartition géographique</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Activité des utilisateurs
          </h2>
          <div className="h-96 overflow-auto">
            <DataTable
              columns={activityColumns}
              data={userActivities}
              pagination={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
