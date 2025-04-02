import { Check } from "lucide-react";
import { DataTable } from "../Components/data-table";
import { mockSecurityLogs } from "../mock-data";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function Security() {
  const securityLogs = mockSecurityLogs;

  const logColumns = [
    { header: "Utilisateur", accessor: "user" },
    { header: "Action", accessor: "action" },
    { header: "IP", accessor: "ip" },
    { header: "Date", accessor: "date" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Sécurité et logs
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Journal d&apos;activités
          </h2>
          <DataTable columns={logColumns} data={securityLogs} />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Paramètres de sécurité
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Authentification à deux facteurs
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Exiger pour tous les superadmins
                </p>
              </div>
              <div className="relative inline-block w-12 h-6 rounded-full bg-gray-200 dark:bg-gray-700">
                <Input
                  type="checkbox"
                  id="toggle-2fa"
                  className="sr-only"
                  defaultChecked
                />
                <span className="absolute inset-y-1 left-1 bg-white dark:bg-gray-300 w-4 h-4 rounded-full transform translate-x-6"></span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Verrouillage de compte
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Après 5 tentatives échouées
                </p>
              </div>
              <div className="relative inline-block w-12 h-6 rounded-full bg-gray-200 dark:bg-gray-700">
                <Input
                  type="checkbox"
                  id="toggle-lock"
                  className="sr-only"
                  defaultChecked
                />
                <span className="absolute inset-y-1 left-1 bg-white dark:bg-gray-300 w-4 h-4 rounded-full transform translate-x-6"></span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  Expiration de session
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Après 30 minutes d&apos;inactivité
                </p>
              </div>
              <div className="relative inline-block w-12 h-6 rounded-full bg-gray-200 dark:bg-gray-700">
                <Input
                  type="checkbox"
                  id="toggle-session"
                  className="sr-only"
                  defaultChecked
                />
                <span className="absolute inset-y-1 left-1 bg-white dark:bg-gray-300 w-4 h-4 rounded-full transform translate-x-6"></span>
              </div>
            </div>

            <div className="pt-4 border-t dark:border-gray-700">
              <Button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-primary-700">
                Mettre à jour les paramètres
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Gestion des mots de passe
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Politique de mot de passe
            </h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <Check className="w-5 h-5 text-green-500 dark:text-green-400 mr-2" />
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Minimum 8 caractères
                </p>
              </div>
              <div className="flex items-center">
                <Check className="w-5 h-5 text-green-500 dark:text-green-400 mr-2" />
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Au moins une lettre majuscule
                </p>
              </div>
              <div className="flex items-center">
                <Check className="w-5 h-5 text-green-500 dark:text-green-400 mr-2" />
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Au moins un chiffre
                </p>
              </div>
              <div className="flex items-center">
                <Check className="w-5 h-5 text-green-500 dark:text-green-400 mr-2" />
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Au moins un caractère spécial
                </p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Réinitialisation du mot de passe
            </h3>
            <div className="space-y-4">
              <div>
                <Label className="block text-sm text-gray-700 dark:text-gray-300 mb-1">
                  Email de l&apos;utilisateur
                </Label>
                <Input
                  type="email"
                  placeholder="email@exemple.com"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
              <Button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-primary-700">
                Envoyer le lien de réinitialisation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
